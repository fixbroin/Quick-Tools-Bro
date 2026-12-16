import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online GST Calculator - Add/Remove GST Tax',
    description: 'Calculate GST (Goods & Services Tax) online client-side. Add GST to prices, or calculate GST inclusive values with CGST, SGST & IGST breakdowns.',
    keywords: ['gst calculator', 'add gst online', 'remove gst calculator', 'cgst sgst calculator', 'free tax tool'],
    path: '/tools/gst-calculator',
});

export default function GSTCalculatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
