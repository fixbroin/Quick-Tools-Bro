import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online Countdown Timer - Circular Progress & Alarm',
    description: 'Set a countdown timer online client-side. Track time with a premium circular progress indicator and a built-in alarm audio warning.',
    keywords: ['online timer', 'countdown timer', 'set alarm', 'pomodoro study timer', 'free daily tool'],
    path: '/tools/timer',
});

export default function TimerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
