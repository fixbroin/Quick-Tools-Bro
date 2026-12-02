import { NextRequest, NextResponse } from 'next/server';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import {
  EdgeVoice,
  FALLBACK_EDGE_VOICES,
  formatEdgeVoiceName,
  getLocaleLabel,
  toEdgePitchString,
  toEdgeRateString,
} from '@/lib/edge-voices';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const EDGE_VOICES_URL =
  'https://speech.platform.bing.com/consumer/speech/synthesize/readaloud/voices/list?trustedclienttoken=6A5AA1D4EAFF4E9FB37E23D68491D6F4';

let cachedVoices: EdgeVoice[] | null = null;
let cachedAt = 0;
const VOICE_CACHE_MS = 12 * 60 * 60 * 1000; // 12 hours

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function splitTextIntoChunks(text: string, maxChunkSize = 1200): string[] {
  const clean = text.replace(/\r\n/g, '\n').trim();
  if (clean.length <= maxChunkSize) return [clean];

  const chunks: string[] = [];
  // Split at sentence endings (Latin, Devanagari/Indic, CJK, Arabic) or newlines
  const sentences = clean.split(/(?<=[.!?।॥。！？؟\n])\s*/);
  let current = '';

  for (const sentence of sentences) {
    const s = sentence.trim();
    if (!s) continue;
    if (s.length > maxChunkSize) {
      if (current) {
        chunks.push(current.trim());
        current = '';
      }
      const words = s.split(/\s+/);
      let wordChunk = '';
      for (const word of words) {
        if (word.length > maxChunkSize) {
          if (wordChunk) {
            chunks.push(wordChunk.trim());
            wordChunk = '';
          }
          // Character-level fallback for spaceless scripts (e.g. long CJK/Thai lines)
          for (let i = 0; i < word.length; i += maxChunkSize) {
            chunks.push(word.slice(i, i + maxChunkSize));
          }
        } else if ((wordChunk + ' ' + word).length > maxChunkSize) {
          if (wordChunk) chunks.push(wordChunk.trim());
          wordChunk = word;
        } else {
          wordChunk = wordChunk ? `${wordChunk} ${word}` : word;
        }
      }
      if (wordChunk) chunks.push(wordChunk.trim());
    } else if ((current + ' ' + s).length > maxChunkSize) {
      if (current) chunks.push(current.trim());
      current = s;
    } else {
      current = current ? `${current} ${s}` : s;
    }
  }

  if (current.trim()) chunks.push(current.trim());
  return chunks.length > 0 ? chunks : [clean];
}

async function fetchLiveVoices(): Promise<EdgeVoice[]> {
  if (cachedVoices && Date.now() - cachedAt < VOICE_CACHE_MS) {
    return cachedVoices;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(EDGE_VOICES_URL, {
      signal: controller.signal,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0',
      },
    });
    clearTimeout(timer);

    if (!res.ok) throw new Error(`Voice list HTTP ${res.status}`);
    const rawList: Array<{
      ShortName: string;
      Gender: string;
      Locale: string;
      FriendlyName?: string;
    }> = await res.json();

    const mapped: EdgeVoice[] = rawList
      .filter((v) => v.ShortName && v.Locale)
      .map((v) => {
        const isIndian = v.Locale.endsWith('-IN');
        const { displayName, tag } = formatEdgeVoiceName(v.ShortName, v.FriendlyName);
        return {
          shortName: v.ShortName,
          displayName,
          gender: v.Gender || 'Female',
          locale: v.Locale,
          languageName: getLocaleLabel(v.Locale, v.FriendlyName),
          isIndian,
          tag,
        };
      })
      .sort((a, b) => {
        // Put Indian voices first, then sort by language & display name
        if (a.isIndian !== b.isIndian) return a.isIndian ? -1 : 1;
        if (a.locale === 'en-IN' && b.locale !== 'en-IN') return -1;
        if (b.locale === 'en-IN' && a.locale !== 'en-IN') return 1;
        if (a.locale === 'hi-IN' && b.locale !== 'hi-IN') return -1;
        if (b.locale === 'hi-IN' && a.locale !== 'hi-IN') return 1;
        const langCmp = a.languageName.localeCompare(b.languageName);
        if (langCmp !== 0) return langCmp;
        return a.displayName.localeCompare(b.displayName);
      });

    if (mapped.length > 0) {
      cachedVoices = mapped;
      cachedAt = Date.now();
      return mapped;
    }
  } catch (err) {
    console.warn('Edge TTS voice list fetch failed, using fallback voices:', err);
  }

  return FALLBACK_EDGE_VOICES;
}

async function synthesizeWithEdgeTTS(
  text: string,
  voiceName: string,
  rateMultiplier: number,
  pitchMultiplier: number
): Promise<Buffer> {
  const safeVoice = voiceName && /^[a-z]{2,4}-[A-Z]{2}-[A-Za-z0-9]+Neural$/.test(voiceName)
    ? voiceName
    : 'en-IN-NeerjaExpressiveNeural';

  const rateStr = toEdgeRateString(rateMultiplier);
  const pitchStr = toEdgePitchString(pitchMultiplier);
  const chunks = splitTextIntoChunks(text, 1200);

  const tts = new MsEdgeTTS({ connectionTimeoutMs: 10000, synthesisTimeoutMs: 30000 });
  try {
    await tts.setMetadata(safeVoice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);

    const buffers: Buffer[] = [];
    for (const chunk of chunks) {
      const escaped = escapeXml(chunk);
      const { audioStream } = tts.toStream(escaped, {
        rate: rateStr,
        pitch: pitchStr,
      });

      const chunkParts: Buffer[] = [];
      for await (const part of audioStream) {
        chunkParts.push(Buffer.isBuffer(part) ? part : Buffer.from(part));
      }
      if (chunkParts.length > 0) {
        buffers.push(Buffer.concat(chunkParts));
      }
    }

    const combined = Buffer.concat(buffers);
    if (combined.length === 0) {
      throw new Error('Empty audio stream returned by Edge TTS');
    }
    return combined;
  } finally {
    try {
      tts.close();
    } catch {
      // ignore socket close error
    }
  }
}

async function fallbackGoogleTTS(text: string, langCode: string): Promise<Buffer> {
  const chunks = splitTextIntoChunks(text, 180);
  const audioBuffers: Buffer[] = [];
  const tl = langCode.split('-')[0] || 'en';

  for (const chunk of chunks) {
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${encodeURIComponent(tl)}&client=tw-ob&q=${encodeURIComponent(chunk)}`;
    const response = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      },
    });
    if (response.ok) {
      const ab = await response.arrayBuffer();
      audioBuffers.push(Buffer.from(ab));
    }
  }

  if (audioBuffers.length === 0) {
    throw new Error('Both Edge TTS and fallback TTS failed to generate speech.');
  }
  return Buffer.concat(audioBuffers);
}

function buildAudioResponse(audioBuffer: Buffer, filename: string, download: boolean, engine: string) {
  const headers: Record<string, string> = {
    'Content-Type': 'audio/mpeg',
    'Content-Length': String(audioBuffer.length),
    'Cache-Control': 'no-store',
    'X-TTS-Engine': engine,
    'Content-Disposition': `${download ? 'attachment' : 'inline'}; filename="${filename}"`,
  };
  return new NextResponse(new Uint8Array(audioBuffer), { headers });
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    if (searchParams.get('voices') === '1') {
      const voices = await fetchLiveVoices();
      return NextResponse.json(
        { voices, total: voices.length },
        {
          headers: {
            'Cache-Control': 'public, s-maxage=43200, stale-while-revalidate=86400',
          },
        }
      );
    }

    const text = searchParams.get('text') || '';
    const voice = searchParams.get('voice') || 'en-IN-NeerjaExpressiveNeural';
    const rate = parseFloat(searchParams.get('rate') || '1') || 1;
    const pitch = parseFloat(searchParams.get('pitch') || '1') || 1;
    const download = searchParams.get('download') === '1';

    if (!text.trim()) {
      return NextResponse.json({ error: 'Text parameter is required' }, { status: 400 });
    }
    if (text.length > 8000) {
      return NextResponse.json({ error: 'Text exceeds maximum 8,000 characters per request.' }, { status: 400 });
    }

    const langPart = (voice.split('-').slice(0, 2).join('-') || 'en').toLowerCase();
    const filename = `usebro-${langPart}.mp3`;

    try {
      const buffer = await synthesizeWithEdgeTTS(text, voice, rate, pitch);
      return buildAudioResponse(buffer, filename, download, 'edge-tts');
    } catch (edgeErr) {
      console.warn('Edge TTS failed, falling back to Google TTS:', edgeErr);
      const lang = searchParams.get('lang') || voice.split('-')[0] || 'en';
      const fallbackBuf = await fallbackGoogleTTS(text, lang);
      return buildAudioResponse(fallbackBuf, filename, download, 'fallback-tts');
    }
  } catch (err: any) {
    console.error('TTS GET API error:', err);
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const text = typeof body?.text === 'string' ? body.text : '';
    const voice = typeof body?.voice === 'string' ? body.voice : 'en-IN-NeerjaExpressiveNeural';
    const rate = typeof body?.rate === 'number' ? body.rate : parseFloat(body?.rate || '1') || 1;
    const pitch = typeof body?.pitch === 'number' ? body.pitch : parseFloat(body?.pitch || '1') || 1;
    const download = Boolean(body?.download);

    if (!text.trim()) {
      return NextResponse.json({ error: 'Text is required.' }, { status: 400 });
    }
    if (text.length > 8000) {
      return NextResponse.json({ error: 'Text exceeds maximum 8,000 characters per conversion.' }, { status: 400 });
    }

    const langPart = (voice.split('-').slice(0, 2).join('-') || 'en').toLowerCase();
    const filename = `usebro-${langPart}.mp3`;

    try {
      const buffer = await synthesizeWithEdgeTTS(text, voice, rate, pitch);
      return buildAudioResponse(buffer, filename, download, 'edge-tts');
    } catch (edgeErr) {
      console.warn('Edge TTS POST failed, falling back to Google TTS:', edgeErr);
      const lang = voice.split('-')[0] || 'en';
      const fallbackBuf = await fallbackGoogleTTS(text, lang);
      return buildAudioResponse(fallbackBuf, filename, download, 'fallback-tts');
    }
  } catch (err: any) {
    console.error('TTS POST API error:', err);
    return NextResponse.json({ error: err.message || 'Failed to generate speech audio.' }, { status: 500 });
  }
}
