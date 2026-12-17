import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronDown, ShieldCheck, Globe, Zap, HelpCircle } from 'lucide-react';
import { HomeToolsClient } from '@/components/HomeToolsClient';
import { SITE_CONFIG, getMetadata } from '@/lib/config';
import { getPublicSitePayload } from '@/lib/site-settings';
import { tools } from '@/lib/tools';
import { POPULAR_TOOL_NAMES, resolveToolsByNames } from '@/lib/tool-categories';

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicSitePayload();
  return getMetadata({
    title: settings.seo.siteTitle || SITE_CONFIG.title,
    description: settings.seo.siteDescription || SITE_CONFIG.description,
    keywords: settings.seo.siteKeywords
      ? settings.seo.siteKeywords.split(',').map((k) => k.trim()).filter(Boolean)
      : undefined,
    path: '/',
  });
}

const HOME_FAQS = [
  {
    question: `Are all ${tools.length}+ tools on ${SITE_CONFIG.name} completely free to use?`,
    answer: `Yes. Every tool on ${SITE_CONFIG.name}—including AI Video Watermark Remover, Neural Text-to-Speech MP3, PDF converters, Image Compressors, and Finance Calculators—is 100% free with no paywalls, watermarks, or required signups.`,
  },
  {
    question: 'Do my PDFs, images, or videos get uploaded to external servers?',
    answer:
      'Core file tools process your documents, photos, and video clips directly inside your browser using JavaScript, HTML5 Canvas, and WebAssembly so sensitive files stay private on your own device.',
  },
  {
    question: `Which countries and devices does ${SITE_CONFIG.name} support?`,
    answer: `${SITE_CONFIG.name} works globally across Windows, macOS, Linux, Android, and iPhone browsers—supporting international standards alongside specialized Indian utilities (GST, Income Tax, SSY, PPF, EPF, and live city Gold Rates).`,
  },
  {
    question: `Can I install ${SITE_CONFIG.name} as a fast mobile or desktop web app?`,
    answer: `Yes. ${SITE_CONFIG.name} is an installable Progressive Web App (PWA), giving you instant one-tap access and offline support for many client-side calculators and utilities.`,
  },
];

export default function HomePage() {
  const popularTools = resolveToolsByNames(POPULAR_TOOL_NAMES);

  const homeSchemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${SITE_CONFIG.url}/#webapp`,
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
        description: SITE_CONFIG.description,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Windows, macOS, Linux, Android, iOS',
        browserRequirements: 'Requires an HTML5-compatible web browser.',
        isAccessibleForFree: true,
        provider: {
          '@id': `${SITE_CONFIG.url}/#organization`,
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_CONFIG.url}/#webpage`,
        url: SITE_CONFIG.url,
        name: SITE_CONFIG.title,
        description: SITE_CONFIG.description,
        isPartOf: {
          '@id': `${SITE_CONFIG.url}/#website`,
        },
        about: {
          '@id': `${SITE_CONFIG.url}/#organization`,
        },
        mainEntity: {
          '@id': `${SITE_CONFIG.url}/#popular-tools-list`,
        },
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_CONFIG.url}/#popular-tools-list`,
        name: `Most Popular Free Online Tools on ${SITE_CONFIG.name}`,
        numberOfItems: popularTools.length,
        itemListElement: popularTools.map((tool, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: tool.title,
          description: tool.description,
          url: `${SITE_CONFIG.url}${tool.href}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_CONFIG.url}/#home-faq`,
        mainEntity: HOME_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="container mx-auto px-4 py-4 md:py-12">
      <script
        id="home-schema-graph"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchemaGraph) }}
      />

      <HomeToolsClient />

      {/* Editorial Authority & Homepage FAQ Section */}
      <section
        aria-label="About UseBro Platform and Frequently Asked Questions"
        className="mt-16 border-t border-border/60 pt-12 space-y-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-primary/10 bg-card p-6 space-y-2 shadow-sm">
            <div className="flex items-center gap-2 text-primary font-bold text-sm">
              <ShieldCheck className="h-5 w-5" />
              <h2>Privacy-First Local Execution</h2>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              PDFs, photos, and videos stay on your device via browser WebAssembly and Canvas processing—zero cloud storage of personal documents.
            </p>
          </div>
          <div className="rounded-2xl border border-primary/10 bg-card p-6 space-y-2 shadow-sm">
            <div className="flex items-center gap-2 text-primary font-bold text-sm">
              <Zap className="h-5 w-5" />
              <h2>Instant Workflow, Zero Signups</h2>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Open any of our {tools.length}+ utilities and start immediately—no email registration, credit limits, or software downloads required.
            </p>
          </div>
          <div className="rounded-2xl border border-primary/10 bg-card p-6 space-y-2 shadow-sm">
            <div className="flex items-center gap-2 text-primary font-bold text-sm">
              <Globe className="h-5 w-5" />
              <h2>Built for Global &amp; Indian Creators</h2>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              From worldwide developer, PDF, and media tools to live bullion gold rates, GST, and Indian tax planners—crafted cleanly by{' '}
              <Link href="/about" className="text-primary font-semibold hover:underline">
                UseBro
              </Link>.
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto rounded-2xl border border-primary/10 bg-card p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="font-headline text-xl font-bold flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-primary" />
            Frequently Asked Questions About {SITE_CONFIG.name}
          </h2>
          <div className="space-y-3">
            {HOME_FAQS.map((faq, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="group rounded-xl border border-primary/10 bg-background/60 overflow-hidden"
              >
                <summary className="flex items-center justify-between gap-4 p-4 text-left text-xs sm:text-sm font-bold cursor-pointer list-none hover:bg-primary/5 [&::-webkit-details-marker]:hidden">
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
      </section>
    </div>
  );
}
