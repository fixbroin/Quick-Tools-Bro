import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'PDF Password Unlocker - Remove PDF Password Online',
    description: 'Free online PDF Password Unlocker to remove passwords, decryption restrictions, and security keys from your protected PDF files. 100% private, client-side browser processing.',
    keywords: ['pdf password remover', 'unlock pdf', 'remove pdf password', 'pdf decrypter', 'free pdf unlocker', 'remove pdf security', 'online tool'],
    path: '/tools/password-unlocker',
});

export default function PasswordUnlockerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
