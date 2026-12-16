import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
  title: 'Free Online Image Compressor - Reduce Image Size Without Quality Loss',
  description: 'Compress JPG, PNG, and WebP images online for free. Reduce file size up to 90% without losing quality. Fast, secure, and entirely browser-based.',
  keywords: ['image compressor', 'reduce image size', 'online image compression', 'compress png', 'compress jpg', 'webp compressor', 'free photo compressor'],
  path: '/tools/image-compressor',
});

export default function ImageCompressorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
