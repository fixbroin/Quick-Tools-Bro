import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online Username Generator - Cool Gaming & Social Tags',
    description: 'Generate catchy, random usernames for games, social networks, or forums client-side. Completely free, customizable, and instant.',
    keywords: ['username generator', 'gamer tag generator', 'cool usernames', 'random handle creator', 'free daily tool'],
    path: '/tools/username-generator',
});

export default function UsernameGeneratorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
