import { Metadata } from 'next';import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
  title: 'Free Image Background Remover Online - 100% Automatic & Private',
  description: 'Remove background from images (JPG, PNG, WebP) instantly for free. Our AI-powered tool runs 100% in your browser, ensuring your photos never leave your device. No registration required.',
  keywords: ['remove background online', 'free background remover', 'transparent background maker', 'automatic background removal', 'ai image editor', 'png transparency', 'private image editor'],
  path: '/tools/image-background-remover',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
