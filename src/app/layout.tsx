
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { AppShell } from '@/components/AppShell';
import { ThemeProvider } from '@/components/ThemeProvider';
import { WebMcpProvider } from '@/components/WebMcpProvider';
import { SITE_CONFIG, getMetadata } from '@/lib/config';
import { AGENT_ORG } from '@/lib/agent-docs';
import { getPublicSitePayload } from '@/lib/site-settings';
import { DownloadGateProvider } from '@/context/DownloadGateContext';
import { SiteSettingsProvider } from '@/context/SiteSettingsContext';

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicSitePayload();
  const base = getMetadata({
    title: settings.seo.siteTitle,
    description: settings.seo.siteDescription,
    keywords: settings.seo.siteKeywords
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean),
  });

  return {
    ...base,
    applicationName: SITE_CONFIG.name,
    manifest: '/manifest.json',
    authors: [{ name: 'FixBro', url: 'https://fixbro.in' }],
    creator: 'FixBro',
    publisher: 'FixBro',
    verification: settings.analytics.gscVerificationId
      ? { google: settings.analytics.gscVerificationId }
      : undefined,
    twitter: {
      ...base.twitter,
      creator: settings.seo.twitterHandle || SITE_CONFIG.twitterHandle,
    },
    appleWebApp: {
      capable: true,
      statusBarStyle: 'default',
      title: SITE_CONFIG.name,
    },
    formatDetection: {
      telephone: false,
    },
    icons: {
      icon: '/favicon.ico',
      shortcut: '/favicon-32x32.png',
      apple: '/apple-touch-icon.png',
    },
  };
}

export const viewport: Viewport = {
  themeColor: SITE_CONFIG.themeColor,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sitePayload = await getPublicSitePayload();
  const { analytics, ads, seo } = sitePayload.settings;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_CONFIG.url}/#organization`,
        "name": SITE_CONFIG.name,
        "legalName": AGENT_ORG.legalName,
        "url": SITE_CONFIG.url,
        "description": SITE_CONFIG.description,
        "email": AGENT_ORG.email,
        "logo": {
          "@type": "ImageObject",
          "url": AGENT_ORG.logoUrl,
          "width": 512,
          "height": 512
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "customer support",
          "email": AGENT_ORG.email,
          "url": `${SITE_CONFIG.url}/contact`,
          "availableLanguage": ["English", "Hindi"]
        },
        "parentOrganization": {
          "@type": "Organization",
          "name": AGENT_ORG.parentOrgName,
          "url": AGENT_ORG.parentOrgUrl
        },
        "sameAs": [...AGENT_ORG.sameAs]
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.url}/#website`,
        "name": SITE_CONFIG.name,
        "url": SITE_CONFIG.url,
        "description": SITE_CONFIG.description,
        "inLanguage": "en",
        "publisher": {
          "@id": `${SITE_CONFIG.url}/#organization`
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": `${SITE_CONFIG.url}/?s={search_term_string}`
          },
          "query-input": "required name=search_term_string"
        }
      }
    ]
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="UseBro LLM Site Overview" />
        <script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {analytics.gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${analytics.gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${analytics.gaId}');
              `}
            </Script>
          </>
        )}
        {ads.enabled && ads.provider === 'adsense' && ads.adsensePubId && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ads.adsensePubId}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
            id="adsense-init"
          />
        )}
        {analytics.clarityId && (
          <Script
            id="clarity-script"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(c,l,a,r,i,t,y){
                    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, "clarity", "script", "${analytics.clarityId}");
              `,
            }}
          />
        )}
      </head>
      <body className={cn('font-body antialiased')}>
        <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
        >
          <SiteSettingsProvider initialPayload={sitePayload}>
            <DownloadGateProvider>
              <WebMcpProvider />
              <AppShell>{children}</AppShell>
              <Toaster />
            </DownloadGateProvider>
          </SiteSettingsProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
