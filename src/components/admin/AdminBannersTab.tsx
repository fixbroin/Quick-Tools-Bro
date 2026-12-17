'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Upload, Plus, Trash2, Save, RotateCcw, Loader2, ExternalLink, ImageIcon } from 'lucide-react';
import type { PromoBannerItem, SiteSettings } from '@/lib/site-settings-types';

interface AdminBannersTabProps {
  settings: SiteSettings;
  banners: PromoBannerItem[];
  onSettingsChange: (next: SiteSettings) => void;
  onBannersUpdated: (next: PromoBannerItem[]) => void;
  onSaveSettings: () => Promise<void>;
  uploadMediaFile: (file: File) => Promise<string>;
  notify: (title: string, description?: string, variant?: 'default' | 'destructive') => void;
}

export function AdminBannersTab({
  settings,
  banners,
  onSettingsChange,
  onBannersUpdated,
  onSaveSettings,
  uploadMediaFile,
  notify,
}: AdminBannersTabProps) {
  const [newTitle, setNewTitle] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newLinkUrl, setNewLinkUrl] = useState('https://fixbro.in');
  const [newScope, setNewScope] = useState<'both' | 'home' | 'tools'>('both');
  const [newOrder, setNewOrder] = useState(banners.length + 1);
  const [uploadingNew, setUploadingNew] = useState(false);
  const [creating, setCreating] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [edits, setEdits] = useState<Record<number, PromoBannerItem>>({});

  const bannerCfg = settings.banners;

  const updateBannerSettings = <K extends keyof SiteSettings['banners']>(
    key: K,
    val: SiteSettings['banners'][K]
  ) => {
    onSettingsChange({
      ...settings,
      banners: { ...settings.banners, [key]: val },
    });
  };

  const getDraft = (b: PromoBannerItem): PromoBannerItem => edits[b.id] || b;

  const patchDraft = (b: PromoBannerItem, patch: Partial<PromoBannerItem>) => {
    setEdits((prev) => ({
      ...prev,
      [b.id]: { ...getDraft(b), ...patch },
    }));
  };

  const handleUploadNewImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingNew(true);
    try {
      const url = await uploadMediaFile(file);
      setNewImageUrl(url);
      if (!newTitle) setNewTitle(file.name.replace(/\.[^.]+$/, ''));
      notify('Banner image uploaded', 'Ready to add banner.');
    } catch (err) {
      notify('Upload failed', err instanceof Error ? err.message : 'Error', 'destructive');
    } finally {
      setUploadingNew(false);
    }
  };

  const handleReplaceImage = async (b: PromoBannerItem, file: File) => {
    setBusyId(b.id);
    try {
      const url = await uploadMediaFile(file);
      patchDraft(b, { imageUrl: url });
      notify('Image replaced', 'Click Save Row to store this banner update.');
    } catch (err) {
      notify('Upload failed', err instanceof Error ? err.message : 'Error', 'destructive');
    } finally {
      setBusyId(null);
    }
  };

  const handleCreateBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImageUrl.trim()) {
      notify('Missing image', 'Upload a banner image or paste a URL.', 'destructive');
      return;
    }
    setCreating(true);
    try {
      const res = await fetch('/api/admin/banners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTitle || 'Promotional Banner',
          imageUrl: newImageUrl.trim(),
          linkUrl: newLinkUrl.trim() || 'https://usebro.in',
          targetScope: newScope,
          sortOrder: Number(newOrder) || 0,
          isActive: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Failed to add banner');
      onBannersUpdated(data.banners);
      setNewTitle('');
      setNewImageUrl('');
      setNewOrder((data.banners?.length || 0) + 1);
      notify('Banner added', 'New promotional banner is now live.');
    } catch (err) {
      notify('Error', err instanceof Error ? err.message : 'Failed to create banner', 'destructive');
    } finally {
      setCreating(false);
    }
  };

  const handleSaveRow = async (b: PromoBannerItem, resetClicks = false) => {
    const draft = getDraft(b);
    setBusyId(b.id);
    try {
      const res = await fetch('/api/admin/banners', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...draft, resetClicks }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Update failed');
      onBannersUpdated(data.banners);
      setEdits((prev) => {
        const copy = { ...prev };
        delete copy[b.id];
        return copy;
      });
      notify(resetClicks ? 'Clicks reset' : 'Banner saved');
    } catch (err) {
      notify('Error', err instanceof Error ? err.message : 'Failed to update banner', 'destructive');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteRow = async (id: number) => {
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/banners?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Delete failed');
      onBannersUpdated(data.banners);
      notify('Banner deleted');
    } catch (err) {
      notify('Error', err instanceof Error ? err.message : 'Delete failed', 'destructive');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Banner Display Modes */}
      <Card>
        <CardHeader>
          <CardTitle>Banner Visibility &amp; Display Modes</CardTitle>
          <CardDescription>
            Replaces <code className="text-xs">NEXT_PUBLIC_SHOW_BANNERS</code> and controls how promotional banners appear across the site.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center justify-between rounded-xl border p-4">
              <div>
                <Label className="font-bold">Show Promotional Banners</Label>
                <p className="text-xs text-muted-foreground">Master switch on homepage &amp; tools</p>
              </div>
              <Switch
                checked={bannerCfg.enabled}
                onCheckedChange={(checked) => updateBannerSettings('enabled', checked)}
              />
            </div>

            <div className="flex items-center justify-between rounded-xl border p-4">
              <div>
                <Label className="font-bold">Show &ldquo;Ad&rdquo; Label Badge</Label>
                <p className="text-xs text-muted-foreground">Displays small corner attribution tag</p>
              </div>
              <Switch
                checked={bannerCfg.showAdBadge}
                onCheckedChange={(checked) => updateBannerSettings('showAdBadge', checked)}
              />
            </div>

            <div className="flex items-center justify-between rounded-xl border p-4">
              <div>
                <Label className="font-bold">Open Links in New Tab</Label>
                <p className="text-xs text-muted-foreground">Keep tool users on usebro.in</p>
              </div>
              <Switch
                checked={bannerCfg.openInNewTab}
                onCheckedChange={(checked) => updateBannerSettings('openInNewTab', checked)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Placement Mode</Label>
              <Select
                value={bannerCfg.placement}
                onValueChange={(v) =>
                  updateBannerSettings('placement', v as SiteSettings['banners']['placement'])
                }
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="both">Homepage &amp; Tool Pages</SelectItem>
                  <SelectItem value="home">Homepage Categories Only</SelectItem>
                  <SelectItem value="tools">Tool Pages Only</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Rotation Mode</Label>
              <Select
                value={bannerCfg.rotationMode}
                onValueChange={(v) =>
                  updateBannerSettings('rotationMode', v as SiteSettings['banners']['rotationMode'])
                }
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="sequential">Sequential Order</SelectItem>
                  <SelectItem value="random">Random Each Load</SelectItem>
                  <SelectItem value="fixed">Fixed Featured Banner</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Banner Height Preset</Label>
              <Select
                value={bannerCfg.heightPreset}
                onValueChange={(v) =>
                  updateBannerSettings('heightPreset', v as SiteSettings['banners']['heightPreset'])
                }
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="compact">Compact</SelectItem>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="large">Large Hero</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {bannerCfg.rotationMode === 'fixed' && (
              <div className="space-y-2">
                <Label>Featured Banner</Label>
                <Select
                  value={String(bannerCfg.fixedBannerId || '')}
                  onValueChange={(v) => updateBannerSettings('fixedBannerId', Number(v) || null)}
                >
                  <SelectTrigger><SelectValue placeholder="Choose banner" /></SelectTrigger>
                  <SelectContent>
                    {banners.map((b) => (
                      <SelectItem key={b.id} value={String(b.id)}>
                        #{b.id} — {b.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          <Button onClick={onSaveSettings} className="font-bold">
            <Save className="mr-2 h-4 w-4" /> Save Banner Mode Settings
          </Button>
        </CardContent>
      </Card>

      {/* Upload & Add New Banner */}
      <Card>
        <CardHeader>
          <CardTitle>Upload &amp; Add New Banner</CardTitle>
          <CardDescription>
            Upload PNG/JPG/WebP/GIF images directly (stored in MySQL so they survive deploys) or link an existing path like <code className="text-xs">/banners/7.png</code>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreateBanner} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Banner Title / Alt Text</Label>
                <Input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. FixBro App Promotion"
                />
              </div>
              <div className="space-y-2">
                <Label>Destination URL (Click Link)</Label>
                <Input
                  value={newLinkUrl}
                  onChange={(e) => setNewLinkUrl(e.target.value)}
                  placeholder="https://..."
                />
              </div>
              <div className="space-y-2">
                <Label>Image URL or Uploaded File</Label>
                <div className="flex gap-2">
                  <Input
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="/api/media/... or /banners/7.png"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border bg-secondary px-3 text-xs font-bold hover:bg-secondary/80 shrink-0">
                    {uploadingNew ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleUploadNewImage}
                      disabled={uploadingNew}
                    />
                  </label>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Show On</Label>
                  <Select value={newScope} onValueChange={(v) => setNewScope(v as 'both' | 'home' | 'tools')}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="both">Both</SelectItem>
                      <SelectItem value="home">Homepage</SelectItem>
                      <SelectItem value="tools">Tool Pages</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Sort Order</Label>
                  <Input
                    type="number"
                    value={newOrder}
                    onChange={(e) => setNewOrder(Number(e.target.value))}
                  />
                </div>
              </div>
            </div>

            {newImageUrl && (
              <div className="rounded-xl border p-2 bg-muted/30 max-w-md">
                <img src={newImageUrl} alt="Preview" className="h-28 w-full object-cover rounded-lg" />
              </div>
            )}

            <Button type="submit" disabled={creating} className="font-bold">
              {creating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
              Add Promotional Banner
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Existing Banners List */}
      <Card>
        <CardHeader>
          <CardTitle>Active &amp; Saved Banners ({banners.length})</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {banners.map((banner) => {
            const draft = getDraft(banner);
            const isBusy = busyId === banner.id;
            return (
              <div key={banner.id} className="rounded-xl border p-4 space-y-4 bg-card/50">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                  <div className="lg:col-span-3 space-y-2">
                    <div className="relative h-28 w-full overflow-hidden rounded-lg border bg-muted">
                      {draft.imageUrl ? (
                        <img
                          src={draft.imageUrl}
                          alt={draft.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-muted-foreground">
                          <ImageIcon className="h-6 w-6" />
                        </div>
                      )}
                    </div>
                    <label className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-md border bg-secondary py-1.5 text-xs font-semibold hover:bg-secondary/80">
                      <Upload className="h-3.5 w-3.5" />
                      Replace Image
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handleReplaceImage(banner, f);
                        }}
                      />
                    </label>
                  </div>

                  <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label className="text-xs">Title</Label>
                      <Input
                        value={draft.title}
                        onChange={(e) => patchDraft(banner, { title: e.target.value })}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">Image URL</Label>
                      <Input
                        value={draft.imageUrl}
                        onChange={(e) => patchDraft(banner, { imageUrl: e.target.value })}
                      />
                    </div>
                    <div className="space-y-1 md:col-span-2">
                      <Label className="text-xs">Destination URL</Label>
                      <div className="flex gap-2">
                        <Input
                          value={draft.linkUrl}
                          onChange={(e) => patchDraft(banner, { linkUrl: e.target.value })}
                        />
                        <a
                          href={draft.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-3 rounded-md border hover:bg-muted"
                          title="Open destination link"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 md:col-span-2 items-end">
                      <div className="space-y-1">
                        <Label className="text-xs">Show On</Label>
                        <Select
                          value={draft.targetScope}
                          onValueChange={(v) =>
                            patchDraft(banner, { targetScope: v as 'both' | 'home' | 'tools' })
                          }
                        >
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="both">Both</SelectItem>
                            <SelectItem value="home">Homepage</SelectItem>
                            <SelectItem value="tools">Tool Pages</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">Order</Label>
                        <Input
                          type="number"
                          value={draft.sortOrder}
                          onChange={(e) => patchDraft(banner, { sortOrder: Number(e.target.value) })}
                        />
                      </div>

                      <div className="flex items-center justify-between rounded-lg border px-3 py-2">
                        <span className="text-xs font-semibold">Active</span>
                        <Switch
                          checked={draft.isActive}
                          onCheckedChange={(checked) => patchDraft(banner, { isActive: checked })}
                        />
                      </div>
                    </div>

                    <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-2 pt-2 border-t">
                      <span className="text-xs font-semibold text-muted-foreground">
                        Clicks: <strong className="text-foreground">{banner.clicks}</strong>
                      </span>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={isBusy}
                          onClick={() => handleSaveRow(banner, true)}
                        >
                          <RotateCcw className="mr-1.5 h-3.5 w-3.5" /> Reset Clicks
                        </Button>
                        <Button
                          size="sm"
                          disabled={isBusy}
                          onClick={() => handleSaveRow(banner, false)}
                        >
                          {isBusy ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <Save className="mr-1.5 h-3.5 w-3.5" />}
                          Save Row
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          disabled={isBusy}
                          onClick={() => handleDeleteRow(banner.id)}
                        >
                          <Trash2 className="mr-1.5 h-3.5 w-3.5" /> Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
