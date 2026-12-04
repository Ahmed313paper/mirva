export type AppStatus = 'live' | 'coming_soon';

export interface EcosystemAppConfig {
  id: 'ahmeds-paper' | 'qalami' | 'tayf' | 'miqyas';
  nameEn: string;
  nameAr: string;
  status: AppStatus;
  version: string;
  accent: string;
  accentHover?: string;
  accentSoft: string;
  url: string;
  fallbackUrl?: string;
  iconSrc?: string;
  iconFallbackSrc?: string;
  hasApkDownload?: boolean;
  releaseKeywords?: string[];
}

export interface SocialLinkConfig {
  id: 'instagram' | 'telegram' | 'github';
  labelEn: string;
  labelAr: string;
  url: string;
}

export const ECOSYSTEM_CONFIG = {
  brand: {
    nameEn: 'MIVRA',
    nameAr: 'ميرفا',
    accent: '#10B981',
    accentHover: '#059669',
    accentGlow: 'rgba(16, 185, 129, 0.14)',
    logoSrc: '/mivra-logo.png',
  },
  contact: {
    email: 'dae55ser@gmail.com',
  },
  releases: {
    apiUrl: 'https://api.github.com/repos/Ahmed313paper/mivra-releases/releases',
    fallbackPageUrl: 'https://github.com/Ahmed313paper/mivra-releases/releases',
  },
  apps: [
    {
      id: 'ahmeds-paper',
      nameEn: "Ahmed's Paper",
      nameAr: 'أحمد بيبر',
      status: 'live',
      version: 'V3.2',
      accent: '#E60026',
      accentSoft: 'rgba(230, 0, 38, 0.14)',
      url: 'https://ahmed-paper.vercel.app/',
      fallbackUrl: 'https://ahmed-paper.vercel.app/',
      iconSrc: '/ahmed-paper-icon.png',
      iconFallbackSrc: '/ahmed-paper-icon.png',
    },
    {
      id: 'qalami',
      nameEn: 'Qalami',
      nameAr: 'قلمي',
      status: 'live',
      version: 'V1.0',
      accent: '#2563EB',
      accentSoft: 'rgba(37, 99, 235, 0.14)',
      url: 'https://qalamy.vercel.app',
      fallbackUrl: 'https://qalamy.vercel.app',
      iconSrc: '/qalami-icon.png',
      iconFallbackSrc: '/qalami-icon.png',
    },
    {
      id: 'tayf',
      nameEn: 'Tayf',
      nameAr: 'طَيف',
      status: 'live',
      version: 'V1.0',
      accent: '#FFB800',
      accentSoft: 'rgba(255, 184, 0, 0.14)',
      url: 'https://tayf-seven.vercel.app/',
      fallbackUrl: 'https://tayf-seven.vercel.app/',
      iconSrc: '/tayf-icon.png',
      iconFallbackSrc: '/tayf-icon.png',
    },
    {
      id: 'miqyas',
      nameEn: 'Miqyas',
      nameAr: 'مِقياس',
      status: 'live',
      version: 'V1.2',
      accent: '#7C3AED',
      accentHover: '#8B5CF6',
      accentSoft: 'rgba(124, 58, 237, 0.16)',
      url: 'https://miqyasx.vercel.app/',
      fallbackUrl: 'https://miqyasx.vercel.app/',
      iconSrc: '/assets/aistudio/1796414593440.jpg_b1753725.jpeg',
      iconFallbackSrc: '/assets/aistudio/1796414593440.jpg_b1753725.jpeg',
      releaseKeywords: ['miqyas', 'مقياس'],
    },
  ] satisfies EcosystemAppConfig[],
  socialLinks: [
    {
      id: 'instagram',
      labelEn: 'Instagram',
      labelAr: 'إنستغرام',
      url: '[ضع_رابط_التواصل_هنا]',
    },
    {
      id: 'telegram',
      labelEn: 'Telegram',
      labelAr: 'تيليغرام',
      url: '[ضع_رابط_التواصل_هنا]',
    },
    {
      id: 'github',
      labelEn: 'GitHub',
      labelAr: 'غيت هب',
      url: '[ضع_رابط_التواصل_هنا]',
    },
  ] satisfies SocialLinkConfig[],
} as const;
