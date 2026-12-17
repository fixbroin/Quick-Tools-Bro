'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  LayoutGrid,
  Megaphone,
  Image as ImageIcon,
  Download,
  Target,
  Link2,
  Database,
  UserCircle,
  ChevronRight,
  RefreshCw,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { SITE_CONFIG } from '@/lib/config';
import { useAdminPanel } from '@/context/AdminPanelContext';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutGrid },
  { href: '/admin/account', label: 'Admin Profile', icon: UserCircle },
  { type: 'separator', label: 'Monetization & Promos' },
  { href: '/admin/ads', label: 'Ads & Slots', icon: Megaphone },
  { href: '/admin/banners', label: 'Banners & Modes', icon: ImageIcon },
  { href: '/admin/download-gate', label: 'Download Gate & Affiliates', icon: Download },
  { type: 'separator', label: 'Platform & SEO' },
  { href: '/admin/seo', label: 'SEO & Analytics', icon: Target },
  { href: '/admin/short-links', label: 'Short Links', icon: Link2 },
  { href: '/admin/database', label: 'Database Tools', icon: Database },
] as const;

export default function AdminSidebarContent() {
  const pathname = usePathname() || '';
  const { isMobile, setOpenMobile } = useSidebar();
  const { syncDbAndCache } = useAdminPanel();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const saved = sessionStorage.getItem('usebro-admin-sidebar-scroll');
    if (saved) container.scrollTop = parseInt(saved, 10) || 0;

    let timer: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (scrollContainerRef.current) {
          sessionStorage.setItem(
            'usebro-admin-sidebar-scroll',
            String(scrollContainerRef.current.scrollTop)
          );
        }
      }, 150);
    };
    container.addEventListener('scroll', onScroll);
    return () => {
      container.removeEventListener('scroll', onScroll);
      clearTimeout(timer);
    };
  }, []);

  const handleLinkClick = () => {
    if (isMobile) setOpenMobile(false);
  };

  const handleSync = async () => {
    setIsRefreshing(true);
    await syncDbAndCache();
    setIsRefreshing(false);
  };

  return (
    <>
      <SidebarHeader className="p-4 md:p-3 border-b bg-card transition-all duration-300 group-data-[collapsible=icon]:p-2 group-data-[collapsible=icon]:items-center">
        <Link
          href="/admin"
          onClick={handleLinkClick}
          className="flex items-center gap-2.5 group-data-[collapsible=icon]:justify-center"
        >
          <Image
            src="/android-chrome-192x192.png"
            alt={SITE_CONFIG.name}
            width={34}
            height={34}
            className="rounded-lg shadow-sm shrink-0"
          />
          <div className="flex flex-col leading-none group-data-[collapsible=icon]:hidden">
            <span className="font-headline text-base font-black tracking-tight">{SITE_CONFIG.name}</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
              Admin Panel
            </span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent ref={scrollContainerRef} className="pb-8 overflow-x-hidden">
        <SidebarMenu className="gap-1 px-2 pt-4 group-data-[collapsible=icon]:px-1">
          {navItems.map((item, idx) => {
            if ('type' in item && item.type === 'separator') {
              return (
                <div
                  key={`sep-${idx}`}
                  className="px-4 py-4 mt-3 mb-1 group-data-[collapsible=icon]:hidden"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-black text-accent uppercase tracking-[0.2em] whitespace-nowrap">
                      {item.label}
                    </span>
                    <div className="h-px w-full bg-accent/20" />
                  </div>
                </div>
              );
            }

            if (!('href' in item)) return null;
            const isActiveRoute =
              item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href);
            const IconComponent = item.icon;

            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  tooltip={{ children: item.label, side: 'right', align: 'center' }}
                  className={cn(
                    'h-11 transition-all duration-300 rounded-xl px-4 group mb-1 border shadow-sm group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:rounded-lg',
                    isActiveRoute
                      ? 'bg-primary text-primary-foreground font-bold shadow-lg border-primary !opacity-100 hover:bg-primary hover:text-primary-foreground'
                      : 'bg-muted/30 text-slate-700 dark:text-slate-300 hover:bg-muted/60 hover:text-primary hover:translate-x-1 opacity-90 hover:opacity-100 border-border/40 hover:border-primary/20'
                  )}
                >
                  <Link
                    href={item.href}
                    onClick={handleLinkClick}
                    className="flex items-center w-full group-data-[collapsible=icon]:justify-center"
                  >
                    <IconComponent
                      className={cn(
                        'h-4 w-4 shrink-0 transition-transform duration-300',
                        isActiveRoute
                          ? 'text-primary-foreground scale-110'
                          : 'text-slate-500 dark:text-slate-400 group-hover:text-primary group-hover:scale-110'
                      )}
                    />
                    <span className="ml-3 truncate flex-grow group-data-[collapsible=icon]:hidden">
                      {item.label}
                    </span>
                    {isActiveRoute && (
                      <ChevronRight className="h-3 w-3 text-primary-foreground opacity-80 group-data-[collapsible=icon]:hidden" />
                    )}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>

        {/* System Cache & DB Control (matches FixBro bottom red button) */}
        <div className="px-4 mt-8 mb-4 group-data-[collapsible=icon]:px-1 group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:items-center">
          <div className="flex items-center gap-3 mb-4 group-data-[collapsible=icon]:hidden">
            <span className="text-[10px] font-black text-accent uppercase tracking-[0.2em] whitespace-nowrap">
              Cache Control
            </span>
            <div className="h-px w-full bg-accent/20" />
          </div>
          <button
            type="button"
            onClick={handleSync}
            disabled={isRefreshing}
            title="Clear Cache & Sync DB"
            className="w-full flex items-center h-11 transition-all duration-300 rounded-xl px-4 group bg-destructive/10 text-destructive border border-destructive/20 hover:bg-destructive hover:text-white shadow-sm disabled:opacity-50 group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:rounded-lg group-data-[collapsible=icon]:w-10 group-data-[collapsible=icon]:h-10"
          >
            <RefreshCw
              className={cn(
                'h-4 w-4 shrink-0 transition-transform duration-700',
                isRefreshing && 'animate-spin'
              )}
            />
            <span className="ml-3 truncate font-bold text-sm group-data-[collapsible=icon]:hidden">
              Refresh Cache &amp; DB
            </span>
          </button>
        </div>
      </SidebarContent>
    </>
  );
}
