'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { useSiteSettings } from '@/context/SiteSettingsContext';
import {
  DEFAULT_SITE_SETTINGS,
  PromoBannerItem,
  SiteSettings,
} from '@/lib/site-settings-types';
import type { ShortLinkRow } from '@/components/admin/AdminShortLinksTab';

export interface AdminUser {
  id: number;
  email: string;
}

interface AdminPanelContextValue {
  admin: AdminUser | null;
  authLoading: boolean;
  dataLoading: boolean;
  saving: boolean;
  settings: SiteSettings;
  banners: PromoBannerItem[];
  shortLinks: ShortLinkRow[];
  setSettings: React.Dispatch<React.SetStateAction<SiteSettings>>;
  setBanners: React.Dispatch<React.SetStateAction<PromoBannerItem[]>>;
  setAdminEmail: (email: string) => void;
  refreshAdminData: () => Promise<void>;
  saveSettings: (override?: SiteSettings) => Promise<void>;
  uploadMediaFile: (file: File) => Promise<string>;
  syncDbAndCache: () => Promise<void>;
  logout: () => Promise<void>;
  notify: (title: string, description?: string, variant?: 'default' | 'destructive') => void;
}

const AdminPanelContext = createContext<AdminPanelContextValue | null>(null);

export function AdminPanelProvider({ children }: { children: React.ReactNode }) {
  const { toast } = useToast();
  const { refreshSettings } = useSiteSettings();
  const router = useRouter();
  const pathname = usePathname() || '';

  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [dataLoading, setDataLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [banners, setBanners] = useState<PromoBannerItem[]>([]);
  const [shortLinks, setShortLinks] = useState<ShortLinkRow[]>([]);

  const notify = useCallback(
    (title: string, description?: string, variant: 'default' | 'destructive' = 'default') => {
      toast({ title, description, variant });
    },
    [toast]
  );

  const refreshAdminData = useCallback(async () => {
    setDataLoading(true);
    try {
      const meRes = await fetch('/api/admin/me', { cache: 'no-store' });
      if (!meRes.ok) {
        setAdmin(null);
        return;
      }
      const meData = await meRes.json();
      setAdmin(meData.admin);

      const [settingsRes, linksRes] = await Promise.all([
        fetch('/api/admin/settings', { cache: 'no-store' }),
        fetch('/api/admin/short-links', { cache: 'no-store' }),
      ]);

      if (settingsRes.ok) {
        const sData = await settingsRes.json();
        if (sData.settings) setSettings(sData.settings);
        if (Array.isArray(sData.banners)) setBanners(sData.banners);
      }

      if (linksRes.ok) {
        const lData = await linksRes.json();
        if (Array.isArray(lData.links)) setShortLinks(lData.links);
      }
    } catch {
      setAdmin(null);
    } finally {
      setAuthLoading(false);
      setDataLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAdminData();
  }, [refreshAdminData]);

  useEffect(() => {
    if (!authLoading && !admin && pathname !== '/admin/login') {
      router.replace('/admin/login');
    }
  }, [authLoading, admin, pathname, router]);

  const saveSettings = useCallback(
    async (override?: SiteSettings) => {
      const payload = override || settings;
      setSaving(true);
      try {
        const res = await fetch('/api/admin/settings', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || 'Failed to save settings');
        setSettings(data.settings);
        await refreshSettings();
        notify('Settings Saved', 'Changes are live across UseBro immediately.');
      } catch (err) {
        notify('Save Failed', err instanceof Error ? err.message : 'Database error', 'destructive');
      } finally {
        setSaving(false);
      }
    },
    [settings, refreshSettings, notify]
  );

  const uploadMediaFile = useCallback(async (file: File): Promise<string> => {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error || 'Upload failed');
    return String(data.url);
  }, []);

  const syncDbAndCache = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/db-sync', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Sync failed');
      await refreshAdminData();
      await refreshSettings();
      notify('Cache & DB Synced', `Verified ${data.database} tables & refreshed live cache.`);
    } catch (err) {
      notify('Sync Failed', err instanceof Error ? err.message : 'Could not sync database', 'destructive');
    }
  }, [refreshAdminData, refreshSettings, notify]);

  const logout = useCallback(async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    setAdmin(null);
    router.replace('/admin/login');
    notify('Signed Out', 'You have been logged out of Admin Panel.');
  }, [router, notify]);

  const setAdminEmail = useCallback((email: string) => {
    setAdmin((prev) => (prev ? { ...prev, email } : prev));
  }, []);

  return (
    <AdminPanelContext.Provider
      value={{
        admin,
        authLoading,
        dataLoading,
        saving,
        settings,
        banners,
        shortLinks,
        setSettings,
        setBanners,
        setAdminEmail,
        refreshAdminData,
        saveSettings,
        uploadMediaFile,
        syncDbAndCache,
        logout,
        notify,
      }}
    >
      {children}
    </AdminPanelContext.Provider>
  );
}

export function useAdminPanel() {
  const ctx = useContext(AdminPanelContext);
  if (!ctx) throw new Error('useAdminPanel must be used inside AdminPanelProvider');
  return ctx;
}
