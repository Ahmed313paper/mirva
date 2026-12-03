export type AppStatus = 'live' | 'coming_soon';

export interface EcosystemAppConfig {
  id: 'ahmeds-paper' | 'qalami';
  nameEn: string;
  nameAr: string;
  status: AppStatus;
  version: string;
  accent: string;
  accentSoft: string;
  url: string;
  fallbackUrl?: string;
  iconSrc?: string;
  iconFallbackSrc?: string;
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
  apps: [
    {
      id: 'ahmeds-paper',
      nameEn: "Ahmed's Paper",
      nameAr: 'أحمد بيبر',
      status: 'live',
      version: 'V3.1',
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
