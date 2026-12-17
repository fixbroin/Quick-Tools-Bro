'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BottomNavBar } from '@/components/BottomNavBar';
import { InstallPWAButton } from '@/components/InstallPWAButton';
import { ProgressBar } from '@/components/ProgressBar';
import { SITE_CONFIG } from '@/lib/config';
import { AGENT_ORG } from '@/lib/agent-docs';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '';
  const isAdminRoute = pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <>
        <ProgressBar />
        {children}
      </>
    );
  }

  return (
    <>
      <ProgressBar />
      <div className="flex min-h-screen flex-col pb-16 md:pb-0">
        <Header />
        <div className="container mx-auto flex justify-center py-1">
          <InstallPWAButton />
        </div>
        <main className="flex-1">{children}</main>
        {/* Mobile-only premium signature attribution */}
        <div className="block md:hidden py-6 text-center text-xs text-muted-foreground border-t border-border/40 bg-card/50 backdrop-blur-sm">
          <p className="font-semibold">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="mt-1 flex items-center justify-center gap-1 font-medium">
            <span>Made in India with</span>
            <span className="text-red-500 animate-pulse">❤️</span>
            <span>• A product of</span>
            <a
              href="https://fixbro.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-primary hover:underline"
            >
              FixBro.in
            </a>
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-[11px]">
            <Link href="/about" className="hover:text-primary hover:underline">
              About
            </Link>
            <Link href="/contact" className="hover:text-primary hover:underline">
              Contact
            </Link>
            <Link href="/privacy" className="hover:text-primary hover:underline">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-primary hover:underline">
              Terms
            </Link>
            <a href={`mailto:${AGENT_ORG.email}`} className="text-primary hover:underline">
              {AGENT_ORG.email}
            </a>
          </div>
        </div>
        <div className="hidden md:block">
          <Footer />
        </div>
      </div>
      <BottomNavBar />
    </>
  );
}
