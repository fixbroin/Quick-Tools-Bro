import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online Blur Image Tool - Blur Photos Instantly',
    description: 'Blur parts or all of your images online client-side. Protect privacy, redact info, or create aesthetic blur effects entirely in your browser.',
    keywords: ['blur image', 'blur photo', 'redact image info', 'censor photo text', 'free image blur tool'],
    path: '/tools/blur-image',
});

export default function BlurImageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
