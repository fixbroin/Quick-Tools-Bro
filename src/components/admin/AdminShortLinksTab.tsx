'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Copy, ExternalLink, Loader2, RefreshCw, Trash2 } from 'lucide-react';

export interface ShortLinkRow {
  id: number;
  original_url: string;
  short_code: string;
  clicks: number;
  created_at: string;
}

interface AdminShortLinksTabProps {
  notify: (title: string, description?: string, variant?: 'default' | 'destructive') => void;
}

export function AdminShortLinksTab({ notify }: AdminShortLinksTabProps) {
  const [links, setLinks] = useState<ShortLinkRow[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const loadLinks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/short-links', { cache: 'no-store' });
      const data = await res.json();
      if (res.ok && Array.isArray(data.links)) {
        setLinks(data.links);
      }
    } catch {
      notify('Error', 'Could not load short links.', 'destructive');
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    loadLinks();
  }, [loadLinks]);

  const handleDelete = async (id: number) => {
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/short-links?id=${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      setLinks((prev) => prev.filter((l) => l.id !== id));
      notify('Short link removed');
    } catch {
      notify('Error', 'Failed to delete short link.', 'destructive');
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = links.filter((l) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return l.short_code.toLowerCase().includes(q) || l.original_url.toLowerCase().includes(q);
  });

  return (
    <Card>
      <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <CardTitle>Short Links Database ({links.length})</CardTitle>
          <CardDescription>View and clean up links created via Short Link Maker.</CardDescription>
        </div>
        <div className="flex gap-2">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search code or URL..."
            className="w-56"
          />
          <Button variant="outline" size="icon" onClick={loadLinks} title="Refresh">
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex items-center justify-center py-10 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin mr-2" /> Loading short links...
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-muted-foreground py-8 text-center">No short links found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="py-2 pr-3 font-bold">Code</th>
                  <th className="py-2 pr-3 font-bold">Original URL</th>
                  <th className="py-2 pr-3 font-bold">Clicks</th>
                  <th className="py-2 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id} className="border-b last:border-0 hover:bg-muted/30">
                    <td className="py-2.5 pr-3 font-mono font-bold text-primary whitespace-nowrap">
                      /{item.short_code}
                    </td>
                    <td className="py-2.5 pr-3 max-w-md truncate text-muted-foreground">
                      {item.original_url}
                    </td>
                    <td className="py-2.5 pr-3 font-bold">{item.clicks}</td>
                    <td className="py-2.5 text-right whitespace-nowrap space-x-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          const url = `${window.location.origin}/${item.short_code}`;
                          navigator.clipboard?.writeText(url);
                          notify('Copied', url);
                        }}
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </Button>
                      <a
                        href={item.original_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center h-8 w-8 rounded-md hover:bg-muted"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <Button
                        size="sm"
                        variant="ghost"
                        disabled={deletingId === item.id}
                        onClick={() => handleDelete(item.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
