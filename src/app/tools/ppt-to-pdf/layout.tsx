import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online Presentation (PPT) / Images to PDF Converter',
    description: 'Convert presentation slides, images, or files into landscape slide-deck PDF files. Private, fast, and completely free.',
    keywords: ['ppt to pdf', 'presentation to pdf', 'images to pdf slides', 'slides to pdf', 'pdf compiler'],
    path: '/tools/ppt-to-pdf',
});

export default function PPTToPDFLayout({ children }: { children: React.ReactNode }) {
  return children;
}
