import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online Image Rotator - Rotate & Flip Images',
    description: 'Rotate images by 90, 180, or 270 degrees, or flip them horizontally/vertically. Safe, instant, and runs entirely in your browser.',
    keywords: ['rotate image', 'flip photo', 'mirror image online', 'rotate photo clockwise', 'free photo rotator'],
    path: '/tools/rotate-image',
});

export default function RotateImageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
