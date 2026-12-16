import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online GPA & CGPA Calculator - Student Tools',
    description: 'Calculate semester GPA and overall cumulative CGPA online client-side. Fast, safe, and completely free.',
    keywords: ['gpa calculator', 'cgpa calculator', 'calculate gpa online', 'student grade calculator', 'free student tool'],
    path: '/tools/gpa-calculator',
});

export default function GPACalculatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
