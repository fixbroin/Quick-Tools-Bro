'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import AdminSidebarContent from '@/components/admin/AdminSidebarContent';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useAdminPanel } from '@/context/AdminPanelContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Loader2,
  ShieldCheck,
  ChevronDown,
  UserCircle,
  KeyRound,
  LogOut,
  ExternalLink,
  LayoutDashboard,
  Megaphone,
  Image as ImageIcon,
  Download,
  Link2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '';
  const router = useRouter();
  const { admin, authLoading, logout } = useAdminPanel();

  const mobileTabs = useMemo(
    () => [
      { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
      { label: 'Ads', href: '/admin/ads', icon: Megaphone },
      { label: 'Banners', href: '/admin/banners', icon: ImageIcon },
      { label: 'Gate', href: '/admin/download-gate', icon: Download },
      { label: 'Links', href: '/admin/short-links', icon: Link2 },
    ],
    []
  );

  const isTabActive = (href: string) =>
    href === '/admin' ? pathname === '/admin' : pathname.startsWith(href);

  // Separate full-screen login screen without sidebar/header/bottom-bar
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  // Full-screen secure loader while checking auth
  if (authLoading || !admin) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-background text-center flex-col">
        <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground font-black text-[10px] uppercase tracking-[0.3em] animate-pulse">
          UseBro Admin Secure Load...
        </p>
      </div>
    );
  }

  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar collapsible="icon" variant="sidebar" className="border-r bg-card text-card-foreground">
        <AdminSidebarContent />
      </Sidebar>

      <SidebarInset className="bg-muted/30 overflow-x-hidden flex flex-col min-h-screen transition-all duration-200">
        {/* Separate Admin Top Header Bar */}
        <header className="apple-glass-header sticky top-0 z-[30] transition-all duration-200 shrink-0">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-4">
              <div
                className="bg-muted/50 p-1.5 rounded-xl border border-border/40 shadow-sm hover:bg-muted transition-colors cursor-pointer group md:hidden"
                onClick={() => router.push('/admin')}
              >
                <ShieldCheck className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
              </div>

              <div className="flex items-center gap-3">
                <SidebarTrigger className="hidden md:inline-flex rounded-full h-10 w-10 bg-muted/50 hover:bg-primary hover:text-primary-foreground transition-all duration-200" />
                <div className="flex items-center gap-2">
                  <h2 className="text-base sm:text-lg font-black tracking-tight text-slate-800 dark:text-slate-100">
                    Admin Panel
                  </h2>
                  <div className="hidden sm:flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                    <span className="text-[10px] font-black text-primary uppercase tracking-widest">
                      Verified
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />

              <Button
                variant="ghost"
                size="icon"
                asChild
                className="rounded-full h-10 w-10 bg-muted/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                title="View Live Site"
              >
                <Link href="/" target="_blank">
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative flex items-center gap-2.5 h-11 px-2 pr-3 rounded-full border border-border/40 bg-card hover:bg-muted/50 hover:border-primary/20 transition-all duration-300 shadow-sm group"
                  >
                    <Avatar className="h-8 w-8 border-2 border-primary/20 group-hover:border-primary transition-colors">
                      <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs uppercase">
                        {admin.email ? admin.email[0] : 'A'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="hidden lg:flex flex-col items-start leading-none gap-1">
                      <span className="text-xs font-black truncate max-w-[120px]">
                        {admin.email.split('@')[0]}
                      </span>
                      <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">
                        Master
                      </span>
                    </div>
                    <ChevronDown className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  className="w-64 mt-2 rounded-2xl p-2 shadow-2xl border-border/40 animate-in slide-in-from-top-2 duration-300"
                  align="end"
                  forceMount
                >
                  <DropdownMenuLabel className="font-normal p-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black uppercase shadow-inner border border-primary/10">
                        {admin.email ? admin.email[0] : 'A'}
                      </div>
                      <div className="flex flex-col space-y-0.5 overflow-hidden">
                        <p className="text-sm font-black leading-none text-slate-900 dark:text-slate-100">
                          Administrator
                        </p>
                        <p className="text-[11px] font-medium text-muted-foreground truncate">
                          {admin.email}
                        </p>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="mx-2" />
                  <div className="py-1">
                    <DropdownMenuItem
                      asChild
                      className="rounded-xl px-4 py-2.5 cursor-pointer focus:bg-primary/5 focus:text-primary"
                    >
                      <Link href="/admin/account" className="flex items-center w-full">
                        <div className="p-1.5 bg-primary/10 rounded-lg mr-3 text-primary">
                          <UserCircle className="h-4 w-4" />
                        </div>
                        <span className="font-bold text-xs uppercase tracking-tight">Admin Profile</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      asChild
                      className="rounded-xl px-4 py-2.5 cursor-pointer focus:bg-primary/5 focus:text-primary"
                    >
                      <Link href="/admin/account" className="flex items-center w-full">
                        <div className="p-1.5 bg-primary/10 rounded-lg mr-3 text-primary">
                          <KeyRound className="h-4 w-4" />
                        </div>
                        <span className="font-bold text-xs uppercase tracking-tight">
                          Change Password
                        </span>
                      </Link>
                    </DropdownMenuItem>
                  </div>
                  <DropdownMenuSeparator className="mx-2" />
                  <DropdownMenuItem
                    onClick={logout}
                    className="rounded-xl px-4 py-2.5 cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10"
                  >
                    <div className="p-1.5 bg-destructive/10 rounded-lg mr-3">
                      <LogOut className="h-4 w-4" />
                    </div>
                    <span className="font-bold text-xs uppercase tracking-tight">System Logout</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <div className="md:hidden">
                <SidebarTrigger className="rounded-full h-10 w-10 bg-muted/50" />
              </div>
            </div>
          </div>
        </header>

        {/* Main Admin Content Area */}
        <main className="p-3 sm:p-5 lg:p-8 pb-24 md:pb-10 relative flex-grow">
          {children}
        </main>

        {/* Separate Admin Mobile Bottom Navigation Bar */}
        <nav
          aria-label="Admin bottom navigation"
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 apple-glass-bar px-3 py-2 flex items-center justify-around"
        >
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            const active = isTabActive(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={cn(
                  'flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all duration-300',
                  active
                    ? 'text-primary bg-primary/10'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Icon className={cn('h-5 w-5 transition-transform duration-300', active && 'scale-110')} />
                <span className="text-[9px] font-black uppercase tracking-wider">{tab.label}</span>
              </Link>
            );
          })}
        </nav>
      </SidebarInset>
    </SidebarProvider>
  );
}
