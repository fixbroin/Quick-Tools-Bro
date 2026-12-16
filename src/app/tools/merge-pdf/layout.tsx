
import { Metadata } from 'next';import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
  title: 'Merge PDF Files Online - Combine PDF for Free',
  description: 'Easily combine multiple PDF files into a single document. Safe, fast, and runs entirely in your browser without uploading your files.',
  keywords: ['merge pdf', 'combine pdf', 'join pdf', 'pdf merger online', 'free pdf tools', 'browser based pdf merger'],
  path: '/tools/merge-pdf',
});

export default function MergePDFLayout({ children }: { children: React.ReactNode }) {
  return children;
}
