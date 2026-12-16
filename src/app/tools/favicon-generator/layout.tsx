import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
  title: 'Professional Favicon Generator - Create Icons for All Platforms',
  description: 'Generate a complete set of favicons for your website instantly. Create high-quality icons from images, text, or emojis for iOS, Android, and Desktop.',
  keywords: ['favicon generator', 'favicon creator', 'create favicon', 'ico generator', 'apple touch icon', 'favicon from image', 'favicon from text', 'emoji favicon', 'website icon generator'],
  path: '/tools/favicon-generator',
});

export default function FaviconGeneratorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
