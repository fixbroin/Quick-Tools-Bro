import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online URL Encoder & Decoder',
    description: 'Encode or decode URL query strings and parameters client-side. Fast, safe, and completely free.',
    keywords: ['url encoder', 'url decoder', 'url escape string', 'percent encoding calculator', 'free developer tool'],
    path: '/tools/url-encode',
});

export default function URLEncodeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
