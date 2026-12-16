import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Love Calculator - Check Compatibility Between Names',
    description: 'Calculate the love compatibility between two names with this fun tool. Find out your love percentage and see what the future holds!',
    keywords: ['love calculator', 'compatibility test', 'love percentage', 'name calculator', 'relationship tool', 'fun calculator', 'love meter'],
    path: '/tools/love-calculator',
});

export default function LoveCalculatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
