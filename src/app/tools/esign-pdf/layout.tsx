import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online eSign PDF - Sign PDF Documents',
    description: 'Sign your PDF documents online client-side. Draw, type, or upload your signature and embed it securely onto any PDF page.',
    keywords: ['esign pdf', 'sign pdf online', 'electronic signature', 'signature maker', 'free pdf signer'],
    path: '/tools/esign-pdf',
});

export default function eSignPDFLayout({ children }: { children: React.ReactNode }) {
  return children;
}
