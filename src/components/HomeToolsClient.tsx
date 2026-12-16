'use client';

import { useState, useEffect } from 'react';
import { ToolCard } from '@/components/ToolCard';
import { tools } from '@/lib/tools';
import { Button } from '@/components/ui/button';
import { AdPlacement } from '@/components/AdPlacement';
import { HostingPromo } from '@/components/HostingPromo';
import ScrollToTop from '@/components/ScrollToTop';
import { SITE_CONFIG } from '@/lib/config';
import { POPULAR_TOOL_NAMES, TOOL_CATEGORIES, resolveToolsByNames } from '@/lib/tool-categories';

const homeCategorySections = [
  {
    id: 'popular-tools',
    name: 'Most Popular Tools',
    filterKey: 'popular',
    tools: resolveToolsByNames(POPULAR_TOOL_NAMES),
    color: 'bg-violet-500/10 text-violet-500',
  },
  ...TOOL_CATEGORIES.map((cat) => ({
    id: cat.id,
    name: cat.name,
    filterKey: cat.filterKey,
    tools: resolveToolsByNames(cat.toolNames),
    color: cat.color,
  })),
];

const FILTER_CHIPS = [
  { label: 'All Tools', value: 'all' },
  { label: '📄 PDF & Documents', value: 'document' },
  { label: '🖼 Image & Media', value: 'image' },
  { label: '💰 Finance & Taxes', value: 'finance' },
  { label: '🛠 Daily Utilities', value: 'utility' },
  { label: '🤖 Content & Writing', value: 'content' },
  { label: '👨‍💻 Developer Tools', value: 'developer' },
  { label: '🎓 Student Tools', value: 'student' },
  { label: '📊 Business & Legal', value: 'business' },
];

const BANNER_LINKS = [
  'https://www.hostinger.com/in?REFERRALCODE=fixbro',
  'https://www.hostinger.com/in?REFERRALCODE=fixbro',
  'https://www.hostinger.com/in?REFERRALCODE=fixbro',
  'https://play.google.com/store/apps/details?id=com.fixbro.newtalent&hl=en_IN',
  'https://play.google.com/store/apps/details?id=com.fixbro.newfriend&hl=en_IN',
  'https://fixbro.in',
  'https://play.google.com/store/apps/details?id=com.fixbro.invoicebro&hl=en_IN',
  'https://play.google.com/store/apps/details?id=com.fixbro.chat&hl=en_IN',
  'https://www.hostinger.com/in?REFERRALCODE=fixbro',
  
];

export function HomeToolsClient() {
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const savedScrollY = sessionStorage.getItem('home-scroll-y');
    if (savedScrollY) {
      const scrollPos = parseInt(savedScrollY, 10);
      if (!isNaN(scrollPos) && scrollPos > 0) {
        const timer = setTimeout(() => {
          window.scrollTo({ top: scrollPos, behavior: 'instant' as ScrollBehavior });
        }, 150);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      sessionStorage.setItem('home-scroll-y', String(window.scrollY));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const visibleCategories = homeCategorySections
    .map((category) => ({
      ...category,
      tools: category.tools.filter(() => filter === 'all' || category.filterKey === filter),
    }))
    .filter((category) => category.tools.length > 0);

  return (
    <>
      <header className="mb-10 text-center">
        <h1 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
          {SITE_CONFIG.name} — {tools.length}+ Free Online Web Tools
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-muted-foreground">
          Fast, free, privacy-first PDF converters, AI video watermark remover, neural text-to-speech, image compressors, developer helpers, and finance calculators running directly in your browser.
        </p>
      </header>

      {/* Filter chips */}
      <div className="flex flex-row md:flex-wrap flex-nowrap justify-start md:justify-center gap-2 mb-10 pb-4 border-b overflow-x-auto md:overflow-x-visible [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden w-full px-2">
        {FILTER_CHIPS.map((chip) => (
          <Button
            key={chip.value}
            variant={filter === chip.value ? 'default' : 'outline'}
            onClick={() => setFilter(chip.value)}
            className="rounded-full font-bold text-xs px-4 h-9 shrink-0"
          >
            {chip.label}
          </Button>
        ))}
      </div>

      <AdPlacement position="top" />

      <div className="space-y-12">
        {visibleCategories.map((category, index) => {
          const bannerIndex = index % BANNER_LINKS.length;
          const bannerLink = BANNER_LINKS[bannerIndex];
          return (
            <section
              key={category.id}
              id={category.id}
              className="scroll-mt-20 animate-in fade-in duration-500 space-y-6"
            >
              <h2 className="font-headline text-2xl font-bold tracking-tight md:text-3xl mb-4">
                {category.name}
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {category.tools.map((tool) => (
                  <ToolCard
                    key={tool.href}
                    title={tool.title}
                    description={tool.description}
                    href={tool.href}
                    Icon={tool.Icon}
                    color={category.color}
                  />
                ))}
              </div>

              {process.env.NEXT_PUBLIC_SHOW_BANNERS === 'true' && (
                <div className="relative w-full h-[180px] sm:h-[250px] md:h-[300px] lg:h-[400px] xl:h-[450px] mt-6 rounded-2xl overflow-hidden border border-primary/10 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.005]">
                  <span className="absolute top-3 left-3 z-10 px-2 py-0.5 rounded bg-black/60 backdrop-blur-sm text-white text-[9px] font-black tracking-widest uppercase select-none pointer-events-none">
                    Ad
                  </span>
                  <a href={bannerLink} target="_blank" rel="noopener noreferrer" className="block w-full h-full">
                    <img
                      src={`/banners/${bannerIndex + 1}.png`}
                      alt="FixBro Promotion"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </a>
                </div>
              )}
            </section>
          );
        })}
      </div>

      <HostingPromo />
      <AdPlacement position="bottom" />
      <ScrollToTop />
    </>
  );
}
