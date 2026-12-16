'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HelpCircle, BookOpen, ChevronDown, Layers } from 'lucide-react';
import { getSeoEntry } from '@/lib/seo-catalog';
import { tools } from '@/lib/tools';
import { SITE_CONFIG, getToolSchemaGraph } from '@/lib/config';
import { TOOL_CATEGORIES, getCategoryForToolPath, getRelatedToolsForPath } from '@/lib/tool-categories';

export function SeoSection() {
  const pathname = usePathname();
  const normalizedPath = (pathname || '').replace(/\/$/, '') || '/';

  const currentTool = tools.find(
    (t) => t.href.toLowerCase().replace(/\/$/, '') === normalizedPath.toLowerCase()
  );
  const seo = getSeoEntry(normalizedPath, currentTool?.title, currentTool?.description);
  const category = getCategoryForToolPath(normalizedPath);
  const relatedTools = getRelatedToolsForPath(normalizedPath, 8);
  const otherCategories = TOOL_CATEGORIES.filter((c) => c.id !== category?.id).slice(0, 6);

  const canonicalUrl = `${SITE_CONFIG.url}${normalizedPath}`;
  const schemaGraph = getToolSchemaGraph({
    toolName: currentTool?.name || seo.title,
    title: seo.title,
    description: seo.description,
    url: canonicalUrl,
    applicationCategory: category?.schemaCategory || 'UtilitiesApplication',
    categoryName: category?.name,
    categoryId: category?.id,
    guideTitle: seo.guideTitle,
    steps: seo.steps,
    faqs: seo.faqs,
  });

  return (
    <section
      aria-label={`${currentTool?.name || 'Tool'} Guide and Frequently Asked Questions`}
      className="mt-12 space-y-10 max-w-5xl mx-auto border-t pt-10 border-primary/10"
    >
      <script
        id="tool-schema-graph"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Step-by-Step User Guide (Always SSR-visible) */}
        <div className="bg-card border border-primary/10 rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-black tracking-tight flex items-center gap-2 text-foreground">
            <BookOpen className="h-5 w-5 text-primary shrink-0" />
            {seo.guideTitle}
          </h2>
          <ol className="space-y-3 list-decimal list-inside text-xs sm:text-sm text-muted-foreground">
            {seo.steps.map((step, idx) => (
              <li key={idx} className="pl-1 leading-relaxed">
                <span className="font-medium text-foreground">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Native HTML <details> FAQ Accordion (All questions & answers stay in SSR DOM for crawlers) */}
        <div className="bg-card border border-primary/10 rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-black tracking-tight flex items-center gap-2 text-foreground">
            <HelpCircle className="h-5 w-5 text-primary shrink-0" />
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {seo.faqs.map((faq, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="group border border-primary/10 rounded-xl overflow-hidden bg-background/60"
              >
                <summary className="w-full p-4 text-left font-bold text-xs sm:text-sm flex justify-between items-center cursor-pointer list-none hover:bg-primary/5 transition-colors gap-4 [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200 group-open:rotate-180 group-open:text-primary" />
                </summary>
                <div className="px-4 pb-4 pt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-primary/5">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>

      {/* Category Hub & Related Tools Silo Linking */}
      {relatedTools.length > 0 && (
        <div className="space-y-4 border-t pt-8 border-primary/10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-muted-foreground">
              {category ? `More ${category.name} & Related Tools` : 'Related Free Online Tools'}
            </h2>
            {category && (
              <Link
                href={`/#${category.id}`}
                className="text-xs font-semibold text-primary hover:underline"
              >
                View all {category.name} →
              </Link>
            )}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {relatedTools.map((tool) => {
              const Icon = tool.Icon;
              return (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="group flex flex-col gap-2 rounded-xl border border-primary/10 bg-card/60 p-4 transition-all duration-300 hover:bg-primary/5 hover:border-primary/25 shadow-sm"
                >
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="font-bold text-xs group-hover:text-primary transition-colors truncate">
                      {tool.name}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
                    {tool.description}
                  </p>
                </Link>
              );
            })}
          </div>

          <div className="pt-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 font-semibold text-muted-foreground mr-1">
              <Layers className="h-3.5 w-3.5 text-primary" /> Explore Categories:
            </span>
            {otherCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/#${cat.id}`}
                className="rounded-full border border-primary/15 bg-card px-3 py-1 text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
              >
                {cat.name}
              </Link>
            ))}
            <Link
              href="/sitemap"
              className="rounded-full border border-primary/15 bg-card px-3 py-1 font-semibold text-primary hover:bg-primary/5 transition-colors"
            >
              All {tools.length} Tools →
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
