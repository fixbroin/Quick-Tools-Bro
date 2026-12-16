'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { tools } from '@/lib/tools';
import { getSeoEntry } from '@/lib/seo-catalog';
import { getCategoryForToolPath } from '@/lib/tool-categories';

// Pages that already render their own bespoke <h1> hero heading inside page.tsx
const TOOLS_WITH_OWN_H1 = new Set([
  '/tools/diff-checker',
  '/tools/gold-price-and-weather',
  '/tools/html-preview',
  '/tools/salary-calculator',
  '/tools/video-watermark-remover',
  '/tools/website-screenshot',
]);

export function ToolSeoHeader() {
  const pathname = usePathname();
  const normalizedPath = (pathname || '').replace(/\/$/, '').toLowerCase();

  if (!normalizedPath.startsWith('/tools/') || TOOLS_WITH_OWN_H1.has(normalizedPath)) {
    return null;
  }

  const currentTool = tools.find((t) => t.href.toLowerCase().replace(/\/$/, '') === normalizedPath);
  if (!currentTool) {
    return null;
  }

  const seo = getSeoEntry(normalizedPath, currentTool.title, currentTool.description);
  const category = getCategoryForToolPath(normalizedPath);
  const Icon = currentTool.Icon;

  return (
    <header className="mb-6 rounded-2xl border border-primary/10 bg-gradient-to-br from-card via-card to-primary/5 p-5 sm:p-7 shadow-sm">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          {category && (
            <Link
              href={`/#${category.id}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-primary hover:bg-primary/15 transition-colors"
            >
              <span>{category.name}</span>
            </Link>
          )}
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-700 dark:text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" /> 100% Private
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-muted-foreground">
            <Zap className="h-3.5 w-3.5 text-primary" /> Free &amp; No Signup
          </span>
        </div>

        <div className="flex items-start gap-3">
          <div className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon className="h-6 w-6" />
          </div>
          <div className="space-y-1.5">
            <h1 className="font-headline text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
              {currentTool.title}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
              {seo.description || currentTool.description}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
