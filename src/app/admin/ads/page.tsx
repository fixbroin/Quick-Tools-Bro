'use client';

import React from 'react';
import { Megaphone, Save, Loader2 } from 'lucide-react';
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
import type { SiteSettings } from '@/lib/site-settings-types';

const PLACEMENT_KEYS = ['top', 'bottom', 'inline'] as const;

export default function AdminAdsPage() {
  const { settings, setSettings, saveSettings, saving } = useAdminPanel();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2.5 font-headline">
            <Megaphone className="h-6 w-6 text-primary" />
            Ads &amp; AdSense Slots
          </h1>
          <p className="text-sm text-muted-foreground">
            Control ad network provider, publisher ID, slot IDs, and fallback HTML markup.
          </p>
        </div>
        <Button
          onClick={() => saveSettings(settings)}
          disabled={saving}
          className="h-10 rounded-xl gap-2 shadow-sm"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Ad Settings
        </Button>
      </div>

      <Card className="rounded-3xl border border-border/60 shadow-lg">
        <CardHeader>
          <CardTitle>Global Ad Network Settings</CardTitle>
          <CardDescription>
            Settings saved here replace the old environment variables and apply live across the site.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center justify-between rounded-2xl border bg-muted/30 p-4">
              <div>
                <Label htmlFor="ads-enabled" className="font-semibold">
                  Enable Ads Globally
                </Label>
                <p className="text-xs text-muted-foreground">Master switch for all page ad slots.</p>
              </div>
              <Switch
                id="ads-enabled"
                checked={settings.ads.enabled}
                onCheckedChange={(checked) =>
                  setSettings((prev) => ({
                    ...prev,
                    ads: { ...prev.ads, enabled: checked },
                  }))
                }
              />
            </div>

            <div className="flex items-center justify-between rounded-2xl border bg-muted/30 p-4">
              <div>
                <Label htmlFor="ads-demo" className="font-semibold">
                  Show Demo Ad Outlines
                </Label>
                <p className="text-xs text-muted-foreground">
                  Display preview boxes on public tool pages for layout testing.
                </p>
              </div>
              <Switch
                id="ads-demo"
                checked={settings.ads.showDemo}
                onCheckedChange={(checked) =>
                  setSettings((prev) => ({
                    ...prev,
                    ads: { ...prev.ads, showDemo: checked },
                  }))
                }
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Ad Provider</Label>
              <Select
                value={settings.ads.provider}
                onValueChange={(value) =>
                  setSettings((prev) => ({
                    ...prev,
                    ads: {
                      ...prev.ads,
                      provider: value as SiteSettings['ads']['provider'],
                    },
                  }))
                }
              >
                <SelectTrigger className="h-11 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None (Disabled)</SelectItem>
                  <SelectItem value="adsense">Google AdSense</SelectItem>
                  <SelectItem value="facebook">Facebook Audience Network</SelectItem>
                  <SelectItem value="custom">Custom Sponsor HTML</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="adsense-pub-id">AdSense Publisher ID</Label>
              <Input
                id="adsense-pub-id"
                className="h-11 rounded-xl"
                value={settings.ads.adsensePubId}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    ads: { ...prev.ads, adsensePubId: e.target.value },
                  }))
                }
                placeholder="ca-pub-0000000000000000"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6">
        {PLACEMENT_KEYS.map((slotKey) => (
          <Card key={slotKey} className="rounded-3xl border border-border/60 shadow-lg">
            <CardHeader>
              <CardTitle className="capitalize text-base">{slotKey} Ad Placement</CardTitle>
              <CardDescription>
                Configure AdSense slot ID, Audience Network placement ID, or custom sponsor HTML.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>AdSense Slot ID</Label>
                  <Input
                    className="h-11 rounded-xl"
                    value={settings.ads.placements[slotKey].slot}
                    onChange={(e) =>
                      setSettings((prev) => ({
                        ...prev,
                        ads: {
                          ...prev.ads,
                          placements: {
                            ...prev.ads.placements,
                            [slotKey]: {
                              ...prev.ads.placements[slotKey],
                              slot: e.target.value,
                            },
                          },
                        },
                      }))
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Facebook Placement ID</Label>
                  <Input
                    className="h-11 rounded-xl"
                    value={settings.ads.placements[slotKey].fbPlacementId}
                    onChange={(e) =>
                      setSettings((prev) => ({
                        ...prev,
                        ads: {
                          ...prev.ads,
                          placements: {
                            ...prev.ads.placements,
                            [slotKey]: {
                              ...prev.ads.placements[slotKey],
                              fbPlacementId: e.target.value,
                            },
                          },
                        },
                      }))
                    }
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Custom / Sponsor HTML</Label>
                <Textarea
                  rows={3}
                  className="rounded-xl font-mono text-xs"
                  value={settings.ads.placements[slotKey].customHtml}
                  onChange={(e) =>
                    setSettings((prev) => ({
                      ...prev,
                      ads: {
                        ...prev.ads,
                        placements: {
                          ...prev.ads.placements,
                          [slotKey]: {
                            ...prev.ads.placements[slotKey],
                            customHtml: e.target.value,
                          },
                        },
                      },
                    }))
                  }
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
