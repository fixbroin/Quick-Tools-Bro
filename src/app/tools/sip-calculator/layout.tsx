import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online SIP Calculator - Calculate Mutual Fund Returns',
    description: 'Calculate future returns on your Mutual Fund Systematic Investment Plan (SIP). Analyze wealth accumulation, total investment and interest value client-side.',
    keywords: ['sip calculator', 'mutual fund returns', 'wealth calculator', 'sip returns calculator', 'free investment tool'],
    path: '/tools/sip-calculator',
});

export default function SIPCalculatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
