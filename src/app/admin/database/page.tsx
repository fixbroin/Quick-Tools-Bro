'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Database,
  RefreshCw,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  Archive,
  FileCode2,
  FileJson,
  Image as ImageIcon,
  Film,
  Download,
  Upload,
  HardDrive,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAdminPanel } from '@/context/AdminPanelContext';

interface StoredMediaItem {
  id: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
  createdAt: string | null;
  url: string;
}

interface DbSummary {
  ok: boolean;
  database: string;
  counts: {
    adminUsers: number;
    promoBanners: number;
    shortLinks: number;
    uploadedMedia: number;
    settingsRows: number;
    totalMediaBytes: number;
  };
  media: StoredMediaItem[];
}

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function AdminDatabasePage() {
  const { refreshAdminData, notify } = useAdminPanel();
  const [loadingStatus, setLoadingStatus] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [exportingFormat, setExportingFormat] = useState<string | null>(null);
  const [restoring, setRestoring] = useState(false);
  const [summary, setSummary] = useState<DbSummary | null>(null);

  const loadStatus = useCallback(async () => {
    setLoadingStatus(true);
    try {
      const res = await fetch('/api/admin/db-sync', { cache: 'no-store' });
      const data = await res.json();
      if (res.ok) {
        setSummary(data as DbSummary);
      }
    } catch {
      // handled on manual sync
    } finally {
      setLoadingStatus(false);
    }
  }, []);

  useEffect(() => {
    loadStatus();
  }, [loadStatus]);

  const runDatabaseSync = async () => {
    setSyncing(true);
    try {
      const res = await fetch('/api/admin/db-sync', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Database sync failed');
      }
      setSummary(data as DbSummary);
      await refreshAdminData();
      notify(
        'Database Verified & Synced',
        `Connected to ${data.database}. Missing tables and default rows were ensured.`
      );
    } catch (err) {
      notify(
        'Database Sync Error',
        err instanceof Error ? err.message : 'Unable to sync database',
        'destructive'
      );
    } finally {
      setSyncing(false);
    }
  };

  const handleDownloadExport = async (
    format: 'zip' | 'media-zip' | 'sql' | 'json',
    includeMedia = true
  ) => {
    setExportingFormat(format);
    try {
      const url = `/api/admin/db-export?format=${format}&includeMedia=${includeMedia ? '1' : '0'}`;
      const res = await fetch(url);
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Export failed');
      }
      const blob = await res.blob();
      const disposition = res.headers.get('content-disposition') || '';
      const nameMatch = disposition.match(/filename="([^"]+)"/);
      const fallbackExt = format === 'sql' ? 'sql' : format === 'json' ? 'json' : 'zip';
      const filename = nameMatch ? nameMatch[1] : `usebro-backup.${fallbackExt}`;

      const objectUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = objectUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(objectUrl);

      notify('Backup Downloaded', `Saved ${filename} to your device.`);
    } catch (err) {
      notify(
        'Export Error',
        err instanceof Error ? err.message : 'Could not export backup',
        'destructive'
      );
    } finally {
      setExportingFormat(null);
    }
  };

  const handleRestoreUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setRestoring(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/admin/db-restore', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Restore failed');
      }

      await Promise.all([loadStatus(), refreshAdminData()]);
      notify(
        'Backup Restored',
        `Restored ${data.restored.settings} settings, ${data.restored.banners} banners, ${data.restored.shortLinks} short links, and ${data.restored.mediaFiles} media files.`
      );
    } catch (err) {
      notify(
        'Restore Failed',
        err instanceof Error ? err.message : 'Invalid backup file',
        'destructive'
      );
    } finally {
      setRestoring(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2.5 font-headline">
            <Database className="h-6 w-6 text-primary" />
            Database Backup, Export &amp; Media Vault
          </h1>
          <p className="text-sm text-muted-foreground">
            Export full database &amp; media backups, restore snapshots, inspect stored images/videos, and verify MySQL schema.
          </p>
        </div>
        <Button
          onClick={runDatabaseSync}
          disabled={syncing}
          className="h-10 rounded-xl gap-2 shadow-sm"
        >
          {syncing ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
          Verify &amp; Sync Database
        </Button>
      </div>

      {/* Live Row Counts */}
      <Card className="rounded-3xl border border-border/60 shadow-lg">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <CardTitle className="text-base">Live Database Row Counts</CardTitle>
              <CardDescription>
                Real-time table inspection across MySQL / MariaDB
              </CardDescription>
            </div>
            <Badge variant="outline" className="font-mono">
              {summary?.database || 'usebro_local'}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <div className="rounded-2xl border bg-muted/30 p-4 text-center">
            <p className="text-xs text-muted-foreground">Admin Users</p>
            <p className="mt-1 text-2xl font-black">
              {loadingStatus && !summary ? '—' : summary?.counts.adminUsers ?? 0}
            </p>
          </div>
          <div className="rounded-2xl border bg-muted/30 p-4 text-center">
            <p className="text-xs text-muted-foreground">Settings Keys</p>
            <p className="mt-1 text-2xl font-black">
              {loadingStatus && !summary ? '—' : summary?.counts.settingsRows ?? 0}
            </p>
          </div>
          <div className="rounded-2xl border bg-muted/30 p-4 text-center">
            <p className="text-xs text-muted-foreground">Promo Banners</p>
            <p className="mt-1 text-2xl font-black">
              {loadingStatus && !summary ? '—' : summary?.counts.promoBanners ?? 0}
            </p>
          </div>
          <div className="rounded-2xl border bg-muted/30 p-4 text-center">
            <p className="text-xs text-muted-foreground">Short Links</p>
            <p className="mt-1 text-2xl font-black">
              {loadingStatus && !summary ? '—' : summary?.counts.shortLinks ?? 0}
            </p>
          </div>
          <div className="rounded-2xl border bg-muted/30 p-4 text-center">
            <p className="text-xs text-muted-foreground">Stored Media</p>
            <p className="mt-1 text-2xl font-black">
              {loadingStatus && !summary ? '—' : summary?.counts.uploadedMedia ?? 0}
            </p>
          </div>
          <div className="rounded-2xl border bg-muted/30 p-4 text-center">
            <p className="text-xs text-muted-foreground">Media Size</p>
            <p className="mt-1 text-xl font-black">
              {loadingStatus && !summary
                ? '—'
                : formatBytes(summary?.counts.totalMediaBytes ?? 0)}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Export & Backup + Restore Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="rounded-3xl border border-border/60 shadow-lg lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Archive className="h-5 w-5 text-primary" />
              Export &amp; Backup Database + Media
            </CardTitle>
            <CardDescription>
              Download portable backups for migration between local XAMPP, Hostinger MySQL, or disaster recovery.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border bg-muted/30 p-4 space-y-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <Archive className="h-4 w-4 text-primary" />
                  Complete Site + Media Backup (.ZIP)
                </div>
                <p className="text-xs text-muted-foreground">
                  Includes <code className="font-mono">database.sql</code>,{' '}
                  <code className="font-mono">database.json</code>, and all uploaded banner/gate
                  images &amp; videos inside <code className="font-mono">media/</code>.
                </p>
              </div>
              <Button
                className="w-full rounded-xl gap-2"
                onClick={() => handleDownloadExport('zip')}
                disabled={exportingFormat !== null}
              >
                {exportingFormat === 'zip' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Download className="h-4 w-4" />
                )}
                Download Full Backup (.ZIP)
              </Button>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border bg-muted/30 p-4 space-y-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <ImageIcon className="h-4 w-4 text-sky-500" />
                  Uploaded Images &amp; Videos Only (.ZIP)
                </div>
                <p className="text-xs text-muted-foreground">
                  Extracts every image and video stored in <code className="font-mono">admin_media</code>{' '}
                  into original viewable files inside a clean ZIP folder.
                </p>
              </div>
              <Button
                variant="outline"
                className="w-full rounded-xl gap-2"
                onClick={() => handleDownloadExport('media-zip')}
                disabled={exportingFormat !== null}
              >
                {exportingFormat === 'media-zip' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Download className="h-4 w-4" />
                )}
                Export Media Files (.ZIP)
              </Button>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border bg-muted/30 p-4 space-y-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <FileCode2 className="h-4 w-4 text-emerald-500" />
                  Complete MySQL / phpMyAdmin Dump (.SQL)
                </div>
                <p className="text-xs text-muted-foreground">
                  Full <code className="font-mono">.sql</code> file including table schemas, settings,
                  banners, short links, and binary media chunks ready for phpMyAdmin import.
                </p>
              </div>
              <Button
                variant="outline"
                className="w-full rounded-xl gap-2"
                onClick={() => handleDownloadExport('sql')}
                disabled={exportingFormat !== null}
              >
                {exportingFormat === 'sql' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Download className="h-4 w-4" />
                )}
                Export Complete .SQL
              </Button>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border bg-muted/30 p-4 space-y-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <FileJson className="h-4 w-4 text-amber-500" />
                  Lightweight Config Snapshot (.JSON)
                </div>
                <p className="text-xs text-muted-foreground">
                  Small JSON export containing Ads, Banners metadata, Download Gate config, SEO
                  tags, and Short Links without binary video/image payloads.
                </p>
              </div>
              <Button
                variant="outline"
                className="w-full rounded-xl gap-2"
                onClick={() => handleDownloadExport('json', false)}
                disabled={exportingFormat !== null}
              >
                {exportingFormat === 'json' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Download className="h-4 w-4" />
                )}
                Export Config .JSON
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Restore Card */}
        <Card className="rounded-3xl border border-border/60 shadow-lg flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5 text-primary" />
              Restore Backup
            </CardTitle>
            <CardDescription>
              Import a UseBro <code className="font-mono">.zip</code> full backup or{' '}
              <code className="font-mono">.json</code> snapshot back into MySQL.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl border border-dashed border-primary/30 bg-primary/5 p-5 text-center space-y-3">
              <HardDrive className="h-8 w-8 mx-auto text-primary" />
              <div className="space-y-1">
                <p className="text-sm font-semibold">Restore Settings, Banners &amp; Media</p>
                <p className="text-xs text-muted-foreground">
                  Restores inside a safe transaction and keeps your current admin login intact.
                </p>
              </div>
              <label className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/90 transition-colors">
                {restoring ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4" />
                )}
                <span>{restoring ? 'Restoring Backup...' : 'Select .ZIP or .JSON Backup'}</span>
                <input
                  type="file"
                  accept=".zip,.json,application/zip,application/json"
                  className="sr-only"
                  disabled={restoring}
                  onChange={handleRestoreUpload}
                />
              </label>
            </div>
            <p className="text-[11px] text-muted-foreground">
              Need to restore a raw <code className="font-mono">.sql</code> file? Import it directly
              inside phpMyAdmin (XAMPP or Hostinger hPanel).
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Stored Media Vault */}
      <Card className="rounded-3xl border border-border/60 shadow-lg">
        <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <ImageIcon className="h-5 w-5 text-primary" />
              Stored Media Vault ({summary?.media.length ?? 0} files)
            </CardTitle>
            <CardDescription>
              Images and videos stored in <code className="font-mono">admin_media</code> &amp;{' '}
              <code className="font-mono">admin_media_chunks</code>. Click Download on any file or
              export all at once.
            </CardDescription>
          </div>
          {(summary?.media.length ?? 0) > 0 && (
            <Button
              variant="outline"
              size="sm"
              className="rounded-xl gap-2"
              onClick={() => handleDownloadExport('media-zip')}
              disabled={exportingFormat !== null}
            >
              <Download className="h-4 w-4" />
              Download All (.ZIP)
            </Button>
          )}
        </CardHeader>
        <CardContent>
          {!summary || summary.media.length === 0 ? (
            <div className="rounded-2xl border border-dashed p-8 text-center text-sm text-muted-foreground">
              No uploaded images or videos in the database yet. Upload creatives in{' '}
              <strong>Banners &amp; Modes</strong> or <strong>Download Gate</strong>.
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {summary.media.map((item) => {
                const isVideo = item.mimeType.startsWith('video/');
                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-2xl border bg-muted/30 p-3"
                  >
                    <div className="flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-background">
                      {isVideo ? (
                        <Film className="h-6 w-6 text-primary" />
                      ) : (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={item.url}
                          alt={item.filename}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-sm font-semibold truncate" title={item.filename}>
                        {item.filename}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
                        <Badge variant="secondary" className="h-5 px-1.5 text-[10px]">
                          {isVideo ? 'VIDEO' : 'IMAGE'}
                        </Badge>
                        <span>{formatBytes(item.sizeBytes)}</span>
                      </div>
                    </div>
                    <Button asChild variant="ghost" size="icon" className="shrink-0 rounded-xl" title="Download media file">
                      <a href={item.url} download={item.filename}>
                        <Download className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Auto-Bootstrap Info */}
      <Card className="rounded-3xl border border-border/60 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldCheck className="h-5 w-5 text-emerald-500" />
            Idempotent Schema &amp; Seed Guarantee
          </CardTitle>
          <CardDescription>
            Startup (<code className="font-mono">npm run dev</code> /{' '}
            <code className="font-mono">npm run build</code>) and sync verify all tables without overwriting existing edits.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <div className="flex items-start gap-2.5 rounded-2xl bg-muted/30 p-3.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
            <p>
              Creates the configured MySQL database and tables (<code className="font-mono">admin_users</code>,{' '}
              <code className="font-mono">site_settings</code>, <code className="font-mono">promo_banners</code>,{' '}
              <code className="font-mono">admin_media</code>, <code className="font-mono">admin_media_chunks</code>,{' '}
              <code className="font-mono">short_links</code>) if missing.
            </p>
          </div>
          <div className="flex items-start gap-2.5 rounded-2xl bg-muted/30 p-3.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
            <p>
              Skips existing tables/rows and inserts only missing default keys so custom admin changes remain intact.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
