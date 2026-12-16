'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ChevronRight } from 'lucide-react';
import { tools } from '@/lib/tools';
import { getCategoryForToolPath } from '@/lib/tool-categories';

export function Breadcrumbs() {
  const pathname = usePathname();
  if (pathname === '/' || !pathname) return null;

  const cleanPath = pathname.toLowerCase().replace(/\/$/, '');
  const currentTool = tools.find((t) => t.href.toLowerCase().replace(/\/$/, '') === cleanPath);
  const category = getCategoryForToolPath(cleanPath);
  const toolName = currentTool?.name || pathname.split('/').pop()?.replace(/-/g, ' ') || 'Tool';

  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground/80 mb-5 bg-card/40 backdrop-blur-sm border border-primary/5 py-2 px-3.5 rounded-xl w-fit shadow-sm"
    >
      <Link href="/" className="flex items-center gap-1 hover:text-primary transition-colors">
        <Home className="h-3.5 w-3.5" />
        <span>Home</span>
      </Link>

      {category && (
        <>
          <ChevronRight className="h-3 w-3 text-muted-foreground/40 shrink-0" />
          <Link href={`/#${category.id}`} className="hover:text-primary transition-colors">
            {category.name}
          </Link>
        </>
      )}

      <ChevronRight className="h-3 w-3 text-muted-foreground/40 shrink-0" />

      <span className="font-bold text-foreground truncate max-w-[180px] md:max-w-none capitalize">
        {toolName}
      </span>
    </nav>
  );
}
