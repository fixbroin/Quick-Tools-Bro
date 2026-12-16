import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online Resume Builder - Create PDF Resumes',
    description: 'Build professional, styled PDF resumes online client-side. Completely free, secure, and private.',
    keywords: ['resume builder', 'create resume online', 'free cv maker', 'pdf resume generator', 'free career tool'],
    path: '/tools/resume-builder',
});

export default function ResumeBuilderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
