'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_SITE_SETTINGS,
  PromoBannerItem,
  PublicSitePayload,
  SiteSettings,
} from '@/lib/site-settings-types';

interface SiteSettingsContextValue {
  settings: SiteSettings;
  banners: PromoBannerItem[];
  refreshSettings: () => Promise<void>;
}

const defaultPayload: PublicSitePayload = {
  settings: DEFAULT_SITE_SETTINGS,
  banners: [],
};

const SiteSettingsContext = createContext<SiteSettingsContextValue>({
  ...defaultPayload,
  refreshSettings: async () => {},
});

export function SiteSettingsProvider({
  initialPayload,
  children,
}: {
  initialPayload?: PublicSitePayload;
  children: React.ReactNode;
}) {
  const [payload, setPayload] = useState<PublicSitePayload>(initialPayload || defaultPayload);

  const refreshSettings = useCallback(async () => {
    try {
      const res = await fetch('/api/site-config', { cache: 'no-store' });
      if (!res.ok) return;
      const data = (await res.json()) as PublicSitePayload;
      if (data?.settings) {
        setPayload({
          settings: data.settings,
          banners: Array.isArray(data.banners) ? data.banners : [],
        });
      }
    } catch {
      // Preserve initial/cached settings on transient network errors
    }
  }, []);

  useEffect(() => {
    refreshSettings();
  }, [refreshSettings]);

  return (
    <SiteSettingsContext.Provider
      value={{
        settings: payload.settings,
        banners: payload.banners,
        refreshSettings,
      }}
    >
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  return useContext(SiteSettingsContext);
}
