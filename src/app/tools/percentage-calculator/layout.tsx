import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online Percentage Calculator - Quick Math Solver',
    description: 'Solve percentage problems online client-side. Calculate percentage increases, fractions, and percentage differences instantly.',
    keywords: ['percentage calculator', 'calculate percentage online', 'percentage increase calculator', 'fractions to percentage', 'free daily tool'],
    path: '/tools/percentage-calculator',
});

export default function PercentageCalculatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
