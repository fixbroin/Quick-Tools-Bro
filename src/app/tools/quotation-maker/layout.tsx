import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Quotation Maker - Create Professional Quotations',
    description: 'Easily create and customize professional quotations for your clients. Add items, calculate totals, and generate a downloadable PDF in seconds.',
    keywords: ['quotation maker', 'quote generator', 'estimate maker', 'business tools', 'freelance tool', 'create quotation'],
    path: '/tools/quotation-maker',
});

export default function QuotationMakerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
