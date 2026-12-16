import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Privacy Policy Generator - Create a Free Privacy Policy',
    description: 'Create a legally compliant privacy policy for your website, app, or business. Answer a few questions to generate a custom policy in seconds.',
    keywords: ['privacy policy generator', 'legal document generator', 'free privacy policy', 'gdpr generator', 'ccpa generator', 'website policy'],
    path: '/tools/privacy-policy-generator',
});

export default function PrivacyPolicyGeneratorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
