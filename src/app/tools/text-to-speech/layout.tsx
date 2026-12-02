import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'AI Text-to-Speech Converter - Free Indian & Global Neural Voices MP3',
    description: 'Convert text into natural-sounding Microsoft Edge Neural voices for free. Includes all 21 Indian voices (Hindi, Telugu, Tamil, Kannada, Malayalam, Marathi, Gujarati, Bengali, Urdu, Indian English) and 300+ global voices with instant MP3 download.',
    keywords: [
        'text to speech online', 'edge tts online', 'free ai voice generator', 'indian text to speech mp3',
        'hindi text to speech', 'telugu text to speech', 'tamil text to speech', 'text to speech mp3 download'
    ],
    path: '/tools/text-to-speech',
});

export default function TextToSpeechLayout({ children }: { children: React.ReactNode }) {
  return children;
}
