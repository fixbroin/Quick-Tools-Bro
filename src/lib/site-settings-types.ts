export interface AdPlacementSlotConfig {
  slot: string;
  fbPlacementId: string;
  customHtml: string;
}

export interface SiteSettings {
  ads: {
    enabled: boolean;
    showDemo: boolean;
    provider: 'adsense' | 'facebook' | 'custom' | 'none';
    adsensePubId: string;
    placements: {
      top: AdPlacementSlotConfig;
      bottom: AdPlacementSlotConfig;
      inline: AdPlacementSlotConfig;
    };
  };
  banners: {
    enabled: boolean;
    placement: 'both' | 'home' | 'tools';
    rotationMode: 'sequential' | 'random' | 'fixed';
    fixedBannerId: number | null;
    heightPreset: 'compact' | 'standard' | 'large';
    showAdBadge: boolean;
    openInNewTab: boolean;
  };
  downloadAd: {
    enabled: boolean;
    mode: 'custom' | 'adsense';
    type: 'image' | 'video';
    fileUrl: string;
    linkUrl: string;
    duration: number;
    skipAfter: number;
  };
  affiliates: {
    showHostingPromo: boolean;
    hostingUrl: string;
    vpnUrl: string;
    hostingBadgeText: string;
    hostingTitle: string;
    hostingDescription: string;
    hostingButtonText: string;
  };
  analytics: {
    gaId: string;
    clarityId: string;
    gscVerificationId: string;
  };
  seo: {
    siteTitle: string;
    siteDescription: string;
    siteKeywords: string;
    twitterHandle: string;
  };
}

export interface PromoBannerItem {
  id: number;
  title: string;
  imageUrl: string;
  linkUrl: string;
  targetScope: 'both' | 'home' | 'tools';
  sortOrder: number;
  isActive: boolean;
  clicks: number;
}

export interface PublicSitePayload {
  settings: SiteSettings;
  banners: PromoBannerItem[];
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  ads: {
    enabled: false,
    showDemo: false,
    provider: 'none',
    adsensePubId: 'ca-pub-0000000000000000',
    placements: {
      top: {
        slot: '0000000000',
        fbPlacementId: '000000000000000_000000000000000',
        customHtml:
          '<a href="https://usebro.in/contact" target="_blank" rel="noopener noreferrer" style="display:block;width:100%;max-width:728px;margin:0 auto;"><div style="background:linear-gradient(135deg,#29ABE2 0%,#1b75bc 100%);color:white;padding:20px;border-radius:12px;text-align:center;font-family:sans-serif;"><h3>ADVERTISE WITH USEBRO</h3><p>Reach thousands of web developers daily. Click here to sponsor this slot.</p></div></a>',
      },
      bottom: {
        slot: '1111111111',
        fbPlacementId: '111111111111111_111111111111111',
        customHtml:
          '<a href="https://usebro.in/contact" target="_blank" rel="noopener noreferrer" style="display:block;width:100%;max-width:728px;margin:0 auto;"><div style="background:#1e293b;color:#94a3b8;padding:15px;border-radius:12px;text-align:center;border:1px dashed #334155;font-family:sans-serif;"><p>Sponsored Link Ad Space. Contact sup@usebro.in to place your banner.</p></div></a>',
      },
      inline: {
        slot: '2222222222',
        fbPlacementId: '222222222222222_222222222222222',
        customHtml:
          '<a href="https://usebro.in/contact" target="_blank" rel="noopener noreferrer" style="display:block;width:100%;max-width:300px;margin:0 auto;"><div style="background:#f8fafc;border:1px solid #e2e8f0;color:#64748b;padding:15px;border-radius:8px;text-align:center;font-family:sans-serif;"><span style="font-size:8px;font-weight:bold;text-transform:uppercase;color:#94a3b8;letter-spacing:1px;display:block;margin-bottom:5px;">Sponsor</span><p style="margin:0;font-size:12px;font-weight:bold;color:#334155;">Host Your Website on Hostinger</p><p style="margin:5px 0 0 0;font-size:10px;color:#64748b;">Get 80% off premium hosting plans + free domain. Reliable & ultra-fast.</p></div></a>',
      },
    },
  },
  banners: {
    enabled: true,
    placement: 'both',
    rotationMode: 'sequential',
    fixedBannerId: null,
    heightPreset: 'standard',
    showAdBadge: true,
    openInNewTab: true,
  },
  downloadAd: {
    enabled: false,
    mode: 'custom',
    type: 'video',
    fileUrl: '/ads/bottom-1.mp4',
    linkUrl: 'https://fixbro.in/?utm_source=usebro&utm_medium=download_ad&utm_campaign=left_ad',
    duration: 10,
    skipAfter: 5,
  },
  affiliates: {
    showHostingPromo: true,
    hostingUrl: 'https://www.hostinger.com/in?REFERRALCODE=fixbro',
    vpnUrl: 'https://nordvpn.com',
    hostingBadgeText: '80% Off Deal',
    hostingTitle: 'Need Ultra-Fast Web Hosting for Your Website?',
    hostingDescription:
      'Get a free domain, unlimited SSL certificates, and 24/7 support via our exclusive Hostinger partner referral link.',
    hostingButtonText: 'Claim Discount Deal',
  },
  analytics: {
    gaId: '',
    clarityId: 'tb2fkr70df',
    gscVerificationId: 'google-site-verification=YVDR-NysHZ_2QX9cpFSNrYeG26bmj_R1VLS-y2iABOk',
  },
  seo: {
    siteTitle:
      'UseBro - Free Online Web Tools: PDF to JPG, Gold Price Today, Passport Photo Maker, Image Compressor',
    siteDescription:
      'UseBro.in offers 96+ free, fast, privacy-first online tools that run directly in your browser. Convert PDF to JPG, remove video watermarks, generate AI Text-to-Speech MP3, compress images, check live gold rates, and more with zero signups.',
    siteKeywords:
      'free online tools, pdf to jpg converter, ai video watermark remover, text to speech online, gold price today, passport photo maker, image compressor, gst calculator, bmi calculator, usebro tools',
    twitterHandle: '@UseBro',
  },
};

export const DEFAULT_PROMO_BANNERS: Omit<PromoBannerItem, 'id' | 'clicks'>[] = [
  {
    title: 'InvoiceBro App Promo',
    imageUrl: '/banners/1.png',
    linkUrl: 'https://play.google.com/store/apps/details?id=com.fixbro.invoicebro&hl=en_IN',
    targetScope: 'both',
    sortOrder: 1,
    isActive: true,
  },
  {
    title: 'BroBookMe Platform',
    imageUrl: '/banners/2.png',
    linkUrl: 'https://brobookme.com',
    targetScope: 'both',
    sortOrder: 2,
    isActive: true,
  },
  {
    title: 'NewTalent App Promo',
    imageUrl: '/banners/3.png',
    linkUrl: 'https://play.google.com/store/apps/details?id=com.fixbro.newtalent&hl=en_IN',
    targetScope: 'both',
    sortOrder: 3,
    isActive: true,
  },
  {
    title: 'FixBro Chat App',
    imageUrl: '/banners/4.png',
    linkUrl: 'https://play.google.com/store/apps/details?id=com.fixbro.chat&hl=en_IN',
    targetScope: 'both',
    sortOrder: 4,
    isActive: true,
  },
  {
    title: 'NewFriend Social App',
    imageUrl: '/banners/5.png',
    linkUrl: 'https://play.google.com/store/apps/details?id=com.fixbro.newfriend&hl=en_IN',
    targetScope: 'both',
    sortOrder: 5,
    isActive: true,
  },
  {
    title: 'FixBro Official Website',
    imageUrl: '/banners/6.png',
    linkUrl: 'https://fixbro.in',
    targetScope: 'both',
    sortOrder: 6,
    isActive: true,
  },
];

export function mergeSiteSettings(partial?: Partial<SiteSettings> | null): SiteSettings {
  const input = partial || {};
  return {
    ads: {
      ...DEFAULT_SITE_SETTINGS.ads,
      ...(input.ads || {}),
      placements: {
        top: {
          ...DEFAULT_SITE_SETTINGS.ads.placements.top,
          ...(input.ads?.placements?.top || {}),
        },
        bottom: {
          ...DEFAULT_SITE_SETTINGS.ads.placements.bottom,
          ...(input.ads?.placements?.bottom || {}),
        },
        inline: {
          ...DEFAULT_SITE_SETTINGS.ads.placements.inline,
          ...(input.ads?.placements?.inline || {}),
        },
      },
    },
    banners: {
      ...DEFAULT_SITE_SETTINGS.banners,
      ...(input.banners || {}),
    },
    downloadAd: {
      ...DEFAULT_SITE_SETTINGS.downloadAd,
      ...(input.downloadAd || {}),
      duration: Math.max(
        1,
        Number(input.downloadAd?.duration ?? DEFAULT_SITE_SETTINGS.downloadAd.duration) || 10
      ),
      skipAfter: Math.max(
        0,
        Number(input.downloadAd?.skipAfter ?? DEFAULT_SITE_SETTINGS.downloadAd.skipAfter) || 0
      ),
    },
    affiliates: {
      ...DEFAULT_SITE_SETTINGS.affiliates,
      ...(input.affiliates || {}),
    },
    analytics: {
      ...DEFAULT_SITE_SETTINGS.analytics,
      ...(input.analytics || {}),
    },
    seo: {
      ...DEFAULT_SITE_SETTINGS.seo,
      ...(input.seo || {}),
    },
  };
}
