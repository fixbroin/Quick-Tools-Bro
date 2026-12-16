import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Terms and Conditions Generator - Create Free T&Cs',
    description: 'Generate professional terms and conditions tailored for your website or app. Create a custom T&C document by answering a few simple questions.',
    keywords: ['terms and conditions generator', 'legal document generator', 'free terms and conditions', 't&c generator', 'website terms', 'app policy'],
    path: '/tools/terms-and-conditions-generator',
});

export default function TermsAndConditionsGeneratorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
