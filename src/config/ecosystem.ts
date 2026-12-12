export type AppStatus = 'live' | 'coming_soon';

export interface EcosystemAppConfig {
  id: 'ahmeds-paper' | 'qalami' | 'tayf' | 'miqyas' | 'nasag' | 'muhawwil' | 'dirham' | 'zimam' | 'mada';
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
    nameEn: 'MIRVA',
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
    {
      id: 'nasag',
      nameEn: 'Nasag',
      nameAr: 'نسق',
      status: 'live',
      version: 'V1.0',
      accent: '#EA288C',
      accentHover: '#D61F7C',
      accentSoft: 'rgba(234, 40, 140, 0.14)',
      url: 'https://nasag-iota.vercel.app/',
      fallbackUrl: 'https://nasag-iota.vercel.app/',
      iconSrc: '/assets/aistudio/1796421126804.jpg_5bfb077f.jpeg',
      iconFallbackSrc: '/assets/aistudio/1796421126804.jpg_5bfb077f.jpeg',
    },
    {
      id: 'muhawwil',
      nameEn: 'Muhawwil',
      nameAr: 'محول',
      status: 'live',
      version: 'V1.0',
      accent: '#5B6472',
      accentHover: '#6B7585',
      accentSoft: 'rgba(91, 100, 114, 0.16)',
      url: 'https://mhawwel.vercel.app/',
      fallbackUrl: 'https://mhawwel.vercel.app/',
      iconSrc: '/assets/aistudio/1796938876492_d22f548f.jpg',
      iconFallbackSrc: '/assets/aistudio/1796938876492_d22f548f.jpg',
    },
    {
      id: 'dirham',
      nameEn: 'Dirham',
      nameAr: 'درهم',
      status: 'live',
      version: 'V1.0',
      accent: '#52270A',
      accentHover: '#66320F',
      accentSoft: 'rgba(124, 63, 24, 0.20)',
      url: 'https://dirham-sand.vercel.app/',
      fallbackUrl: 'https://dirham-sand.vercel.app/',
      iconSrc: '/assets/aistudio/1796931154945_c7f1bf42.jpg',
      iconFallbackSrc: '/assets/aistudio/1796931154945_c7f1bf42.jpg',
    },
    {
      id: 'zimam',
      nameEn: 'Zimam',
      nameAr: 'زمام',
      status: 'live',
      version: 'V1.0',
      accent: '#EB530A',
      accentHover: '#D44908',
      accentSoft: 'rgba(235, 83, 10, 0.16)',
      url: 'https://zimam-psi.vercel.app/',
      fallbackUrl: 'https://zimam-psi.vercel.app/',
      iconSrc: '/assets/aistudio/1796986487498_636e102a.jpg',
      iconFallbackSrc: '/assets/aistudio/1796986487498_636e102a.jpg',
    },
    {
      id: 'mada',
      nameEn: 'Mada',
      nameAr: 'مدى',
      status: 'live',
      version: 'V1.0',
      accent: '#048A55',
      accentHover: '#037347',
      accentSoft: 'rgba(4, 138, 85, 0.16)',
      url: 'https://mada-six.vercel.app/',
      fallbackUrl: 'https://mada-six.vercel.app/',
      iconSrc: '/assets/aistudio/1797015156976_9c213c7b.jpg',
      iconFallbackSrc: '/assets/aistudio/1797015156976_9c213c7b.jpg',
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
