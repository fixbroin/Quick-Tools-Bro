import Link from 'next/link';
import type { Metadata } from 'next';
import { FileText } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { tools } from '@/lib/tools';
import { SITE_CONFIG, getMetadata } from '@/lib/config';
import { POPULAR_TOOL_NAMES, TOOL_CATEGORIES, resolveToolsByNames } from '@/lib/tool-categories';

export const metadata: Metadata = getMetadata({
  title: 'HTML Sitemap - All Free Online Tools Directory',
  description: `Browse the complete directory of ${tools.length}+ free browser-based online tools on ${SITE_CONFIG.name}: PDF converters, AI video tools, image editors, developer helpers, and calculators.`,
  path: '/sitemap',
});

const sitemapSections = [
  {
    name: 'Most Popular Tools',
    tools: resolveToolsByNames(POPULAR_TOOL_NAMES),
  },
  ...TOOL_CATEGORIES.map((cat) => ({
    name: cat.name,
    tools: resolveToolsByNames(cat.toolNames),
  })),
];

export default function SitemapPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-16 space-y-10 animate-in fade-in duration-500">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight uppercase italic text-primary flex items-center justify-center gap-2">
          <FileText className="h-9 w-9 text-primary" /> {SITE_CONFIG.name} HTML Sitemap
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          Complete directory of all {tools.length} free browser-based tools and informational pages available on {SITE_CONFIG.name}.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {sitemapSections.map((category) => (
          <Card key={category.name} className="shadow-md hover:shadow-lg hover:border-primary/20 transition-all">
            <CardHeader className="bg-primary/5 border-b p-5">
              <CardTitle className="text-base font-extrabold tracking-wide text-foreground uppercase italic flex items-center gap-2">
                {category.name}
              </CardTitle>
              <CardDescription className="text-xs">
                {category.tools.length} tools available
              </CardDescription>
            </CardHeader>
            <CardContent className="p-5">
              <ul className="space-y-2.5">
                {category.tools.map((tool) => {
                  const Icon = tool.Icon || FileText;
                  return (
                    <li key={tool.href}>
                      <Link
                        href={tool.href}
                        className="group flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        <div className="p-1.5 rounded bg-muted group-hover:bg-primary/10 transition-colors">
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="font-semibold leading-tight group-hover:underline underline-offset-2">
                          {tool.title}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-md">
        <CardHeader className="bg-muted/40 border-b p-5">
          <CardTitle className="text-sm font-bold uppercase tracking-wider">Website Pages &amp; Agent Discovery</CardTitle>
        </CardHeader>
        <CardContent className="p-5 flex flex-wrap gap-4 text-xs font-bold uppercase tracking-wide">
          <Link href="/" className="hover:text-primary transition-colors">Home Page</Link>
          <Link href="/about" className="hover:text-primary transition-colors">About Us</Link>
          <Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link>
          <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-primary transition-colors">Terms of Use</Link>
          <Link href="/llms.txt" className="hover:text-primary transition-colors">LLMs.txt Directory</Link>
        </CardContent>
      </Card>
    </div>
  );
}
