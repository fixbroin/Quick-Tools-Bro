'use client';

import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import {
  Play,
  Pause,
  Square,
  Volume2,
  Sparkles,
  Download,
  Loader2,
  Globe,
  Search,
  RotateCcw,
  CheckCircle2,
  Wand2,
  Trash2,
} from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import { SITE_CONFIG } from '@/lib/config';
import {
  EdgeVoice,
  FALLBACK_EDGE_VOICES,
  SAMPLE_TEXT_BY_LOCALE,
} from '@/lib/edge-voices';

interface GeneratedAudio {
  key: string;
  url: string;
  blob: Blob;
  voice: string;
  sizeBytes: number;
}

const MAX_TEXT_LENGTH = 20000;

function splitClientChunks(text: string, maxChunkSize = 1400): string[] {
  const clean = text.replace(/\r\n/g, '\n').trim();
  if (clean.length <= maxChunkSize) return [clean];

  const chunks: string[] = [];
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

export default function TextToSpeechPage() {
  const [text, setText] = useState<string>(SAMPLE_TEXT_BY_LOCALE['en-IN']);
  const [allVoices, setAllVoices] = useState<EdgeVoice[]>(FALLBACK_EDGE_VOICES);
  const [isLoadingVoices, setIsLoadingVoices] = useState<boolean>(true);

  // Voice filters
  const [regionScope, setRegionScope] = useState<'india' | 'all'>('india');
  const [languageFilter, setLanguageFilter] = useState<string>('all');
  const [genderFilter, setGenderFilter] = useState<'all' | 'Female' | 'Male'>('all');
  const [voiceSearch, setVoiceSearch] = useState<string>('');
  const [selectedVoice, setSelectedVoice] = useState<string>('en-IN-NeerjaExpressiveNeural');

  // Speech parameters
  const [rate, setRate] = useState<number>(1.0);
  const [pitch, setPitch] = useState<number>(1.0);

  // Audio playback & download states
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isPreviewing, setIsPreviewing] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [chunkProgress, setChunkProgress] = useState<{ current: number; total: number } | null>(null);
  const [genPercent, setGenPercent] = useState<number | null>(null);
  const [generatedAudio, setGeneratedAudio] = useState<GeneratedAudio | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  // Fetch all 300+ live Microsoft Edge Neural voices
  useEffect(() => {
    let active = true;
    fetch('/api/tts?voices=1')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.voices?.length) return;
        setAllVoices(data.voices);
      })
      .catch(() => {
        // Fallback voices already pre-loaded
      })
      .finally(() => {
        if (active) setIsLoadingVoices(false);
      });

    return () => {
      active = false;
    };
  }, []);

  // Cleanup blob URLs on unmount or replacement
  useEffect(() => {
    return () => {
      if (generatedAudio?.url) {
        URL.revokeObjectURL(generatedAudio.url);
      }
    };
  }, [generatedAudio]);

  // Unique languages in current region scope
  const availableLanguages = useMemo(() => {
    const base = regionScope === 'india'
      ? allVoices.filter((v) => v.isIndian)
      : allVoices;
    const map = new Map<string, string>();
    for (const v of base) {
      if (!map.has(v.locale)) {
        map.set(v.locale, v.languageName);
      }
    }
    return Array.from(map.entries()).map(([locale, label]) => ({ locale, label }));
  }, [allVoices, regionScope]);

  // Filtered voice list
  const filteredVoices = useMemo(() => {
    const query = voiceSearch.trim().toLowerCase();
    return allVoices.filter((v) => {
      if (regionScope === 'india' && !v.isIndian) return false;
      if (languageFilter !== 'all' && v.locale !== languageFilter) return false;
      if (genderFilter !== 'all' && v.gender !== genderFilter) return false;
      if (query) {
        const hay = `${v.displayName} ${v.languageName} ${v.locale} ${v.shortName} ${v.gender}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [allVoices, regionScope, languageFilter, genderFilter, voiceSearch]);

  // Ensure selectedVoice is always valid (synchronously + via state sync)
  const effectiveVoice = useMemo(() => {
    if (filteredVoices.some((v) => v.shortName === selectedVoice)) {
      return selectedVoice;
    }
    return filteredVoices[0]?.shortName || selectedVoice;
  }, [filteredVoices, selectedVoice]);

  useEffect(() => {
    if (filteredVoices.length > 0 && !filteredVoices.some((v) => v.shortName === selectedVoice)) {
      setSelectedVoice(filteredVoices[0].shortName);
    }
  }, [filteredVoices, selectedVoice]);

  const currentVoiceObj = useMemo(
    () => allVoices.find((v) => v.shortName === effectiveVoice) || allVoices[0],
    [allVoices, effectiveVoice]
  );

  const currentCacheKey = `${text.trim()}::${effectiveVoice}::${rate.toFixed(1)}::${pitch.toFixed(1)}`;
  const isAudioFresh = generatedAudio?.key === currentCacheKey;

  const synthesizeAudio = useCallback(
    async (
      inputText: string,
      voiceName: string,
      rateVal: number,
      pitchVal: number,
      trackProgress = true
    ): Promise<Blob> => {
      const chunks = splitClientChunks(inputText, 1400);
      const blobs: Blob[] = [];
      let timer: ReturnType<typeof setInterval> | null = null;

      try {
        if (trackProgress) {
          setGenPercent(5);
        }

        for (let i = 0; i < chunks.length; i++) {
          const basePct = (i / chunks.length) * 100;
          const nextPct = ((i + 1) / chunks.length) * 100;
          const maxCap = basePct + (nextPct - basePct) * 0.88;

          if (trackProgress) {
            if (chunks.length > 1) {
              setChunkProgress({ current: i + 1, total: chunks.length });
            }
            if (timer) clearInterval(timer);
            setGenPercent((prev) => Math.max(prev ?? 0, Math.round(basePct) || 5));
            timer = setInterval(() => {
              setGenPercent((prev) => {
                const cur = prev ?? basePct;
                if (cur >= maxCap) return cur;
                const step = Math.max(1, Math.round((maxCap - cur) * 0.22));
                return Math.min(Math.round(maxCap), cur + step);
              });
            }, 140);
          }

          let partBlob: Blob | null = null;
          let lastErr: Error | null = null;

          // 1 automatic retry per chunk for transient network hiccups on long audio
          for (let attempt = 0; attempt < 2; attempt++) {
            try {
              const response = await fetch('/api/tts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  text: chunks[i],
                  voice: voiceName,
                  rate: rateVal,
                  pitch: pitchVal,
                }),
              });

              if (!response.ok) {
                const errData = await response.json().catch(() => null);
                throw new Error(errData?.error || 'Failed to generate speech audio.');
              }
              partBlob = await response.blob();
              break;
            } catch (err: any) {
              lastErr = err;
            }
          }

          if (timer) {
            clearInterval(timer);
            timer = null;
          }

          if (!partBlob) {
            throw lastErr || new Error(`Failed on part ${i + 1} of ${chunks.length}`);
          }
          blobs.push(partBlob);
          if (trackProgress) {
            setGenPercent(Math.round(nextPct));
          }
        }

        return blobs.length === 1 ? blobs[0] : new Blob(blobs, { type: 'audio/mpeg' });
      } finally {
        if (timer) clearInterval(timer);
        if (trackProgress) {
          setChunkProgress(null);
          setGenPercent(null);
        }
      }
    },
    []
  );

  const handlePlay = async () => {
    const trimmed = text.trim();
    if (!trimmed) {
      toast({ title: 'Enter some text first', variant: 'destructive' });
      return;
    }
    if (trimmed.length > MAX_TEXT_LENGTH) {
      toast({
        title: 'Text too long',
        description: `Please keep text under ${MAX_TEXT_LENGTH.toLocaleString()} characters.`,
        variant: 'destructive',
      });
      return;
    }

    // Stop any preview audio
    if (previewAudioRef.current) {
      previewAudioRef.current.pause();
    }

    // Resume / toggle if current generated audio is already up-to-date
    if (isAudioFresh && generatedAudio && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        await audioRef.current.play();
      }
      return;
    }

    setIsGenerating(true);
    try {
      const blob = await synthesizeAudio(trimmed, effectiveVoice, rate, pitch);
      const url = URL.createObjectURL(blob);

      setGeneratedAudio({
        key: currentCacheKey,
        url,
        blob,
        voice: effectiveVoice,
        sizeBytes: blob.size,
      });

      // Wait a tick for <audio src={url} /> to bind, or set directly on ref
      setTimeout(async () => {
        if (audioRef.current) {
          audioRef.current.src = url;
          await audioRef.current.play().catch(() => {});
        }
      }, 40);
    } catch (err: any) {
      console.error(err);
      toast({
        title: 'Speech Generation Failed',
        description: err.message || 'Could not synthesize audio right now. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  };

  const handlePreviewVoice = async () => {
    if (!currentVoiceObj) return;
    setIsPreviewing(true);
    try {
      const samplePhrase =
        SAMPLE_TEXT_BY_LOCALE[currentVoiceObj.locale] ||
        `Hello, I am ${currentVoiceObj.displayName}. This is a preview of my neural voice.`;
      const shortPreview = samplePhrase.split(/[.!?।॥。！？؟]/)[0] + '.';
      const blob = await synthesizeAudio(shortPreview, currentVoiceObj.shortName, rate, pitch, false);
      const url = URL.createObjectURL(blob);

      if (previewAudioRef.current) {
        previewAudioRef.current.pause();
      }
      const audio = new Audio(url);
      previewAudioRef.current = audio;
      audio.onended = () => URL.revokeObjectURL(url);
      await audio.play();
    } catch (err: any) {
      toast({
        title: 'Preview Failed',
        description: err.message || 'Unable to preview this voice.',
        variant: 'destructive',
      });
    } finally {
      setIsPreviewing(false);
    }
  };

  const handleDownload = async () => {
    const trimmed = text.trim();
    if (!trimmed) {
      toast({ title: 'Enter some text first', variant: 'destructive' });
      return;
    }
    if (trimmed.length > MAX_TEXT_LENGTH) {
      toast({
        title: 'Text too long',
        description: `Please keep text under ${MAX_TEXT_LENGTH.toLocaleString()} characters.`,
        variant: 'destructive',
      });
      return;
    }

    setIsDownloading(true);
    try {
      let blobToDownload: Blob;

      if (isAudioFresh && generatedAudio) {
        // Download exact same audio already generated & heard
        blobToDownload = generatedAudio.blob;
      } else {
        blobToDownload = await synthesizeAudio(trimmed, effectiveVoice, rate, pitch);
        const url = URL.createObjectURL(blobToDownload);
        setGeneratedAudio({
          key: currentCacheKey,
          url,
          blob: blobToDownload,
          voice: effectiveVoice,
          sizeBytes: blobToDownload.size,
        });
      }

      const downloadUrl = URL.createObjectURL(blobToDownload);
      const a = document.createElement('a');
      a.href = downloadUrl;
      const siteSlug = (SITE_CONFIG.name || 'usebro')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const langSlug = (currentVoiceObj?.languageName || 'english')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      a.download = `${siteSlug}-${langSlug}.mp3`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(downloadUrl);

      toast({
        title: 'MP3 Downloaded!',
        description: `Saved using ${currentVoiceObj?.displayName || selectedVoice} (${currentVoiceObj?.languageName || ''}).`,
      });
    } catch (err: any) {
      console.error(err);
      toast({
        title: 'Download Failed',
        description: err.message || 'An error occurred while exporting the MP3 file.',
        variant: 'destructive',
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const handleInsertSample = () => {
    const locale = currentVoiceObj?.locale || 'en-IN';
    const sample =
      SAMPLE_TEXT_BY_LOCALE[locale] ||
      SAMPLE_TEXT_BY_LOCALE['en-IN'];
    setText(sample);
  };

  const characterCount = text.length;
  const wordCount = text.trim().split(/\s+/).filter((w) => w.length > 0).length;
  const estSeconds = Math.ceil((wordCount / (200 * rate)) * 60);
  const estReadTime =
    estSeconds < 60 ? `${estSeconds}s` : `${Math.floor(estSeconds / 60)}m ${estSeconds % 60}s`;

  const indianVoiceCount = useMemo(
    () => allVoices.filter((v) => v.isIndian).length,
    [allVoices]
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="shadow-lg border-primary/10">
        <CardHeader className="bg-primary/5 border-b p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2 font-black text-xl sm:text-2xl">
                <Volume2 className="text-primary h-6 w-6" /> AI TEXT-TO-SPEECH STUDIO
              </CardTitle>
              <CardDescription className="mt-1">
                Powered by free Microsoft Edge Neural Voices — play &amp; download studio-quality MP3s in the exact same voice.
              </CardDescription>
            </div>
            <Badge variant="secondary" className="gap-1.5 font-semibold px-3 py-1">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              {allVoices.length} Neural Voices Free
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="p-5 sm:p-6 space-y-6">
          {/* Text Input */}
          <div className="space-y-2">
            <div className="flex flex-wrap justify-between items-center gap-2">
              <Label htmlFor="tts-text" className="font-bold">
                Enter Script or Text
              </Label>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleInsertSample}
                  className="h-7 text-xs gap-1 text-primary hover:text-primary"
                >
                  <Wand2 className="h-3 w-3" /> Load {currentVoiceObj?.languageName || 'Sample'} Text
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setText('')}
                  disabled={!text}
                  className="h-7 text-xs gap-1 text-muted-foreground"
                >
                  <Trash2 className="h-3 w-3" /> Clear
                </Button>
              </div>
            </div>

            <textarea
              id="tts-text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={MAX_TEXT_LENGTH}
              placeholder="Type or paste your text in English, Hindi, Telugu, Tamil, Kannada, Malayalam, Marathi, Gujarati, Bengali, Urdu, or any global language..."
              className="w-full min-h-[160px] rounded-xl border border-primary/15 bg-card p-4 text-sm shadow-inner focus:outline-none focus:ring-2 focus:ring-primary/30 resize-y"
            />

            <div className="flex flex-wrap justify-between items-center text-xs text-muted-foreground font-mono">
              <span>
                Words: {wordCount} | Est. Duration: {estReadTime}
              </span>
              <span className={characterCount > MAX_TEXT_LENGTH * 0.9 ? 'text-amber-500 font-bold' : ''}>
                {characterCount.toLocaleString()} / {MAX_TEXT_LENGTH.toLocaleString()} chars
              </span>
            </div>
          </div>

          {/* Region & Language Filters */}
          <div className="space-y-4 border-t pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Label className="font-bold flex items-center gap-1.5">
                <Globe className="h-4 w-4 text-primary" /> Choose Voice Region
              </Label>
              <div className="inline-flex rounded-xl border bg-muted/40 p-1 gap-1">
                <Button
                  type="button"
                  size="sm"
                  variant={regionScope === 'india' ? 'default' : 'ghost'}
                  className="h-8 rounded-lg text-xs font-semibold"
                  onClick={() => {
                    setRegionScope('india');
                    setLanguageFilter('all');
                  }}
                >
                  🇮🇳 Indian Voices ({indianVoiceCount})
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={regionScope === 'all' ? 'default' : 'ghost'}
                  className="h-8 rounded-lg text-xs font-semibold"
                  onClick={() => {
                    setRegionScope('all');
                    setLanguageFilter('all');
                  }}
                >
                  🌐 All Global ({allVoices.length})
                </Button>
              </div>
            </div>

            {/* Filter Controls Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Language</Label>
                <Select value={languageFilter} onValueChange={setLanguageFilter}>
                  <SelectTrigger className="rounded-xl h-10 text-xs">
                    <SelectValue placeholder="All Languages" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl max-h-72">
                    <SelectItem value="all">All Languages ({availableLanguages.length})</SelectItem>
                    {availableLanguages.map((lang) => (
                      <SelectItem key={lang.locale} value={lang.locale}>
                        {lang.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Gender</Label>
                <Select
                  value={genderFilter}
                  onValueChange={(val) => setGenderFilter(val as 'all' | 'Female' | 'Male')}
                >
                  <SelectTrigger className="rounded-xl h-10 text-xs">
                    <SelectValue placeholder="All Genders" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="all">All Genders</SelectItem>
                    <SelectItem value="Female">Female Voices</SelectItem>
                    <SelectItem value="Male">Male Voices</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Search Voice</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <Input
                    value={voiceSearch}
                    onChange={(e) => setVoiceSearch(e.target.value)}
                    placeholder="e.g. Neerja, Hindi, Mohan..."
                    className="pl-8 rounded-xl h-10 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Voice Picker + Test Voice */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
              <div className="md:col-span-9 space-y-1.5">
                <div className="flex justify-between items-center">
                  <Label htmlFor="voice-select" className="font-bold">
                    Neural AI Voice ({filteredVoices.length} available)
                  </Label>
                  {isLoadingVoices && (
                    <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                      <Loader2 className="h-3 w-3 animate-spin" /> Syncing all 300+ global voices...
                    </span>
                  )}
                </div>
                <Select value={effectiveVoice} onValueChange={setSelectedVoice}>
                  <SelectTrigger id="voice-select" className="rounded-xl h-11">
                    <SelectValue placeholder="Select a neural voice" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl max-h-80">
                    {filteredVoices.map((voice) => (
                      <SelectItem key={voice.shortName} value={voice.shortName}>
                        {`${voice.displayName} — ${voice.languageName} (${voice.gender})`}
                      </SelectItem>
                    ))}
                    {filteredVoices.length === 0 && (
                      <SelectItem value="none" disabled>
                        No voices match your filter
                      </SelectItem>
                    )}
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handlePreviewVoice}
                  disabled={isPreviewing || !selectedVoice}
                  className="w-full rounded-xl h-11 font-semibold border-primary/20 gap-2"
                >
                  {isPreviewing ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Volume2 className="h-4 w-4 text-primary" />
                  )}
                  Test Voice
                </Button>
              </div>
            </div>

            {/* Speed & Pitch */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <Label className="font-semibold">Speech Speed</Label>
                  <div className="flex items-center gap-1.5">
                    {[0.8, 1.0, 1.25].map((presetRate) => (
                      <button
                        key={presetRate}
                        type="button"
                        onClick={() => setRate(presetRate)}
                        className={`text-[10px] px-2 py-0.5 rounded-md border font-mono ${
                          Math.abs(rate - presetRate) < 0.05
                            ? 'bg-primary text-primary-foreground border-primary'
                            : 'bg-muted/40 text-muted-foreground hover:bg-muted'
                        }`}
                      >
                        {presetRate}x
                      </button>
                    ))}
                    <span className="text-primary font-mono text-xs font-bold ml-1">
                      {rate.toFixed(1)}x
                    </span>
                  </div>
                </div>
                <Slider
                  value={[rate]}
                  min={0.5}
                  max={2.0}
                  step={0.1}
                  onValueChange={([val]) => setRate(val)}
                  className="py-2"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <Label className="font-semibold">Voice Pitch</Label>
                  <div className="flex items-center gap-2">
                    {pitch !== 1.0 && (
                      <button
                        type="button"
                        onClick={() => setPitch(1.0)}
                        className="text-[10px] text-muted-foreground hover:text-foreground inline-flex items-center gap-0.5"
                      >
                        <RotateCcw className="h-2.5 w-2.5" /> Reset
                      </button>
                    )}
                    <span className="text-primary font-mono text-xs font-bold">
                      {pitch === 1 ? 'Normal' : `${pitch > 1 ? '+' : ''}${Math.round((pitch - 1) * 50)}Hz`}
                    </span>
                  </div>
                </div>
                <Slider
                  value={[pitch]}
                  min={0.5}
                  max={1.5}
                  step={0.1}
                  onValueChange={([val]) => setPitch(val)}
                  className="py-2"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 justify-center border-t pt-5">
            <Button
              type="button"
              onClick={handlePlay}
              disabled={!text.trim() || isGenerating || isDownloading}
              className="rounded-xl h-11 px-7 font-bold shadow-md gap-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {genPercent !== null
                    ? `Generating ${genPercent}%`
                    : 'Generating Voice...'}
                </>
              ) : isPlaying ? (
                <>
                  <Pause className="h-4 w-4 fill-current" /> Pause Audio
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" /> {isAudioFresh ? 'Play Speech' : 'Generate & Play'}
                </>
              )}
            </Button>

            <Button
              type="button"
              onClick={handleStop}
              disabled={!isPlaying}
              variant="outline"
              className="rounded-xl h-11 px-5 font-bold border-primary/20 gap-2"
            >
              <Square className="h-4 w-4 fill-current" /> Stop
            </Button>

            <Button
              type="button"
              onClick={handleDownload}
              disabled={!text.trim() || isDownloading || isGenerating}
              variant="outline"
              className="rounded-xl h-11 px-7 font-bold border-primary/30 bg-primary/5 hover:bg-primary/10 shadow-sm gap-2"
            >
              {isDownloading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {genPercent !== null ? `Downloading ${genPercent}%` : 'Downloading...'}
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  Download MP3 ({currentVoiceObj?.displayName?.split(' ')[0] || 'Voice'})
                </>
              )}
            </Button>
          </div>

          {/* Live Generation Percentage Progress Bar */}
          {(isGenerating || isDownloading) && genPercent !== null && (
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-3 space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span>
                  {chunkProgress
                    ? `Synthesizing part ${chunkProgress.current} of ${chunkProgress.total} (${currentVoiceObj?.displayName || 'Voice'})...`
                    : `Synthesizing ${currentVoiceObj?.displayName || 'Voice'} (${currentVoiceObj?.languageName || ''})...`}
                </span>
                <span className="font-mono text-primary font-bold">{genPercent}%</span>
              </div>
              <Progress value={genPercent} className="h-2" />
            </div>
          )}

          {/* Generated Audio Player */}
          {generatedAudio && (
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-2.5 animate-in fade-in-50 duration-200">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-primary flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" />
                  Ready: {currentVoiceObj?.displayName} ({currentVoiceObj?.languageName})
                </span>
                <span className="font-mono text-muted-foreground">
                  {(generatedAudio.sizeBytes / 1024).toFixed(1)} KB • MP3 96kbps
                  {!isAudioFresh && ' (Settings changed — click Play/Download to update)'}
                </span>
              </div>
              <audio
                ref={audioRef}
                src={generatedAudio.url}
                controls
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                className="w-full h-10"
              />
            </div>
          )}

          {/* Hidden audio tag pre-mounted before first generation */}
          {!generatedAudio && (
            <audio
              ref={audioRef}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              className="hidden"
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
