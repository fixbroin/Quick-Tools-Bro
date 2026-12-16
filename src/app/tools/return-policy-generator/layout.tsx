import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Return Policy Generator - Create a Free Return Policy',
    description: 'Generate a transparent return policy to protect your business and build customer trust. Essential for eCommerce and retail businesses.',
    keywords: ['return policy generator', 'legal document generator', 'free return policy', 'ecommerce policy', 'refund policy', 'business policy'],
    path: '/tools/return-policy-generator',
});

export default function ReturnPolicyGeneratorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
