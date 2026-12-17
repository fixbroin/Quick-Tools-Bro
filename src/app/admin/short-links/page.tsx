'use client';

import React from 'react';
import { Link2 } from 'lucide-react';
import { useAdminPanel } from '@/context/AdminPanelContext';
import { AdminShortLinksTab } from '@/components/admin/AdminShortLinksTab';

export default function AdminShortLinksPage() {
  const { notify } = useAdminPanel();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-black tracking-tight flex items-center gap-2.5 font-headline">
          <Link2 className="h-6 w-6 text-primary" />
          URL Shortener &amp; Tracking
        </h1>
        <p className="text-sm text-muted-foreground">
          Inspect, create, or delete `/s/[code]` short links stored in MySQL.
        </p>
      </div>

      <AdminShortLinksTab notify={notify} />
    </div>
  );
}
