'use client';

import React from 'react';
import { Target, Save, Loader2 } from 'lucide-react';
import { useAdminPanel } from '@/context/AdminPanelContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function AdminSeoPage() {
  const { settings, setSettings, saveSettings, saving } = useAdminPanel();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2.5 font-headline">
            <Target className="h-6 w-6 text-primary" />
            SEO &amp; Analytics
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage Google Analytics, Microsoft Clarity, Search Console verification, and default homepage SEO metadata.
          </p>
        </div>
        <Button
          onClick={() => saveSettings(settings)}
          disabled={saving}
          className="h-10 rounded-xl gap-2 shadow-sm"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save SEO Settings
        </Button>
      </div>

      <Card className="rounded-3xl border border-border/60 shadow-lg">
        <CardHeader>
          <CardTitle>Tracking &amp; Verification IDs</CardTitle>
          <CardDescription>
            Injected automatically via the root layout when configured.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label htmlFor="ga-id">Google Analytics (GA4)</Label>
            <Input
              id="ga-id"
              className="h-11 rounded-xl"
              placeholder="G-XXXXXXXXXX"
              value={settings.analytics.gaId}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  analytics: { ...prev.analytics, gaId: e.target.value },
                }))
              }
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="clarity-id">Microsoft Clarity ID</Label>
            <Input
              id="clarity-id"
              className="h-11 rounded-xl"
              placeholder="abcdefghij"
              value={settings.analytics.clarityId}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  analytics: { ...prev.analytics, clarityId: e.target.value },
                }))
              }
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="gsc-id">Search Console Token</Label>
            <Input
              id="gsc-id"
              className="h-11 rounded-xl"
              placeholder="google-site-verification token"
              value={settings.analytics.gscVerificationId}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  analytics: { ...prev.analytics, gscVerificationId: e.target.value },
                }))
              }
            />
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border border-border/60 shadow-lg">
        <CardHeader>
          <CardTitle>Default Homepage Metadata</CardTitle>
          <CardDescription>
            Used as the global title, description, keywords, and social Twitter handle.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="seo-title">Homepage Title</Label>
              <Input
                id="seo-title"
                className="h-11 rounded-xl"
                value={settings.seo.siteTitle}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    seo: { ...prev.seo, siteTitle: e.target.value },
                  }))
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="seo-twitter">Twitter Handle</Label>
              <Input
                id="seo-twitter"
                className="h-11 rounded-xl"
                placeholder="@usebro_in"
                value={settings.seo.twitterHandle}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    seo: { ...prev.seo, twitterHandle: e.target.value },
                  }))
                }
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="seo-desc">Meta Description</Label>
            <Textarea
              id="seo-desc"
              rows={3}
              className="rounded-xl"
              value={settings.seo.siteDescription}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  seo: { ...prev.seo, siteDescription: e.target.value },
                }))
              }
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="seo-keywords">Keywords (comma separated)</Label>
            <Textarea
              id="seo-keywords"
              rows={3}
              className="rounded-xl"
              value={settings.seo.siteKeywords}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  seo: { ...prev.seo, siteKeywords: e.target.value },
                }))
              }
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
