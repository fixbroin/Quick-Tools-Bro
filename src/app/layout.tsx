
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import Link from 'next/link';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { cn } from '@/lib/utils';
import { ProgressBar } from '@/components/ProgressBar';
import { ThemeProvider } from '@/components/ThemeProvider';
import { BottomNavBar } from '@/components/BottomNavBar';
import { InstallPWAButton } from '@/components/InstallPWAButton';
import { WebMcpProvider } from '@/components/WebMcpProvider';
import { SITE_CONFIG, getMetadata } from '@/lib/config';
import { AGENT_ORG } from '@/lib/agent-docs';
import { AD_CONFIG } from '@/lib/ad-config';
import { DownloadGateProvider } from '@/context/DownloadGateContext';

export const metadata: Metadata = {
  ...getMetadata(),
  applicationName: SITE_CONFIG.name,
  manifest: "/manifest.json",
  authors: [{ name: 'FixBro', url: 'https://fixbro.in' }],
  creator: 'FixBro',
  publisher: 'FixBro',
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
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

export const viewport: Viewport = {
  themeColor: SITE_CONFIG.themeColor,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
      },
      {
        "@type": "WebApplication",
        "@id": `${SITE_CONFIG.url}/#webapp`,
        "name": SITE_CONFIG.name,
        "url": SITE_CONFIG.url,
        "description": SITE_CONFIG.description,
        "applicationCategory": "UtilitiesApplication",
        "operatingSystem": "Windows, macOS, Linux, Android, iOS",
        "browserRequirements": "Requires an HTML5-compatible web browser.",
        "provider": {
          "@id": `${SITE_CONFIG.url}/#organization`
        },
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        }
      },
      {
        "@type": "CollectionPage",
        "@id": `${SITE_CONFIG.url}/#webpage`,
        "url": SITE_CONFIG.url,
        "name": SITE_CONFIG.title,
        "description": SITE_CONFIG.description,
        "isPartOf": {
          "@id": `${SITE_CONFIG.url}/#website`
        },
        "about": {
          "@id": `${SITE_CONFIG.url}/#organization`
        },
        "mainEntity": {
          "@id": `${SITE_CONFIG.url}/#webapp`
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
        <link rel="alternate" type="text/markdown" href="/?format=markdown" title="Markdown Representation" />
        <script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
              `}
            </Script>
          </>
        )}
        {AD_CONFIG.enabled && AD_CONFIG.provider === 'adsense' && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AD_CONFIG.adsensePubId}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
            id="adsense-init"
          />
        )}
        {process.env.NEXT_PUBLIC_CLARITY_ID && (
          <Script
            id="clarity-script"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(c,l,a,r,i,t,y){
                    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, "clarity", "script", "${process.env.NEXT_PUBLIC_CLARITY_ID}");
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
          <DownloadGateProvider>
            <WebMcpProvider />
            <ProgressBar />
            <div className="flex min-h-screen flex-col pb-16 md:pb-0">
              <Header />
              <div className="container mx-auto flex justify-center py-1">
                  <InstallPWAButton />
              </div>
              <main className="flex-1">{children}</main>
              {/* Mobile-only premium signature attribution */}
              <div className="block md:hidden py-6 text-center text-xs text-muted-foreground border-t border-border/40 bg-card/50 backdrop-blur-sm">
                <p className="font-semibold">&copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
                <p className="mt-1 flex items-center justify-center gap-1 font-medium">
                  <span>Made in India with</span>
                  <span className="text-red-500 animate-pulse">❤️</span>
                  <span>• A product of</span>
                  <a 
                    href="https://fixbro.in" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="font-bold text-primary hover:underline"
                  >
                    FixBro.in
                  </a>
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-[11px]">
                  <Link href="/about" className="hover:text-primary hover:underline">About</Link>
                  <Link href="/contact" className="hover:text-primary hover:underline">Contact</Link>
                  <Link href="/privacy" className="hover:text-primary hover:underline">Privacy</Link>
                  <Link href="/terms" className="hover:text-primary hover:underline">Terms</Link>
                  <a href={`mailto:${AGENT_ORG.email}`} className="text-primary hover:underline">{AGENT_ORG.email}</a>
                </div>
              </div>
              <div className="hidden md:block">
                <Footer />
              </div>
            </div>
            <BottomNavBar />
            <Toaster />
          </DownloadGateProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
