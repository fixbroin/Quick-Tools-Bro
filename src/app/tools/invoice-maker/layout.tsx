import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Invoice Maker - Free Online Professional Invoice Generator',
    description: 'Create professional, GST-compliant invoices for your business for free. Customize, download as PDF, and manage your invoicing with ease. No registration required.',
    keywords: ['invoice maker', 'gst invoice generator', 'free invoice tool', 'billing software', 'business tools', 'create invoice', 'online invoice creator', 'professional invoices'],
    path: '/tools/invoice-maker',
});

export default function InvoiceMakerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
