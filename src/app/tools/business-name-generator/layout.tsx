import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online Business Name Generator',
    description: 'Generate brandable, unique business names client-side based on seed keywords. Completely free and instant.',
    keywords: ['business name generator', 'brand name creator', 'company naming tool', 'store name ideas', 'free business tool'],
    path: '/tools/business-name-generator',
});

export default function BusinessNameGeneratorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
