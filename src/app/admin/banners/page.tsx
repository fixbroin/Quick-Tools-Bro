'use client';

import React from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { useAdminPanel } from '@/context/AdminPanelContext';
import { AdminBannersTab } from '@/components/admin/AdminBannersTab';

export default function AdminBannersPage() {
  const {
    settings,
    banners,
    setSettings,
    setBanners,
    saveSettings,
    uploadMediaFile,
    notify,
  } = useAdminPanel();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-black tracking-tight flex items-center gap-2.5 font-headline">
          <ImageIcon className="h-6 w-6 text-primary" />
          Promo Banners &amp; Display Modes
        </h1>
        <p className="text-sm text-muted-foreground">
          Upload banner creatives, configure rotation/placement/height modes, and track banner click counts.
        </p>
      </div>

      <AdminBannersTab
        settings={settings}
        banners={banners}
        onSettingsChange={setSettings}
        onBannersUpdated={setBanners}
        onSaveSettings={saveSettings}
        uploadMediaFile={uploadMediaFile}
        notify={notify}
      />
    </div>
  );
}
