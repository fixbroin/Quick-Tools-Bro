'use client';

import { useState, useEffect, useMemo } from 'react';
import { useSiteSettings } from '@/context/SiteSettingsContext';

interface PromoBannerProps {
  context?: 'home' | 'tools';
  categoryIndex?: number;
}

const HEIGHT_CLASSES = {
  compact: 'h-[140px] sm:h-[180px] md:h-[220px]',
  standard: 'h-[180px] sm:h-[250px] md:h-[300px] lg:h-[380px] xl:h-[420px]',
  large: 'h-[220px] sm:h-[300px] md:h-[380px] lg:h-[460px] xl:h-[520px]',
} as const;

export function PromoBanner({ context = 'tools', categoryIndex }: PromoBannerProps) {
  const { settings, banners } = useSiteSettings();
  const bannerCfg = settings.banners;
  const [randomIdx, setRandomIdx] = useState<number | null>(null);

  const eligibleBanners = useMemo(() => {
    return banners.filter(
      (b) => b.isActive && (b.targetScope === 'both' || b.targetScope === context)
    );
  }, [banners, context]);

  useEffect(() => {
    if (!bannerCfg.enabled || eligibleBanners.length === 0) return;
    if (bannerCfg.rotationMode === 'random') {
      setRandomIdx(Math.floor(Math.random() * eligibleBanners.length));
    } else {
      setRandomIdx(0);
    }
  }, [bannerCfg.enabled, bannerCfg.rotationMode, eligibleBanners.length]);

  if (!bannerCfg.enabled) return null;
  if (bannerCfg.placement !== 'both' && bannerCfg.placement !== context) return null;
  if (eligibleBanners.length === 0) return null;

  let chosenBanner = eligibleBanners[0];
  if (bannerCfg.rotationMode === 'fixed' && bannerCfg.fixedBannerId) {
    chosenBanner =
      eligibleBanners.find((b) => b.id === bannerCfg.fixedBannerId) || eligibleBanners[0];
  } else if (bannerCfg.rotationMode === 'sequential') {
    const idx = typeof categoryIndex === 'number' ? categoryIndex : 0;
    chosenBanner = eligibleBanners[idx % eligibleBanners.length];
  } else if (bannerCfg.rotationMode === 'random') {
    if (randomIdx === null) {
      return (
        <div
          className={`relative w-full ${HEIGHT_CLASSES[bannerCfg.heightPreset]} mt-6 rounded-2xl bg-muted animate-pulse border border-primary/5`}
        />
      );
    }
    chosenBanner = eligibleBanners[randomIdx % eligibleBanners.length];
  }

  const handleClick = () => {
    try {
      const body = JSON.stringify({ id: chosenBanner.id });
      if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
        const blob = new Blob([body], { type: 'application/json' });
        navigator.sendBeacon('/api/banners/click', blob);
      } else {
        fetch('/api/banners/click', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body,
          keepalive: true,
        }).catch(() => {});
      }
    } catch {
      // ignore analytics errors
    }
  };

  return (
    <div
      className={`relative w-full ${HEIGHT_CLASSES[bannerCfg.heightPreset]} mt-6 rounded-2xl overflow-hidden border border-primary/10 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.005]`}
    >
      {bannerCfg.showAdBadge && (
        <span className="absolute top-3 left-3 z-10 px-2 py-0.5 rounded bg-black/60 backdrop-blur-sm text-white text-[9px] font-black tracking-widest uppercase select-none pointer-events-none">
          Ad
        </span>
      )}
      <a
        href={chosenBanner.linkUrl}
        target={bannerCfg.openInNewTab ? '_blank' : undefined}
        rel={bannerCfg.openInNewTab ? 'noopener noreferrer' : undefined}
        onClick={handleClick}
        className="block w-full h-full"
      >
        <img
          src={chosenBanner.imageUrl}
          alt={chosenBanner.title || 'Promotional Banner'}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </a>
    </div>
  );
}
