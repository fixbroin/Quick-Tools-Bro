import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online Stopwatch - Precision Lap Timer',
    description: 'Track time with millisecond precision online client-side. Set laps, view differentials, and analyze time splits completely in your browser.',
    keywords: ['stopwatch online', 'precision lap timer', 'split timer', 'millisecond stopwatch', 'free daily tool'],
    path: '/tools/stopwatch',
});

export default function StopwatchLayout({ children }: { children: React.ReactNode }) {
  return children;
}
