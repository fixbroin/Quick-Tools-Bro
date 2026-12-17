'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { format } from 'date-fns';
import {
  Sparkles,
  Megaphone,
  Image as ImageIcon,
  MousePointerClick,
  Download,
  Link2,
  RefreshCw,
  ExternalLink,
  ArrowUpRight,
  Database,
  ShieldCheck,
  Target,
  Activity,
  Loader2,
  Save,
} from 'lucide-react';
import { useAdminPanel } from '@/context/AdminPanelContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  href: string;
  icon: React.ElementType;
  accentBg: string;
  accentText: string;
  barColor: string;
  percent: number;
}

function StatCard({
  title,
  value,
  subtitle,
  href,
  icon: Icon,
  accentBg,
  accentText,
  barColor,
  percent,
}: StatCardProps) {
  return (
    <Link href={href} className="group block">
      <Card className="relative overflow-hidden rounded-3xl border border-border/60 bg-card shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        <CardContent className="p-5 pb-6">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                {title}
              </p>
              <p className="text-2xl font-extrabold tracking-tight text-foreground truncate">
                {value}
              </p>
              <p className="text-xs text-muted-foreground truncate">{subtitle}</p>
            </div>
            <div
              className={cn(
                'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110',
                accentBg,
                accentText
              )}
            >
              <Icon className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-[11px] font-semibold text-muted-foreground">
            <span>Configure</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </CardContent>
        <div className="h-1.5 w-full bg-muted/60">
          <div
            className={cn('h-full transition-all duration-500', barColor)}
            style={{ width: `${Math.max(12, Math.min(100, percent))}%` }}
          />
        </div>
      </Card>
    </Link>
  );
}

export default function AdminDashboardPage() {
  const {
    admin,
    dataLoading,
    saving,
    settings,
    banners,
    shortLinks,
    setSettings,
    saveSettings,
    refreshAdminData,
    syncDbAndCache,
  } = useAdminPanel();
  const [syncing, setSyncing] = useState(false);

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  }, []);

  const todayFormatted = useMemo(() => format(new Date(), 'EEEE, MMMM do, yyyy'), []);
  const adminName = useMemo(() => {
    if (!admin?.email) return 'Admin';
    const local = admin.email.split('@')[0] || 'Admin';
    return local.charAt(0).toUpperCase() + local.slice(1);
  }, [admin?.email]);

  const activeBanners = useMemo(() => banners.filter((b) => b.isActive), [banners]);
  const totalBannerClicks = useMemo(
    () => banners.reduce((acc, item) => acc + (item.clicks || 0), 0),
    [banners]
  );
  const totalShortLinkClicks = useMemo(
    () => shortLinks.reduce((acc, item) => acc + (item.clicks || 0), 0),
    [shortLinks]
  );

  const handleToggleAndSave = async (
    updater: (prev: typeof settings) => typeof settings
  ) => {
    const next = updater(settings);
    setSettings(next);
    await saveSettings(next);
  };

  const handleSyncDb = async () => {
    setSyncing(true);
    try {
      await syncDbAndCache();
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Greeting Header — FixBro Inspired */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Real-time Insights
          </div>
          <h1 className="text-2xl font-black tracking-tight sm:text-3xl font-headline">
            {greeting}, {adminName}
          </h1>
          <p className="text-sm text-muted-foreground">
            {todayFormatted} &middot; Manage ads, banners, download gate, SEO &amp; short links in one place.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="h-10 rounded-xl gap-2"
            onClick={handleSyncDb}
            disabled={syncing || dataLoading}
          >
            {syncing ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Database className="h-4 w-4 text-primary" />
            )}
            Sync DB
          </Button>
          <Button
            size="sm"
            className="h-10 rounded-xl gap-2 shadow-sm"
            onClick={() => saveSettings(settings)}
            disabled={saving}
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save All
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-10 w-10 rounded-full"
            onClick={refreshAdminData}
            disabled={dataLoading}
            title="Refresh dashboard data"
          >
            <RefreshCw className={cn('h-4 w-4', dataLoading && 'animate-spin')} />
          </Button>
          <Button asChild variant="secondary" size="icon" className="h-10 w-10 rounded-full" title="View live site">
            <Link href="/" target="_blank">
              <ExternalLink className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      {/* 5 Colored KPI Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard
          title="Ad Network"
          value={settings.ads.enabled ? settings.ads.provider.toUpperCase() : 'Paused'}
          subtitle={settings.ads.enabled ? `Pub: ${settings.ads.adsensePubId.slice(0, 14)}...` : 'Global ads disabled'}
          href="/admin/ads"
          icon={Megaphone}
          accentBg="bg-emerald-500/15"
          accentText="text-emerald-600 dark:text-emerald-400"
          barColor="bg-emerald-500"
          percent={settings.ads.enabled ? 100 : 22}
        />
        <StatCard
          title="Promo Banners"
          value={`${activeBanners.length} / ${banners.length}`}
          subtitle={`Mode: ${settings.banners.rotationMode} · ${settings.banners.placement}`}
          href="/admin/banners"
          icon={ImageIcon}
          accentBg="bg-sky-500/15"
          accentText="text-sky-600 dark:text-sky-400"
          barColor="bg-sky-500"
          percent={banners.length ? (activeBanners.length / banners.length) * 100 : 15}
        />
        <StatCard
          title="Banner Clicks"
          value={totalBannerClicks.toLocaleString()}
          subtitle="Tracked across active slots"
          href="/admin/banners"
          icon={MousePointerClick}
          accentBg="bg-violet-500/15"
          accentText="text-violet-600 dark:text-violet-400"
          barColor="bg-violet-500"
          percent={Math.min(100, Math.max(20, totalBannerClicks * 5))}
        />
        <StatCard
          title="Download Gate"
          value={settings.downloadAd.enabled ? `${settings.downloadAd.duration}s Gate` : 'Off'}
          subtitle={`Mode: ${settings.downloadAd.mode} · Skip at ${settings.downloadAd.skipAfter}s`}
          href="/admin/download-gate"
          icon={Download}
          accentBg="bg-amber-500/15"
          accentText="text-amber-600 dark:text-amber-400"
          barColor="bg-amber-500"
          percent={settings.downloadAd.enabled ? 90 : 20}
        />
        <StatCard
          title="Short Links"
          value={shortLinks.length}
          subtitle={`${totalShortLinkClicks.toLocaleString()} total redirects`}
          href="/admin/short-links"
          icon={Link2}
          accentBg="bg-indigo-500/15"
          accentText="text-indigo-600 dark:text-indigo-400"
          barColor="bg-indigo-500"
          percent={Math.min(100, Math.max(25, shortLinks.length * 15))}
        />
      </div>

      {/* Main Two-Column Overview Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left 2 Columns: Quick Feature Switches + Recent Short Links */}
        <div className="space-y-6 lg:col-span-2">
          <Card className="rounded-3xl border border-border/60 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle className="flex items-center gap-2 text-lg font-bold">
                    <Activity className="h-5 w-5 text-primary" />
                    Quick Feature Controls
                  </CardTitle>
                  <CardDescription>
                    Toggle live site monetization and promo features instantly (auto-saves to MySQL).
                  </CardDescription>
                </div>
                <Badge variant="outline" className="rounded-full text-[11px]">
                  Live Sync
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center justify-between rounded-2xl border bg-muted/30 p-4">
                <div className="space-y-0.5 pr-3">
                  <Label htmlFor="quick-ads" className="font-semibold">
                    Global Ads Engine
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Master switch for top, bottom &amp; inline ad units.
                  </p>
                </div>
                <Switch
                  id="quick-ads"
                  checked={settings.ads.enabled}
                  disabled={saving}
                  onCheckedChange={(checked) =>
                    handleToggleAndSave((prev) => ({
                      ...prev,
                      ads: { ...prev.ads, enabled: checked },
                    }))
                  }
                />
              </div>

              <div className="flex items-center justify-between rounded-2xl border bg-muted/30 p-4">
                <div className="space-y-0.5 pr-3">
                  <Label htmlFor="quick-demo" className="font-semibold">
                    Demo Ad Outlines
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Preview dashed slot boundaries on public pages.
                  </p>
                </div>
                <Switch
                  id="quick-demo"
                  checked={settings.ads.showDemo}
                  disabled={saving}
                  onCheckedChange={(checked) =>
                    handleToggleAndSave((prev) => ({
                      ...prev,
                      ads: { ...prev.ads, showDemo: checked },
                    }))
                  }
                />
              </div>

              <div className="flex items-center justify-between rounded-2xl border bg-muted/30 p-4">
                <div className="space-y-0.5 pr-3">
                  <Label htmlFor="quick-banners" className="font-semibold">
                    Promo Banners Bar
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Show uploaded banner images across {settings.banners.placement} pages.
                  </p>
                </div>
                <Switch
                  id="quick-banners"
                  checked={settings.banners.enabled}
                  disabled={saving}
                  onCheckedChange={(checked) =>
                    handleToggleAndSave((prev) => ({
                      ...prev,
                      banners: { ...prev.banners, enabled: checked },
                    }))
                  }
                />
              </div>

              <div className="flex items-center justify-between rounded-2xl border bg-muted/30 p-4">
                <div className="space-y-0.5 pr-3">
                  <Label htmlFor="quick-gate" className="font-semibold">
                    Download Gate Ad
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Countdown modal before file exports ({settings.downloadAd.duration}s).
                  </p>
                </div>
                <Switch
                  id="quick-gate"
                  checked={settings.downloadAd.enabled}
                  disabled={saving}
                  onCheckedChange={(checked) =>
                    handleToggleAndSave((prev) => ({
                      ...prev,
                      downloadAd: { ...prev.downloadAd, enabled: checked },
                    }))
                  }
                />
              </div>

              <div className="flex items-center justify-between rounded-2xl border bg-muted/30 p-4 sm:col-span-2">
                <div className="space-y-0.5 pr-3">
                  <Label htmlFor="quick-hosting" className="font-semibold">
                    Hosting Affiliate Promo Card
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Display &ldquo;{settings.affiliates.hostingTitle}&rdquo; promotional card on the homepage.
                  </p>
                </div>
                <Switch
                  id="quick-hosting"
                  checked={settings.affiliates.showHostingPromo}
                  disabled={saving}
                  onCheckedChange={(checked) =>
                    handleToggleAndSave((prev) => ({
                      ...prev,
                      affiliates: { ...prev.affiliates, showHostingPromo: checked },
                    }))
                  }
                />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border border-border/60 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle className="flex items-center gap-2 text-lg font-bold">
                  <Link2 className="h-5 w-5 text-indigo-500" />
                  Recent Short Links
                </CardTitle>
                <CardDescription>
                  Quick overview of tracked redirect slugs stored in MySQL.
                </CardDescription>
              </div>
              <Button asChild variant="outline" size="sm" className="rounded-xl">
                <Link href="/admin/short-links">Manage All</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {shortLinks.length === 0 ? (
                <div className="rounded-2xl border border-dashed p-6 text-center text-sm text-muted-foreground">
                  No short links created yet. Head to Short Links to add `/s/...` redirects.
                </div>
              ) : (
                shortLinks.slice(0, 5).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-2xl bg-muted/30 px-4 py-3 border border-border/40"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-sm font-bold text-primary truncate">
                        /s/{item.short_code}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">{item.original_url}</p>
                    </div>
                    <Badge variant="secondary" className="shrink-0 rounded-full font-semibold">
                      {item.clicks ?? 0} clicks
                    </Badge>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Active Banners + Platform Status */}
        <div className="space-y-6">
          <Card className="rounded-3xl border border-border/60 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle className="flex items-center gap-2 text-lg font-bold">
                  <ImageIcon className="h-5 w-5 text-sky-500" />
                  Banner Queue
                </CardTitle>
                <CardDescription>
                  {activeBanners.length} active · {settings.banners.rotationMode} mode
                </CardDescription>
              </div>
              <Button asChild variant="outline" size="sm" className="rounded-xl">
                <Link href="/admin/banners">Edit</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {banners.length === 0 ? (
                <div className="rounded-2xl border border-dashed p-6 text-center text-sm text-muted-foreground">
                  No promotional banners uploaded yet.
                </div>
              ) : (
                banners.slice(0, 4).map((banner) => (
                  <div
                    key={banner.id}
                    className="flex items-center gap-3 rounded-2xl border bg-muted/30 p-3"
                  >
                    <div className="h-12 w-20 shrink-0 overflow-hidden rounded-xl border bg-background">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={banner.imageUrl}
                        alt={banner.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold truncate">{banner.title}</p>
                      <div className="mt-1 flex items-center gap-1.5">
                        <Badge
                          variant={banner.isActive ? 'default' : 'secondary'}
                          className="h-5 rounded-full px-2 text-[10px]"
                        >
                          {banner.isActive ? 'Active' : 'Paused'}
                        </Badge>
                        <span className="text-[11px] text-muted-foreground">
                          {banner.clicks} clicks
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          <Card className="rounded-3xl border border-border/60 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg font-bold">
                <Target className="h-5 w-5 text-emerald-500" />
                SEO &amp; System Health
              </CardTitle>
              <CardDescription>Live configuration stored in database</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center justify-between rounded-2xl bg-muted/30 px-4 py-2.5">
                <span className="text-muted-foreground">Google Analytics (GA4)</span>
                <Badge variant={settings.analytics.gaId ? 'default' : 'secondary'}>
                  {settings.analytics.gaId || 'Not Set'}
                </Badge>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-muted/30 px-4 py-2.5">
                <span className="text-muted-foreground">Microsoft Clarity</span>
                <Badge variant={settings.analytics.clarityId ? 'default' : 'secondary'}>
                  {settings.analytics.clarityId || 'Not Set'}
                </Badge>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-muted/30 px-4 py-2.5">
                <span className="text-muted-foreground">Search Console</span>
                <Badge variant={settings.analytics.gscVerificationId ? 'default' : 'secondary'}>
                  {settings.analytics.gscVerificationId ? 'Verified Token' : 'Not Set'}
                </Badge>
              </div>
              <div className="pt-2 flex gap-2">
                <Button asChild variant="outline" size="sm" className="flex-1 rounded-xl">
                  <Link href="/admin/seo">Edit SEO</Link>
                </Button>
                <Button asChild variant="outline" size="sm" className="flex-1 rounded-xl">
                  <Link href="/admin/database">
                    <ShieldCheck className="mr-1.5 h-3.5 w-3.5 text-emerald-500" />
                    DB Tools
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
