import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online Social Media Caption Generator',
    description: 'Create engaging social captions for Instagram, LinkedIn, or Twitter client-side. Completely free.',
    keywords: ['caption generator', 'instagram caption maker', 'linkedin post creator', 'tweets helper', 'free social tool'],
    path: '/tools/caption-generator',
});

export default function CaptionGeneratorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
