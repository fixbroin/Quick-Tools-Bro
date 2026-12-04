import type { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SITE_CONFIG, getMetadata } from '@/lib/config';
import { tools } from '@/lib/tools';
import { AGENT_ORG } from '@/lib/agent-docs';

export const metadata: Metadata = getMetadata({
  title: 'About Us',
  description: `Learn about ${SITE_CONFIG.name} (${SITE_CONFIG.url}), a free all-in-one suite of ${tools.length}+ browser-based utilities created by ${AGENT_ORG.parentOrgName}.`,
  keywords: ['about usebro', 'fixbro', 'free online web tools', 'privacy-first tools', SITE_CONFIG.name],
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <Card className="shadow-lg border-primary/10">
        <CardHeader className="bg-muted/30 border-b p-6">
          <CardTitle className="font-headline text-2xl font-black tracking-tight">
            About {SITE_CONFIG.name}
          </CardTitle>
          <CardDescription>
            Fast, free, and privacy-first web tools running directly in your browser.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 p-6 md:p-8 text-sm leading-relaxed text-foreground/90">
          <section className="space-y-2">
            <h2 className="font-bold text-lg text-primary uppercase tracking-wider">1. Who We Are</h2>
            <p>
              <strong>{SITE_CONFIG.name}</strong> (<a href={SITE_CONFIG.url} className="text-primary hover:underline">{SITE_CONFIG.url}</a>) is an all-in-one online toolkit built and maintained by{' '}
              <a href={AGENT_ORG.parentOrgUrl} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
                {AGENT_ORG.parentOrgName}
              </a>. Our mission is to make everyday digital tasks—from converting documents and removing video watermarks to calculating finances and generating QR codes—effortless for everyone.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-bold text-lg text-primary uppercase tracking-wider">2. Privacy-First Browser Execution</h2>
            <p>
              Most file utilities on {SITE_CONFIG.name} ({tools.length}+ tools) execute directly inside your browser using modern JavaScript, Canvas APIs, and WebAssembly. Your sensitive PDFs, photos, and videos remain on your device without mandatory signups or paywalls.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-bold text-lg text-primary uppercase tracking-wider">3. Explore & Contact</h2>
            <p>
              Have feedback, feature ideas, or partnership inquiries? Reach our team anytime at{' '}
              <a href={`mailto:${AGENT_ORG.email}`} className="text-primary font-semibold hover:underline">
                {AGENT_ORG.email}
              </a>{' '}
              or visit our <Link href="/contact" className="text-primary hover:underline">Contact page</Link>.
            </p>
            <div className="flex flex-wrap gap-4 pt-2 text-xs font-medium">
              <Link href="/" className="text-primary hover:underline">All Tools</Link>
              <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
              <Link href="/terms" className="text-primary hover:underline">Terms of Use</Link>
              <Link href="/sitemap" className="text-primary hover:underline">HTML Sitemap</Link>
            </div>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
