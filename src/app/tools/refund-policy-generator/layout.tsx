import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Refund Policy Generator - Create a Free Refund Policy',
    description: 'Create a clear and professional refund policy for your business. Answer a few questions to generate a custom policy in seconds for your products or services.',
    keywords: ['refund policy generator', 'legal document generator', 'free refund policy', 'ecommerce policy', 'return policy', 'business policy'],
    path: '/tools/refund-policy-generator',
});

export default function RefundPolicyGeneratorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
