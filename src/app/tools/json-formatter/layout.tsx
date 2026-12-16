import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online JSON Formatter & Validator',
    description: 'Format, pretty-print, minify, and validate JSON data online client-side. Fix lint issues and syntax errors instantly in your browser.',
    keywords: ['json formatter', 'json validator', 'format json online', 'minify json', 'free developer tool'],
    path: '/tools/json-formatter',
});

export default function JSONFormatterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
