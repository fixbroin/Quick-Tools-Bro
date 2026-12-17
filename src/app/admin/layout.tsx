import type { Metadata } from 'next';
import { AdminPanelProvider } from '@/context/AdminPanelContext';
import AdminClientLayout from './AdminClientLayout';

export const metadata: Metadata = {
  title: {
    default: 'UseBro Admin',
    template: '%s | UseBro Admin',
  },
  description: 'Private administration control panel for UseBro.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminPanelProvider>
      <AdminClientLayout>{children}</AdminClientLayout>
    </AdminPanelProvider>
  );
}
