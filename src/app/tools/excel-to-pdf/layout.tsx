import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online Excel / CSV to PDF Converter',
    description: 'Convert Excel tables or CSV files into formatted PDF tables client-side. Completely free, secure, and instant.',
    keywords: ['excel to pdf', 'csv to pdf', 'convert spreadsheet to pdf', 'table to pdf', 'pdf grid creator'],
    path: '/tools/excel-to-pdf',
});

export default function ExcelToPDFLayout({ children }: { children: React.ReactNode }) {
  return children;
}
