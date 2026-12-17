'use client';

import React, { useState } from 'react';
import { Download, Save, Loader2, Upload, Sparkles } from 'lucide-react';
import { useAdminPanel } from '@/context/AdminPanelContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function AdminDownloadGatePage() {
  const { settings, setSettings, saveSettings, uploadMediaFile, saving, notify } =
    useAdminPanel();
  const [uploading, setUploading] = useState(false);

  const handleUploadCreative = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadMediaFile(file);
      const isVideo = file.type.startsWith('video/');
      setSettings((prev) => ({
        ...prev,
        downloadAd: {
          ...prev.downloadAd,
          type: isVideo ? 'video' : 'image',
          fileUrl: url,
        },
      }));
      notify('Creative Uploaded', 'Saved to MySQL media storage. Click Save Settings to apply.');
    } catch (err) {
      notify(
        'Upload Failed',
        err instanceof Error ? err.message : 'Unable to upload creative',
        'destructive'
      );
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2.5 font-headline">
            <Download className="h-6 w-6 text-primary" />
            Download Gate &amp; Affiliates
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage pre-download countdown ads, upload gate media, and customize affiliate promo cards.
          </p>
        </div>
        <Button
          onClick={() => saveSettings(settings)}
          disabled={saving}
          className="h-10 rounded-xl gap-2 shadow-sm"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Settings
        </Button>
      </div>

      <Card className="rounded-3xl border border-border/60 shadow-lg">
        <CardHeader>
          <CardTitle>Download Gate Interstitial Ad</CardTitle>
          <CardDescription>
            Shown when users download exported PDFs, images, audio, or processed videos.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex items-center justify-between rounded-2xl border bg-muted/30 p-4">
            <div>
              <Label htmlFor="dl-ad-enabled" className="font-semibold">
                Enable Download Gate Ad
              </Label>
              <p className="text-xs text-muted-foreground">
                Require a brief sponsored countdown before automatic download completes.
              </p>
            </div>
            <Switch
              id="dl-ad-enabled"
              checked={settings.downloadAd.enabled}
              onCheckedChange={(checked) =>
                setSettings((prev) => ({
                  ...prev,
                  downloadAd: { ...prev.downloadAd, enabled: checked },
                }))
              }
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Gate Mode</Label>
              <Select
                value={settings.downloadAd.mode}
                onValueChange={(value) =>
                  setSettings((prev) => ({
                    ...prev,
                    downloadAd: { ...prev.downloadAd, mode: value as 'custom' | 'adsense' },
                  }))
                }
              >
                <SelectTrigger className="h-11 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="custom">Custom Uploaded Video / Image</SelectItem>
                  <SelectItem value="adsense">AdSense Display Slot</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label>Media Type</Label>
              <Select
                value={settings.downloadAd.type}
                onValueChange={(value) =>
                  setSettings((prev) => ({
                    ...prev,
                    downloadAd: { ...prev.downloadAd, type: value as 'image' | 'video' },
                  }))
                }
              >
                <SelectTrigger className="h-11 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="image">Image Creative</SelectItem>
                  <SelectItem value="video">Video Creative (MP4/WebM)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="dl-file-url">Creative Media URL (or Upload Below)</Label>
              <Input
                id="dl-file-url"
                className="h-11 rounded-xl"
                value={settings.downloadAd.fileUrl}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    downloadAd: { ...prev.downloadAd, fileUrl: e.target.value },
                  }))
                }
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="dl-link-url">Destination Link URL</Label>
              <Input
                id="dl-link-url"
                className="h-11 rounded-xl"
                value={settings.downloadAd.linkUrl}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    downloadAd: { ...prev.downloadAd, linkUrl: e.target.value },
                  }))
                }
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="dl-duration">Total Duration (sec)</Label>
              <Input
                id="dl-duration"
                type="number"
                min={1}
                max={60}
                className="h-11 rounded-xl"
                value={settings.downloadAd.duration}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    downloadAd: { ...prev.downloadAd, duration: Number(e.target.value) || 5 },
                  }))
                }
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="dl-skip">Allow Skip After (sec)</Label>
              <Input
                id="dl-skip"
                type="number"
                min={0}
                max={60}
                className="h-11 rounded-xl"
                value={settings.downloadAd.skipAfter}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    downloadAd: { ...prev.downloadAd, skipAfter: Number(e.target.value) || 0 },
                  }))
                }
              />
            </div>

            <div className="space-y-1.5">
              <Label>Upload Creative File</Label>
              <label className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-input bg-background px-4 text-sm font-medium hover:bg-muted transition-colors">
                {uploading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4" />
                )}
                <span>{uploading ? 'Uploading...' : 'Upload Image / Video'}</span>
                <input
                  type="file"
                  accept="image/*,video/*"
                  className="sr-only"
                  onChange={handleUploadCreative}
                />
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border border-border/60 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Affiliate &amp; Hosting Promo Card
          </CardTitle>
          <CardDescription>
            Customize affiliate referral links, hosting promo card badge, copy, and CTA text.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-2xl border bg-muted/30 p-4">
            <div>
              <Label htmlFor="hosting-promo-enabled" className="font-semibold">
                Show Hosting Promo Card on Homepage
              </Label>
              <p className="text-xs text-muted-foreground">
                Displays the featured partner banner card in the homepage promotional zone.
              </p>
            </div>
            <Switch
              id="hosting-promo-enabled"
              checked={settings.affiliates.showHostingPromo}
              onCheckedChange={(checked) =>
                setSettings((prev) => ({
                  ...prev,
                  affiliates: { ...prev.affiliates, showHostingPromo: checked },
                }))
              }
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="hosting-url">Hosting Affiliate URL</Label>
              <Input
                id="hosting-url"
                className="h-11 rounded-xl"
                value={settings.affiliates.hostingUrl}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    affiliates: { ...prev.affiliates, hostingUrl: e.target.value },
                  }))
                }
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="vpn-url">VPN Affiliate URL</Label>
              <Input
                id="vpn-url"
                className="h-11 rounded-xl"
                value={settings.affiliates.vpnUrl}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    affiliates: { ...prev.affiliates, vpnUrl: e.target.value },
                  }))
                }
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="hosting-badge">Promo Badge Text</Label>
              <Input
                id="hosting-badge"
                className="h-11 rounded-xl"
                value={settings.affiliates.hostingBadgeText}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    affiliates: { ...prev.affiliates, hostingBadgeText: e.target.value },
                  }))
                }
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="hosting-btn">Button CTA Text</Label>
              <Input
                id="hosting-btn"
                className="h-11 rounded-xl"
                value={settings.affiliates.hostingButtonText}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    affiliates: { ...prev.affiliates, hostingButtonText: e.target.value },
                  }))
                }
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="hosting-title">Promo Card Title</Label>
            <Input
              id="hosting-title"
              className="h-11 rounded-xl"
              value={settings.affiliates.hostingTitle}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  affiliates: { ...prev.affiliates, hostingTitle: e.target.value },
                }))
              }
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="hosting-desc">Promo Card Description</Label>
            <Textarea
              id="hosting-desc"
              rows={2}
              className="rounded-xl"
              value={settings.affiliates.hostingDescription}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  affiliates: { ...prev.affiliates, hostingDescription: e.target.value },
                }))
              }
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
