import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online Email Writer - Custom Tone Email Maker',
    description: 'Draft professional, casual, request, or apology emails online client-side. Fast, safe, and completely free.',
    keywords: ['email writer', 'write email online', 'email templates', 'professional email maker', 'free marketing tool'],
    path: '/tools/email-writer',
});

export default function EmailWriterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
