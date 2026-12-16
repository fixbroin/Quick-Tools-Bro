import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'JPG to PDF Converter - Combine JPGs into One PDF Free Instantly',
    description: 'Combine multiple JPG images into a single, easy-to-share PDF file for free. Reorder images and convert them in seconds, right in your browser. No uploads required.',
    keywords: ['jpg to pdf', 'convert jpg to pdf', 'image to pdf', 'combine jpg', 'pdf converter', 'online tool', 'free converter', 'instant jpg to pdf'],
    path: '/tools/jpg-to-pdf',
});

export default function JpgToPdfLayout({ children }: { children: React.ReactNode }) {
  return children;
}
