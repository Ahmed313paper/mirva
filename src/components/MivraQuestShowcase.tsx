import React, {useEffect, useRef, useState} from 'react';
import {Download, Sparkles, X} from 'lucide-react';
import type {Locale, ThemeMode} from '../config/i18n';
import {useReveal} from '../hooks/useReveal';
import {
  generateRecoloredPortrait,
  getCachedRecoloredPortrait,
} from '../utils/recolorPortrait';

export const MIVRA_QUEST_URL = 'https://mirvax-quest.vercel.app';
export const MIVRA_QUEST_APK_URL =
  'https://github.com/Ahmed313paper/project/releases/download/v1.8/MIVRA.Quest.apk';

interface MivraQuestShowcaseProps {
  locale: Locale;
  theme: ThemeMode;
}

interface CastMember {
  id: 'dot' | 'miv' | 'rafif' | 'mero' | 'king-null';
  portraitSrc: string;
  targetHex?: string;
  nameAr: string;
  nameEn: string;
  roleAr: string;
  roleEn: string;
  bioAr: string;
  bioEn: string;
  cardClass: string;
  portraitBorderClass: string;
  titleClass: string;
  subtitleClass: string;
  cornerGlowStyle: React.CSSProperties;
}

const HERO_CAST: readonly CastMember[] = [
  {
    id: 'dot',
    portraitSrc: '/char-dot.png',
    nameAr: 'دوت — Dot',
    nameEn: 'Dot — دوت',
    roleAr: 'الصفحة النقية',
    roleEn: 'The Blank Page',
    bioAr:
      'كائن عادي بلا قدرة فطرية؛ نجا وحده من نبضة سلاح الدماء لأنه «النقطة العمياء» التي لا يرصدها السلاح، فانطلق برفقة أرواح أصدقائه لتحرير العالم.',
    bioEn:
      "An ordinary traveler with no innate power; the sole survivor of the Blood Weapon's blind spot, setting out with his friends' spirits to restore the world.",
    cardClass:
      'border-slate-300/90 bg-gradient-to-br from-slate-100/90 via-white to-slate-50 hover:border-slate-500 hover:shadow-[0_10px_28px_-12px_rgba(15,23,42,0.18)] dark:border-zinc-200/30 dark:from-white/[0.08] dark:via-[#0B0E12] dark:to-[#080A0D] dark:hover:border-white/60 dark:hover:shadow-[0_14px_34px_-12px_rgba(255,255,255,0.22)]',
    portraitBorderClass: 'border-slate-300 dark:border-zinc-200/45',
    titleClass: 'text-slate-950 dark:text-white',
    subtitleClass: 'text-slate-600 dark:text-[#E4E4E7]',
    cornerGlowStyle: {
      background:
        'radial-gradient(circle at 100% 0%, rgba(228,228,231,0.14), transparent 62%)',
    },
  },
  {
    id: 'miv',
    portraitSrc: '/char-miv.png',
    nameAr: 'مِيف — Miv',
    nameEn: 'Miv — مِيف',
    roleAr: 'روح الورقة والدرع',
    roleEn: 'Spirit of the Leaf Shield',
    bioAr:
      'الورقة المنقسمة الوفية؛ يحيط دوت بدرع زمردي يحميه من الضرر والأشواك، ويجذب بكسلات ميرفا القريبة في طريقه.',
    bioEn:
      'The loyal split-leaf spirit; envelops Dot in an emerald shield that blocks hazards and magnetizes nearby MIVRA pixels.',
    cardClass:
      'border-[#00B87C]/30 bg-gradient-to-br from-[#00B87C]/[0.09] via-white to-emerald-50/40 hover:border-[#00B87C]/65 hover:shadow-[0_12px_30px_-12px_rgba(0,184,124,0.28)] dark:border-[#00B87C]/30 dark:from-[#00B87C]/[0.12] dark:via-[#08100E] dark:to-[#060908] dark:hover:border-[#00B87C]/65 dark:hover:shadow-[0_14px_34px_-12px_rgba(0,184,124,0.34)]',
    portraitBorderClass: 'border-[#00B87C]/55',
    titleClass: 'text-[#0F172A] dark:text-[#F8FAFC]',
    subtitleClass: 'text-[#047857] dark:text-[#34D399]',
    cornerGlowStyle: {
      background:
        'radial-gradient(circle at 100% 0%, rgba(0,184,124,0.18), transparent 62%)',
    },
  },
  {
    id: 'rafif',
    portraitSrc: '/char-rafif.png',
    targetHex: '#FFB800',
    nameAr: 'رَفيف — Rafif',
    nameEn: 'Rafif — رَفيف',
    roleAr: 'روح التحليق والرياح',
    roleEn: 'Spirit of Origami Flight',
    bioAr:
      'طائر الأوريغامي الرشيق؛ يندفع لحمل دوت في تحليق وانزلاق هوائي متحكَّم به لتجاوز الهاويات الواسعة وأشعة الليزر.',
    bioEn:
      'The agile origami bird; swoops in to carry Dot in controlled aerial flight across wide chasms and crimson lasers.',
    cardClass:
      'border-[#FFB800]/35 bg-gradient-to-br from-[#FFB800]/[0.10] via-white to-amber-50/40 hover:border-[#FFB800]/75 hover:shadow-[0_12px_30px_-12px_rgba(255,184,0,0.28)] dark:border-[#FFB800]/35 dark:from-[#FFB800]/[0.12] dark:via-[#110E06] dark:to-[#090805] dark:hover:border-[#FFB800]/70 dark:hover:shadow-[0_14px_34px_-12px_rgba(255,184,0,0.32)]',
    portraitBorderClass: 'border-[#FFB800]/60',
    titleClass: 'text-[#0F172A] dark:text-[#F8FAFC]',
    subtitleClass: 'text-[#B45309] dark:text-[#FFD447]',
    cornerGlowStyle: {
      background:
        'radial-gradient(circle at 100% 0%, rgba(255,184,0,0.18), transparent 62%)',
    },
  },
  {
    id: 'mero',
    portraitSrc: '/char-mero.png',
    targetHex: '#2563EB',
    nameAr: 'مِيرو — Mero',
    nameEn: 'Mero — مِيرو',
    roleAr: 'روح القفزة والصدمة',
    roleEn: 'Spirit of Leap & Shockwave',
    bioAr:
      'الرفيق النشيط ذو أذني الأوراق؛ يمنح دوت قفزة فائقة مشحونة تُطلق عند الهبوط موجة صدمة تذهل الأعداء وتحطّم الحواجز المتصدّعة.',
    bioEn:
      'The energetic leaf-eared companion; grants Dot a charged super leap that unleashes a shockwave on landing to stun foes and shatter cracked barriers.',
    cardClass:
      'border-[#2563EB]/35 bg-gradient-to-br from-[#2563EB]/[0.09] via-white to-blue-50/40 hover:border-[#2563EB]/75 hover:shadow-[0_12px_30px_-12px_rgba(37,99,235,0.28)] dark:border-[#2563EB]/35 dark:from-[#2563EB]/[0.14] dark:via-[#070C15] dark:to-[#06080D] dark:hover:border-[#60A5FA]/70 dark:hover:shadow-[0_14px_34px_-12px_rgba(37,99,235,0.36)]',
    portraitBorderClass: 'border-[#2563EB]/60 dark:border-[#60A5FA]/55',
    titleClass: 'text-[#0F172A] dark:text-[#F8FAFC]',
    subtitleClass: 'text-[#1D4ED8] dark:text-[#60A5FA]',
    cornerGlowStyle: {
      background:
        'radial-gradient(circle at 100% 0%, rgba(37,99,235,0.20), transparent 62%)',
    },
  },
];

const KING_NULL_MEMBER: CastMember = {
  id: 'king-null',
  portraitSrc: '/char-null.png',
  nameAr: 'الملك نيل — King Null',
  nameEn: 'King Null — الملك نيل',
  roleAr: 'سيّد العدم 404',
  roleEn: 'Lord of the 404 Void',
  bioAr:
    'حاكم الفساد الذي اقتلع البارتكل الأرجواني لتشغيل «سلاح الدماء»، فأسر الرفاق الثلاثة ولوّث العوالم الأربعة بفراغه المشوّه.',
  bioEn:
    'The tyrant who tore out the Purple Particle to fuel the Blood Weapon, capturing the three friends and corrupting all four worlds.',
  cardClass:
    'border-[#FF1E42]/35 bg-gradient-to-br from-[#FF1E42]/[0.10] via-white to-rose-50/30 hover:border-[#FF1E42]/70 hover:shadow-[0_14px_34px_-12px_rgba(255,30,66,0.28)] dark:border-[#FF1E42]/35 dark:from-[#FF1E42]/[0.14] dark:via-[#11070A] dark:to-[#080507] dark:hover:border-[#FF1E42]/70 dark:hover:shadow-[0_16px_38px_-12px_rgba(255,30,66,0.35)]',
  portraitBorderClass: 'border-[#FF1E42]/55',
  titleClass: 'text-[#0F172A] dark:text-[#F8FAFC]',
  subtitleClass: 'text-[#E60026] dark:text-[#FF4D6A]',
  cornerGlowStyle: {
    background:
      'radial-gradient(circle at 100% 0%, rgba(255,30,66,0.22), transparent 60%)',
  },
};

const MivraQuestIconSvg: React.FC<{className?: string}> = ({className = 'h-14 w-14'}) => (
  <div
    className={`shrink-0 overflow-hidden rounded-2xl bg-[#00B87C] p-0 shadow-[0_0_24px_rgba(0,184,124,0.32)] ${className}`}
  >
    <img
      src="/mivra-quest-icon.png"
      alt="MIVRA Quest"
      className="h-full w-full object-cover"
      loading="lazy"
      decoding="async"
    />
  </div>
);

interface RecoloredPortraitProps {
  src: string;
  alt: string;
  targetHex?: string;
}

const RecoloredPortrait: React.FC<RecoloredPortraitProps> = ({src, alt, targetHex}) => {
  const [resolvedSrc, setResolvedSrc] = useState<string>(() => {
    if (!targetHex) return src;
    return getCachedRecoloredPortrait(src, targetHex) ?? src;
  });

  useEffect(() => {
    if (!targetHex) {
      setResolvedSrc(src);
      return;
    }

    const cached = getCachedRecoloredPortrait(src, targetHex);
    if (cached) {
      setResolvedSrc(cached);
      return;
    }

    let cancelled = false;
    generateRecoloredPortrait(src, targetHex).then((dataUrl) => {
      if (!cancelled) {
        setResolvedSrc(dataUrl);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [src, targetHex]);

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      data-recolored={targetHex ? 'true' : 'false'}
      data-target-hex={targetHex ?? ''}
      className="h-full w-full object-cover"
      loading="eager"
      decoding="async"
    />
  );
};

const DotSilverPortraitSvg: React.FC<{alt: string}> = ({alt}) => (
  <svg
    viewBox="0 0 200 200"
    className="h-full w-full"
    role="img"
    aria-label={alt}
    data-portrait-mode="dot-silver-purple"
  >
    <defs>
      <radialGradient id="dotBackdropGlow" cx="45%" cy="50%" r="55%">
        <stop offset="0%" stopColor="rgba(228, 228, 231, 0.14)" />
        <stop offset="100%" stopColor="rgba(5, 5, 7, 0)" />
      </radialGradient>
      <radialGradient id="dotPurpleAura" cx="76%" cy="54%" r="28%">
        <stop offset="0%" stopColor="rgba(168, 85, 247, 0.28)" />
        <stop offset="100%" stopColor="rgba(5, 5, 7, 0)" />
      </radialGradient>
    </defs>

    {/* Pure Dark Obsidian Portrait Frame (#050507) */}
    <rect width="200" height="200" fill="#050507" />
    <rect width="200" height="200" fill="url(#dotBackdropGlow)" />
    <rect width="200" height="200" fill="url(#dotPurpleAura)" />

    {/* Stubby Silver-White Feet */}
    <path
      d="M 65 154 C 67 169 77 175 84 171 C 87 169 85 160 82 153 Z"
      fill="#E4E4E7"
    />
    <path
      d="M 96 154 C 101 171 112 178 119 173 C 122 170 121 159 117 151 Z"
      fill="#CBD5E1"
    />

    {/* Flowing Wavy Silver-White Scarf breaking into stepped pixels */}
    <path
      d="M 105 113 C 122 103 139 116 158 106 L 158 113 L 151 113 L 151 120 L 160 120 L 160 127 C 142 135 127 121 104 126 Z"
      fill="#E4E4E7"
    />
    <path
      d="M 105 113 C 122 103 139 116 158 106 L 158 111 C 140 120 123 108 105 118 Z"
      fill="#FFFFFF"
    />

    {/* Chibi Torso, Dangling Left Arm & Pixelated Right Cloak Edge */}
    <path
      d="M 62 117 C 51 128 48 142 54 146 C 58 148 63 141 65 135 C 66 151 74 162 91 161 C 103 160 112 159 122 159 L 136 159 L 136 151 L 129 151 L 129 144 L 143 144 L 143 136 L 136 136 L 149 129 C 139 117 124 111 106 112 Z"
      fill="#FFFFFF"
    />
    {/* Subtle Silver Shading along Right Side of Cloak */}
    <path
      d="M 90 114 C 98 130 101 146 104 160 L 122 159 L 136 159 L 136 151 L 129 151 L 129 144 L 143 144 L 143 136 L 136 136 L 149 129 C 139 117 124 111 106 112 Z"
      fill="#E4E4E7"
    />

    {/* Curved Tucked Right Arm Stroke (#64748B — Zero Green) */}
    <path
      d="M 111 122 C 95 126 92 142 106 141 C 113 140 117 136 120 131"
      fill="none"
      stroke="#64748B"
      strokeWidth="3.8"
      strokeLinecap="round"
    />

    {/* Pointed Curved Leaf Hood (Pure White with subtle Silver Right Contour) */}
    <path
      d="M 70 114 C 48 101 44 69 65 49 C 82 34 109 31 127 20 C 119 37 121 53 127 69 C 131 84 127 101 114 113 C 118 117 119 121 116 124 C 101 126 90 128 84 132 C 69 126 59 119 54 113 C 58 110 64 112 70 114 Z"
      fill="#FFFFFF"
    />
    <path
      d="M 127 20 C 115 41 112 58 117 76 C 121 90 117 103 108 114 L 114 113 C 127 101 131 84 127 69 C 121 53 119 37 127 20 Z"
      fill="#E4E4E7"
    />

    {/* Crisp Silver-Slate V-Shaped Collar Cutout Line (#64748B — Zero Green) */}
    <path
      d="M 55 113 C 68 121 78 126 84 130 C 95 124 108 119 117 114"
      fill="none"
      stroke="#64748B"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Inverted-Teardrop Pure-Black Face Cavity */}
    <path
      d="M 88 55 C 64 62 56 81 61 98 C 65 112 76 119 88 119 C 100 119 111 112 115 98 C 120 81 112 62 88 55 Z"
      fill="#000000"
    />

    {/* Two Prominent Pure-White Vertically-Rounded Square Eyes */}
    <rect x="70" y="79" width="12.5" height="16.5" rx="4.2" fill="#FFFFFF" />
    <rect x="93" y="79" width="12.5" height="16.5" rx="4.2" fill="#FFFFFF" />

    {/* White & Silver Accent Pixels (Detached from Scarf & Cloak) */}
    <rect x="148" y="96" width="6.5" height="6.5" rx="1" fill="#FFFFFF" />
    <rect x="157" y="88" width="5.5" height="5.5" rx="1" fill="#CBD5E1" />
    <rect x="149" y="139" width="6.5" height="6.5" rx="1" fill="#E4E4E7" />
    <rect x="159" y="148" width="5" height="5" rx="0.8" fill="#FFFFFF" />
    <rect x="144" y="154" width="5.5" height="5.5" rx="0.8" fill="#CBD5E1" />

    {/* 7 Glowing Purple Square Pixels (#A855F7, #C084FC, #9333EA) */}
    <rect x="165" y="103" width="7.5" height="7.5" rx="1.2" fill="#A855F7" />
    <rect x="174" y="94" width="5.5" height="5.5" rx="1" fill="#C084FC" />
    <rect x="163" y="116" width="6.5" height="6.5" rx="1" fill="#9333EA" />
    <rect x="175" y="112" width="5.5" height="5.5" rx="1" fill="#A855F7" />
    <rect x="170" y="126" width="5" height="5" rx="0.8" fill="#C084FC" />
    <rect x="155" y="128" width="4.5" height="4.5" rx="0.8" fill="#A855F7" />
    <rect x="166" y="139" width="4.5" height="4.5" rx="0.8" fill="#9333EA" />
  </svg>
);

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  depth: number;
  color: string;
  alpha: number;
}

export const MivraQuestShowcase: React.FC<MivraQuestShowcaseProps> = ({
  locale,
  theme,
}) => {
  const isRtl = locale === 'ar';
  const isDark = theme === 'dark';
  const {ref: sectionRef, visible} = useReveal<HTMLElement>();

  const arenaRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5});

  const [loreOpen, setLoreOpen] = useState(false);

  // Close Lore Modal cleanly with Escape & lock body scroll when open
  useEffect(() => {
    if (!loreOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLoreOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [loreOpen]);

  // Lightweight HTML5 Canvas Arena Backdrop (paused outside viewport via IntersectionObserver)
  useEffect(() => {
    const container = arenaRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let inView = false;
    let particles: Particle[] = [];

    const colors = ['#00B87C', '#A855F7', '#FFFFFF', '#00B87C', '#A855F7'];

    const rebuildParticles = () => {
      const count = width < 640 ? 22 : 34;
      particles = Array.from({length: count}, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -0.18 - Math.random() * 0.25,
        size: 2.5 + Math.random() * 4.5,
        depth: 0.4 + Math.random() * 0.9,
        color: colors[i % colors.length],
        alpha: 0.25 + Math.random() * 0.55,
      }));
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      rebuildParticles();
    };

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.001;
      const p = pointerRef.current;
      p.x += (p.targetX - p.x) * 0.06;
      p.y += (p.targetY - p.y) * 0.06;
      const offsetX = (p.x - 0.5) * 18;
      const offsetY = (p.y - 0.5) * 12;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // 1. Diagonal Atmospheric Rift (Obsidian-Crimson top-left <-> Deep Emerald Sanctuary bottom-right)
      const crimsonGrad = ctx.createRadialGradient(
        width * 0.14 + offsetX * 0.4,
        height * 0.16 + offsetY * 0.4,
        10,
        width * 0.14,
        height * 0.16,
        width * 0.58
      );
      crimsonGrad.addColorStop(0, isDark ? 'rgba(255, 30, 66, 0.16)' : 'rgba(255, 30, 66, 0.08)');
      crimsonGrad.addColorStop(0.55, isDark ? 'rgba(168, 85, 247, 0.08)' : 'rgba(168, 85, 247, 0.05)');
      crimsonGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = crimsonGrad;
      ctx.fillRect(0, 0, width, height);

      const emeraldGrad = ctx.createRadialGradient(
        width * 0.86 - offsetX * 0.5,
        height * 0.84 - offsetY * 0.5,
        12,
        width * 0.86,
        height * 0.84,
        width * 0.62
      );
      emeraldGrad.addColorStop(0, isDark ? 'rgba(0, 184, 124, 0.22)' : 'rgba(0, 184, 124, 0.12)');
      emeraldGrad.addColorStop(0.6, isDark ? 'rgba(0, 184, 124, 0.07)' : 'rgba(0, 184, 124, 0.04)');
      emeraldGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = emeraldGrad;
      ctx.fillRect(0, 0, width, height);

      // Diagonal energy split line across arena
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, height * 0.78 + offsetY * 0.25);
      ctx.lineTo(width, height * 0.22 - offsetY * 0.25);
      const splitGrad = ctx.createLinearGradient(0, height * 0.78, width, height * 0.22);
      splitGrad.addColorStop(0, 'rgba(255, 30, 66, 0.22)');
      splitGrad.addColorStop(0.5, 'rgba(168, 85, 247, 0.34)');
      splitGrad.addColorStop(1, 'rgba(0, 184, 124, 0.28)');
      ctx.strokeStyle = splitGrad;
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.restore();

      // 2. Floating Square Particles (Emerald, White, Purple) with parallax
      for (const pt of particles) {
        if (!reducedMotion) {
          pt.x += pt.vx;
          pt.y += pt.vy;
          if (pt.y < -12) pt.y = height + 10;
          if (pt.x < -12) pt.x = width + 10;
          if (pt.x > width + 12) pt.x = -10;
        }
        const px = pt.x + offsetX * pt.depth;
        const py = pt.y + offsetY * pt.depth;
        ctx.save();
        ctx.globalAlpha = pt.color === '#FFFFFF' && !isDark ? pt.alpha * 0.45 : pt.alpha;
        if (pt.color === '#A855F7') {
          ctx.fillStyle = 'rgba(168, 85, 247, 0.28)';
          ctx.fillRect(px - 2, py - 2, pt.size + 4, pt.size + 4);
        }
        ctx.fillStyle = pt.color;
        ctx.fillRect(px, py, pt.size, pt.size);
        ctx.restore();
      }

      // 3. Authentic Procedural 2D Chibi Dot on an Angled Emerald Ledge + Split-Leaf Miv Orb
      const stageX = width >= 960
        ? (isRtl ? width * 0.22 : width * 0.78)
        : width * 0.5;
      const stageY = width >= 960 ? height * 0.67 : height * 0.89;
      const dotScale = width >= 960 ? 1.15 : 0.88;

      ctx.save();
      ctx.translate(stageX - offsetX * 0.4, stageY - offsetY * 0.3);
      ctx.scale(dotScale, dotScale);

      // Soft ambient stage aura behind Dot
      const stageAura = ctx.createRadialGradient(0, -26, 6, 0, -26, 82);
      stageAura.addColorStop(0, isDark ? 'rgba(0, 184, 124, 0.25)' : 'rgba(0, 184, 124, 0.16)');
      stageAura.addColorStop(1, 'rgba(0, 184, 124, 0)');
      ctx.fillStyle = stageAura;
      ctx.beginPath();
      ctx.arc(0, -26, 82, 0, Math.PI * 2);
      ctx.fill();

      // Angled Emerald Ledge
      ctx.beginPath();
      ctx.moveTo(-82, 12);
      ctx.lineTo(78, -5);
      ctx.lineTo(90, 15);
      ctx.lineTo(-72, 30);
      ctx.closePath();
      const ledgeGrad = ctx.createLinearGradient(-80, 10, 84, 10);
      ledgeGrad.addColorStop(0, 'rgba(0, 184, 124, 0.16)');
      ledgeGrad.addColorStop(0.5, 'rgba(0, 184, 124, 0.44)');
      ledgeGrad.addColorStop(1, 'rgba(168, 85, 247, 0.26)');
      ctx.fillStyle = ledgeGrad;
      ctx.fill();
      ctx.strokeStyle = '#00B87C';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-82, 12);
      ctx.lineTo(78, -5);
      ctx.stroke();

      // Ground Dot's feet cleanly onto the sloped ledge (surface at x=0 is y≈3.5, slope ≈ -0.106 rad)
      ctx.save();
      ctx.translate(0, 2);
      ctx.rotate(-0.08);

      const silhouetteOutline = isDark ? 'rgba(0, 184, 124, 0.32)' : 'rgba(15, 23, 42, 0.22)';
      const lineAccent = isDark ? '#00B87C' : '#059669';

      // Soft dark contact shadow under Dot's two stubby feet
      ctx.fillStyle = isDark ? 'rgba(0, 0, 0, 0.55)' : 'rgba(15, 23, 42, 0.22)';
      ctx.beginPath();
      ctx.ellipse(-1, 1.5, 19, 4.2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Two small stubby pure-white feet grounded on the emerald platform
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = silhouetteOutline;
      ctx.lineWidth = isDark ? 0.9 : 1.3;
      ctx.beginPath();
      // Left stubby foot
      ctx.moveTo(-14, -7);
      ctx.quadraticCurveTo(-11, 2, -6.5, 1.5);
      ctx.quadraticCurveTo(-4.5, 0.5, -5.5, -5.5);
      // Right stubby foot
      ctx.moveTo(0, -6);
      ctx.quadraticCurveTo(3.5, 2.5, 7.8, 2);
      ctx.quadraticCurveTo(10.5, 0.5, 9.5, -6.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Subtle idle breathing bob (1.5px) on upper body, hood, arms & scarf while feet remain grounded
      const bob = reducedMotion ? 0 : Math.sin(t * 2.2) * 1.5;
      ctx.save();
      ctx.translate(0, bob);

      // Animated Flowing Wavy Scarf (multi-point Bézier ribbon, zero stiff horizontal bars)
      const w1 = reducedMotion ? 0 : Math.sin(t * 3.8) * 3.2;
      const w2 = reducedMotion ? 0 : Math.cos(t * 4.9 - 0.8) * 2.6;
      const w3 = reducedMotion ? 0 : Math.sin(t * 5.6 - 1.5) * 2.2;

      ctx.beginPath();
      ctx.moveTo(10, -24);
      ctx.bezierCurveTo(22, -28 + w1 * 0.5, 34, -20 + w2, 47 + w3 * 0.4, -25 + w1);
      // Stepped pixel-notched scarf tip
      ctx.lineTo(49, -22 + w1);
      ctx.lineTo(45, -22 + w1);
      ctx.lineTo(45, -18.5 + w1);
      ctx.lineTo(49.5, -18.5 + w1);
      ctx.lineTo(48, -14.5 + w2 * 0.8);
      ctx.bezierCurveTo(35, -11 + w2, 24, -18 + w1 * 0.4, 9, -18);
      ctx.closePath();
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = silhouetteOutline;
      ctx.lineWidth = isDark ? 0.8 : 1.2;
      ctx.stroke();

      // Full Cute Chibi Body + Dangling Left Arm + Pixelated Right Cloak Hem
      ctx.beginPath();
      // Left dangling arm
      ctx.moveTo(-16, -24);
      ctx.bezierCurveTo(-22, -18, -24, -12, -20.5, -10);
      ctx.bezierCurveTo(-18.5, -9.5, -16.5, -13, -15.5, -16.5);
      // Rounded lower chibi torso connecting smoothly above feet
      ctx.bezierCurveTo(-15, -8, -11, -3, -2, -3.5);
      ctx.quadraticCurveTo(6, -3.8, 12, -4.5);
      // Stepped pixel notches along lower-right trailing edge of white cloak
      ctx.lineTo(22, -4.5);
      ctx.lineTo(22, -7.8);
      ctx.lineTo(18.5, -7.8);
      ctx.lineTo(18.5, -11.2);
      ctx.lineTo(25.5, -11.2);
      ctx.lineTo(25.5, -14.8);
      ctx.lineTo(22.2, -14.8);
      ctx.lineTo(29, -18.5);
      ctx.quadraticCurveTo(23, -23.5, 13, -25);
      ctx.lineTo(-16, -24);
      ctx.closePath();
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = silhouetteOutline;
      ctx.lineWidth = isDark ? 0.9 : 1.25;
      ctx.stroke();

      // Curved emerald tucked right arm stroke (matching reference illustration)
      ctx.beginPath();
      ctx.moveTo(14.5, -20.5);
      ctx.bezierCurveTo(6, -18.5, 4.5, -10.5, 11.5, -11.5);
      ctx.quadraticCurveTo(15.5, -12.2, 17, -15.5);
      ctx.strokeStyle = lineAccent;
      ctx.lineWidth = 2.0;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Pointed Curved Leaf Hood (pure white sweeping up to sharp curved tip at top-right)
      ctx.beginPath();
      ctx.moveTo(-11, -24.5);
      ctx.bezierCurveTo(-24, -31, -26, -49, -14, -58);
      ctx.bezierCurveTo(-5, -64, 9, -66, 17, -71.5);
      ctx.bezierCurveTo(13, -63, 14, -55, 17, -47);
      ctx.bezierCurveTo(19, -40, 17.5, -31, 11, -25.5);
      // Wrapped collar base dipping into slight neck contour
      ctx.bezierCurveTo(13, -23.5, 14.5, -22, 14, -20.5);
      ctx.quadraticCurveTo(4, -19, -2.5, -17.5);
      ctx.quadraticCurveTo(-11, -20, -16.5, -23.5);
      ctx.quadraticCurveTo(-15, -25.5, -11, -24.5);
      ctx.closePath();
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = silhouetteOutline;
      ctx.lineWidth = isDark ? 0.9 : 1.25;
      ctx.stroke();

      // Crisp emerald V-shaped collar cutout line separating neck-wrap from torso
      ctx.beginPath();
      ctx.moveTo(-15.5, -23.5);
      ctx.quadraticCurveTo(-8, -19.5, -2.5, -17.2);
      ctx.quadraticCurveTo(5, -20.2, 13.5, -23.2);
      ctx.strokeStyle = lineAccent;
      ctx.lineWidth = 2.1;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();

      // Large Inverted-Teardrop Pure-Black Face Opening
      ctx.beginPath();
      ctx.moveTo(-2, -55.5);
      ctx.bezierCurveTo(-13.5, -52, -18, -43, -15.5, -35);
      ctx.bezierCurveTo(-13.5, -28.5, -7.5, -25.5, -2, -25.5);
      ctx.bezierCurveTo(4, -25.5, 10, -28.5, 11.8, -35);
      ctx.bezierCurveTo(14, -43, 9.5, -52, -2, -55.5);
      ctx.closePath();
      ctx.fillStyle = '#000000';
      ctx.fill();

      // Two Prominent Pure-White Vertically-Rounded Square Eyes with smooth 3.5s blink
      const blinkCycle = t % 3.6;
      const isBlinking = !reducedMotion && blinkCycle > 3.44;
      const eyeH = isBlinking ? 1.4 : 7.8;
      const eyeY = isBlinking ? -38.5 : -42;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(-10.2, eyeY, 5.8, eyeH, isBlinking ? 0.7 : 2.1);
      ctx.roundRect(0.6, eyeY, 5.8, eyeH, isBlinking ? 0.7 : 2.1);
      ctx.fill();

      // Drifting Square Pixels from Cloak Hem & Wavy Scarf (pure white + 4 glowing purple pixels)
      const cloakPixels = [
        {bx: 28, by: -12, s: 3.4, speed: 1.9, phase: 0.2},
        {bx: 34, by: -8, s: 2.8, speed: 2.3, phase: 1.4},
        {bx: 24, by: -5, s: 2.6, speed: 1.7, phase: 2.6},
        {bx: 39, by: -15, s: 2.2, speed: 2.1, phase: 3.5},
      ];
      for (const px of cloakPixels) {
        const drift = reducedMotion ? 0 : ((t * px.speed + px.phase) % 1);
        const dx = px.bx + drift * 7;
        const dy = px.by - drift * 4;
        ctx.save();
        ctx.globalAlpha = reducedMotion ? 0.85 : Math.sin(drift * Math.PI) * 0.95;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(dx, dy, px.s, px.s);
        ctx.restore();
      }

      const scarfWhitePixels = [
        {bx: 47, by: -29, s: 3.4, phase: 0.3},
        {bx: 52, by: -33, s: 2.7, phase: 1.6},
        {bx: 53, by: -22, s: 2.6, phase: 2.8},
      ];
      for (const sp of scarfWhitePixels) {
        const drift = reducedMotion ? 0 : ((t * 1.3 + sp.phase) % 1);
        ctx.save();
        ctx.globalAlpha = reducedMotion ? 0.9 : 0.35 + Math.sin(drift * Math.PI) * 0.65;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(sp.bx + drift * 5, sp.by + w1 * 0.6 - drift * 5, sp.s, sp.s);
        ctx.restore();
      }

      // 4 Glowing Purple Square Pixels (#A855F7) near upper-right scarf edge
      const purplePixels = [
        {bx: 54, by: -26, s: 3.8, phase: 0.0},
        {bx: 59, by: -31, s: 3.0, phase: 0.9},
        {bx: 57, by: -20, s: 3.3, phase: 1.8},
        {bx: 63, by: -25, s: 2.5, phase: 2.5},
      ];
      for (const pp of purplePixels) {
        const drift = reducedMotion ? 0 : ((t * 1.15 + pp.phase) % 1);
        const px = pp.bx + drift * 6;
        const py = pp.by + w2 * 0.5 - drift * 6;
        ctx.save();
        ctx.globalAlpha = reducedMotion ? 0.95 : 0.4 + Math.sin(drift * Math.PI) * 0.6;
        ctx.fillStyle = 'rgba(168, 85, 247, 0.32)';
        ctx.fillRect(px - 2, py - 2, pp.s + 4, pp.s + 4);
        ctx.fillStyle = '#A855F7';
        ctx.fillRect(px, py, pp.s, pp.s);
        ctx.restore();
      }

      ctx.restore(); // end upper-body bob
      ctx.restore(); // end sloped ground alignment

      // Floating Split-Leaf Miv Orb (white left half, #00B87C right half, curved white stem)
      const orbX = -46;
      const orbY = -52 + (reducedMotion ? 0 : Math.sin(t * 2.8 + 1.1) * 4.5);
      ctx.save();
      ctx.translate(orbX, orbY);
      ctx.fillStyle = 'rgba(0, 184, 124, 0.26)';
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.fill();
      // White curved stem at bottom-left
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-6, 5);
      ctx.quadraticCurveTo(-9, 8.5, -11.5, 10.5);
      ctx.stroke();
      // White left leaf half
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(7, -8.5);
      ctx.quadraticCurveTo(-7.5, -6.5, -8, 6.5);
      ctx.quadraticCurveTo(2.5, 4.5, 7, -8.5);
      ctx.fill();
      // Emerald right leaf half
      ctx.fillStyle = '#00B87C';
      ctx.beginPath();
      ctx.moveTo(7, -8.5);
      ctx.quadraticCurveTo(8.5, 3.5, -4, 7.5);
      ctx.quadraticCurveTo(3.5, 1.5, 7, -8.5);
      ctx.fill();
      ctx.restore();

      ctx.restore();
    };

    const tick = (timeMs: number) => {
      if (!inView) {
        rafId = 0;
        return;
      }
      drawFrame(timeMs);
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        inView = Boolean(entry?.isIntersecting);
        if (inView) {
          drawFrame(performance.now());
          if (!reducedMotion && !rafId) {
            rafId = window.requestAnimationFrame(tick);
          }
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      {threshold: 0.05}
    );

    resize();
    observer.observe(container);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            resize();
            if (inView) drawFrame(performance.now());
          })
        : null;
    resizeObserver?.observe(container);

    return () => {
      observer.disconnect();
      resizeObserver?.disconnect();
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isDark, isRtl]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerRef.current.targetX = (e.clientX - rect.left) / rect.width;
    pointerRef.current.targetY = (e.clientY - rect.top) / rect.height;
  };

  const handlePointerLeave = () => {
    pointerRef.current.targetX = 0.5;
    pointerRef.current.targetY = 0.5;
  };

  const specs = isRtl
    ? [
        '4 عوالم • 32 مرحلة وزعماء',
        'قدرات الأرواح وتطهير البارتكل',
        '3 مستويات صعوبة + ساحة الزعماء',
        'لمس • كيبورد • يد تحكم',
      ]
    : [
        '4 Worlds • 32 Stages & Bosses',
        'Spirit Abilities & Pixel Rewrite',
        '3 Difficulties + Boss Rush',
        'Touch • Keyboard • Gamepad',
      ];

  return (
    <>
      {/* 1. Signature Diagonal Pixel Rift Divider (Productivity -> Interactive Worlds) */}
      <div
        aria-hidden="true"
        className="relative overflow-hidden border-t border-slate-900/10 bg-[#FAFAFA] py-8 sm:py-10 dark:border-white/[0.06] dark:bg-[#050708]"
      >
        <div className="mivra-safe-container relative mx-auto flex max-w-6xl items-center justify-center lg:px-8">
          <div className="relative h-6 w-full overflow-hidden">
            <svg
              viewBox="0 0 1200 24"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <defs>
                <linearGradient id="mivraRiftStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(0, 184, 124, 0)" />
                  <stop offset="30%" stopColor="rgba(0, 184, 124, 0.55)" />
                  <stop offset="50%" stopColor="rgba(168, 85, 247, 0.85)" />
                  <stop offset="70%" stopColor="rgba(0, 184, 124, 0.55)" />
                  <stop offset="100%" stopColor="rgba(0, 184, 124, 0)" />
                </linearGradient>
              </defs>
              <path
                d="M0 18 L520 18 L575 6 L625 18 L1200 18"
                fill="none"
                stroke="url(#mivraRiftStroke)"
                strokeWidth="1.4"
              />
            </svg>
            {/* Drifting micro-pixels along the rift center */}
            <span className="absolute start-[44%] top-1.5 h-1.5 w-1.5 bg-[#00B87C]" />
            <span className="absolute start-[48%] top-3.5 h-2 w-2 bg-[#A855F7] shadow-[0_0_8px_#A855F7]" />
            <span className="absolute start-[52%] top-1 h-1.5 w-1.5 bg-[#00B87C]" />
            <span className="absolute start-[55%] top-3 h-1.5 w-1.5 bg-[#A855F7]" />
          </div>
        </div>
      </div>

      {/* 2. Isolated Interactive Gaming Showcase Section */}
      <section
        id="mivra-quest"
        ref={sectionRef}
        className="scroll-mt-20 py-14 sm:py-20"
      >
        <div className="mivra-safe-container mx-auto max-w-6xl lg:px-8">
          {/* Section Header */}
          <div
            className="mivra-reveal mb-8 max-w-2xl sm:mb-10"
            data-visible={visible ? 'true' : 'false'}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#A855F7]/40 bg-gradient-to-r from-[#00B87C]/10 via-[#A855F7]/10 to-[#00B87C]/10 px-3.5 py-1 text-xs font-semibold text-[#7E22CE] shadow-[0_0_18px_rgba(168,85,247,0.16)] dark:border-[#A855F7]/45 dark:text-[#E9D5FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7] shadow-[0_0_8px_#A855F7]" />
              <span>
                {isRtl
                  ? 'تجربة تفاعلية مستقلة'
                  : 'Independent Interactive Experience'}
              </span>
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
              {isRtl ? 'ألعاب ميرفا' : 'MIVRA Play'}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-[#94A3B8]">
              {isRtl
                ? 'مساحة معزولة مخصّصة للعب والخيال — خارج حدود أدوات العمل، لكن بنفس نقاء وهوية ميرفا.'
                : 'An isolated realm dedicated to play and imagination — beyond work tools, crafted with the same pure MIVRA identity.'}
            </p>
          </div>

          {/* Heroic Isolated Feature Arena Card */}
          <article
            ref={arenaRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            data-visible={visible ? 'true' : 'false'}
            data-testid="mivra-quest-card"
            className="mivra-reveal relative overflow-hidden rounded-3xl border border-[#A855F7]/30 bg-white/95 shadow-[0_18px_55px_-22px_rgba(168,85,247,0.28)] backdrop-blur-md transition-colors duration-200 hover:border-[#00B87C]/50 dark:border-[#A855F7]/35 dark:bg-[#080B0E]/92 dark:shadow-[0_24px_65px_-24px_rgba(0,184,124,0.26)] dark:hover:border-[#00B87C]/55"
          >
            {/* Dual-Energy Top Hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-[#FF1E42]/60 via-[#A855F7] to-[#00B87C]"
            />

            {/* Live Lightweight HTML5 Canvas Stage Backdrop */}
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            />

            {/* Main Responsive Arena Grid */}
            <div className="relative z-10 grid grid-cols-1 items-center gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:gap-10 lg:p-11">
              {/* Primary Content Column (7 cols on lg so canvas silhouette has clear dedicated visual stage on remaining 5 cols) */}
              <div className="flex flex-col gap-6 lg:col-span-7">
                {/* Icon + Badges + Title */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <MivraQuestIconSvg className="h-16 w-16" />

                  <div className="min-w-0">
                    {/* Badges */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-[#00B87C]/35 bg-[#00B87C]/10 px-2.5 py-0.5 font-semibold text-[#047857] dark:text-[#34D399]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#00B87C]" />
                        <span>
                          {isRtl ? 'متاح الآن · V1.0' : 'Live Now · V1.0'}
                        </span>
                      </span>

                      <span className="inline-flex items-center rounded-md border border-[#A855F7]/35 bg-[#A855F7]/12 px-2.5 py-0.5 font-semibold text-[#7E22CE] dark:text-[#D8B4FE]">
                        {isRtl ? 'منصّات وفيزياء 2D' : '2D Physics Platformer'}
                      </span>

                      <span className="inline-flex items-center rounded-md border border-slate-900/10 bg-slate-100/80 px-2.5 py-0.5 text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-[#94A3B8]">
                        {isRtl ? 'لعب أفقي · بدون إنترنت' : 'Landscape • 100% Offline'}
                      </span>
                    </div>

                    <h3 className="font-latin mt-2.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
                      MIVRA Quest
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
                  {isRtl
                    ? 'مغامرة منصّات هندسية مستوحاة من ألعاب الإندي؛ انطلق بشخصية «دوت» برفقة أرواح أصدقائه لاستعادة البارتكل الأرجواني وتطهير العوالم الأربعة من فساد الملك نيل — تعمل بالكامل داخل المتصفح وبلا إنترنت.'
                    : "A handcrafted 2D Indie physics-platformer; guide Dot alongside his friends' spirits to reclaim the Purple Particle and restore four corrupted worlds from King Null — 100% offline in your browser."}
                </p>

                {/* 4 Distinct Gaming Spec Pills */}
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {specs.map((spec) => (
                    <li
                      key={spec}
                      className="rounded-lg border border-slate-900/10 bg-white/75 px-3 py-2 text-center text-xs font-medium text-slate-800 backdrop-blur-sm dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200"
                    >
                      {spec}
                    </li>
                  ))}
                </ul>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={MIVRA_QUEST_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="mivra-quest-play"
                    className="group relative inline-flex min-h-[46px] items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#00B87C] via-[#10B981] to-[#A855F7] px-6 py-2.5 text-sm font-bold text-white shadow-[0_8px_24px_-6px_rgba(168,85,247,0.45)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_12px_30px_-6px_rgba(0,184,124,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#080B0E]"
                  >
                    {/* Subtle hover pixel burst */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-1 end-3 h-2 w-2 bg-white/70 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:translate-y-1 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-1 start-3 h-2 w-2 bg-[#E9D5FF] opacity-0 transition-all duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                    />
                    <span>{isRtl ? 'العب الآن ◀' : 'Play Now ▶'}</span>
                  </a>

                  <a
                    href={MIVRA_QUEST_APK_URL}
                    download="MIVRA.Quest.apk"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="mivra-quest-download-apk"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#00B87C]/40 bg-[#00B87C]/10 px-5 py-2.5 text-sm font-semibold text-[#047857] backdrop-blur-sm transition-all duration-150 hover:border-[#00B87C]/70 hover:bg-[#00B87C]/18 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B87C] dark:border-[#00B87C]/45 dark:bg-[#00B87C]/14 dark:text-[#34D399] dark:hover:border-[#00B87C]/75 dark:hover:bg-[#00B87C]/22"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {isRtl
                        ? 'تحميل اللعبة — Android APK'
                        : 'Download Game — Android APK'}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setLoreOpen(true)}
                    data-testid="mivra-quest-lore-btn"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-900/15 bg-white/80 px-5 py-2.5 text-sm font-semibold text-[#0F172A] backdrop-blur-sm transition-colors duration-150 hover:border-[#A855F7]/50 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-[#F8FAFC] dark:hover:border-[#A855F7]/60 dark:hover:bg-white/[0.08]"
                  >
                    <Sparkles className="h-4 w-4 text-[#A855F7]" aria-hidden="true" />
                    <span>
                      {isRtl ? 'قصة العالم والشخصيات' : 'Lore & Characters'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Dedicated Canvas Visual Stage Spacer so Dot Silhouette + Miv Orb + Ledge Stay Unobstructed */}
              <div
                aria-hidden="true"
                className="pointer-events-none min-h-[155px] lg:col-span-5 lg:min-h-[260px]"
              />
            </div>
          </article>
        </div>
      </section>

      {/* 3. Upgraded Lore & Characters Modal */}
      {loreOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mivra-quest-lore-title"
          data-testid="mivra-quest-lore-modal"
        >
          <div
            onClick={() => setLoreOpen(false)}
            className="fixed inset-0 bg-black/80"
          />

          <div className="relative z-10 flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#A855F7]/35 bg-[#FAFAFA] shadow-2xl dark:border-[#A855F7]/40 dark:bg-[#090D10]">
            {/* Modal Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-slate-900/10 px-5 py-4 sm:px-6 dark:border-white/[0.08]">
              <div className="flex items-center gap-3">
                <MivraQuestIconSvg className="h-9 w-9 rounded-xl" />
                <div>
                  <h3
                    id="mivra-quest-lore-title"
                    className="text-base font-bold text-[#0F172A] sm:text-lg dark:text-[#F8FAFC]"
                  >
                    {isRtl
                      ? 'قصة العالم والشخصيات — MIVRA Quest'
                      : 'Lore & Characters — MIVRA Quest'}
                  </h3>
                  <p className="text-xs text-[#7E22CE] dark:text-[#D8B4FE]">
                    {isRtl
                      ? 'البارتكل الأرجواني والعوالم الأربعة'
                      : 'The Purple Particle & Four Corrupted Realms'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setLoreOpen(false)}
                aria-label={isRtl ? 'إغلاق' : 'Close'}
                data-testid="mivra-quest-lore-close"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-900/10 bg-white text-[#0F172A] transition-colors hover:border-[#A855F7]/50 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-[#F8FAFC]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 py-5 sm:px-6">
              {/* Concise 3-line story teaser */}
              <p className="rounded-xl border border-[#A855F7]/25 bg-gradient-to-r from-[#00B87C]/8 via-[#A855F7]/8 to-transparent p-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {isRtl
                  ? 'حين اقتلع الملك نيل البارتكل الأرجواني لتشغيل «سلاح الدماء»، غرقَت العوالم الأربعة في الفساد وأُسر الرفاق الثلاثة. نجا دوت وحده بصفته «النقطة العمياء»، وانطلق برفقة أرواح أصدقائه مِيف ورَفيف ومِيرو لإعادة كتابة البكسلات وتطهير كل عالم.'
                  : 'When King Null tore out the Purple Particle to power the Blood Weapon, the four realms sank into corruption and the three friends were captured. Only Dot survived as the Blind Spot, setting out with Miv, Rafif, and Mero to rewrite broken pixels and purify every world.'}
              </p>

              {/* Symmetrical 2x2 Grid for the 4 Heroes + Full-Width King Null Antagonist Banner */}
              <div
                className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2"
                data-testid="mivra-quest-cast-grid"
              >
                {HERO_CAST.map((member) => (
                  <article
                    key={member.id}
                    data-cast-id={member.id}
                    className={`relative flex items-start gap-3.5 overflow-hidden rounded-xl border p-3.5 transition-all duration-200 ${member.cardClass}`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={member.cornerGlowStyle}
                    />
                    <div
                      className={`relative z-10 h-16 w-16 shrink-0 overflow-hidden rounded-xl border bg-[#050507] sm:h-20 sm:w-20 ${member.portraitBorderClass}`}
                    >
                      {member.id === 'dot' ? (
                        <DotSilverPortraitSvg
                          alt={isRtl ? member.nameAr : member.nameEn}
                        />
                      ) : (
                        <RecoloredPortrait
                          src={member.portraitSrc}
                          alt={isRtl ? member.nameAr : member.nameEn}
                          targetHex={member.targetHex}
                        />
                      )}
                    </div>
                    <div className="relative z-10 min-w-0 flex-1">
                      <h4 className={`text-sm font-bold sm:text-base ${member.titleClass}`}>
                        {isRtl ? member.nameAr : member.nameEn}
                      </h4>
                      <span className={`mt-0.5 block text-xs font-semibold ${member.subtitleClass}`}>
                        {isRtl ? member.roleAr : member.roleEn}
                      </span>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300/90">
                        {isRtl ? member.bioAr : member.bioEn}
                      </p>
                    </div>
                  </article>
                ))}

                {/* Subtle 404 Divider */}
                <div
                  aria-hidden="true"
                  className="col-span-1 flex items-center gap-3 pt-1 md:col-span-2"
                >
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#FF1E42]/45 to-[#FF1E42]/20" />
                  <span className="font-latin rounded-md border border-[#FF1E42]/35 bg-[#FF1E42]/10 px-2.5 py-0.5 text-[11px] font-bold tracking-widest text-[#E60026] dark:text-[#FF4D6A]">
                    404 // {isRtl ? 'العدو الرئيسي' : 'FINAL ANTAGONIST'}
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#FF1E42]/45 to-[#FF1E42]/20" />
                </div>

                {/* Full-Width Final Antagonist Banner Card (King Null) */}
                <article
                  data-cast-id={KING_NULL_MEMBER.id}
                  className={`relative col-span-1 flex items-center gap-4 overflow-hidden rounded-xl border p-4 transition-all duration-200 md:col-span-2 ${KING_NULL_MEMBER.cardClass}`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={KING_NULL_MEMBER.cornerGlowStyle}
                  />
                  <div
                    className={`relative z-10 h-16 w-16 shrink-0 overflow-hidden rounded-xl border bg-[#050507] sm:h-20 sm:w-20 ${KING_NULL_MEMBER.portraitBorderClass}`}
                  >
                    <RecoloredPortrait
                      src={KING_NULL_MEMBER.portraitSrc}
                      alt={isRtl ? KING_NULL_MEMBER.nameAr : KING_NULL_MEMBER.nameEn}
                    />
                  </div>
                  <div className="relative z-10 min-w-0 flex-1">
                    <h4 className={`text-sm font-bold sm:text-base ${KING_NULL_MEMBER.titleClass}`}>
                      {isRtl ? KING_NULL_MEMBER.nameAr : KING_NULL_MEMBER.nameEn}
                    </h4>
                    <span
                      className={`mt-0.5 block text-xs font-semibold ${KING_NULL_MEMBER.subtitleClass}`}
                    >
                      {isRtl ? KING_NULL_MEMBER.roleAr : KING_NULL_MEMBER.roleEn}
                    </span>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13px] dark:text-slate-300/90">
                      {isRtl ? KING_NULL_MEMBER.bioAr : KING_NULL_MEMBER.bioEn}
                    </p>
                  </div>
                </article>
              </div>
            </div>

            {/* Pinned Bottom Action Bar */}
            <div className="flex shrink-0 items-center justify-end gap-3 border-t border-slate-900/10 bg-[#FAFAFA]/95 px-5 py-3.5 sm:px-6 dark:border-white/[0.08] dark:bg-[#090D10]/95">
              <button
                type="button"
                onClick={() => setLoreOpen(false)}
                className="min-h-[40px] rounded-xl border border-slate-900/10 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-white/10 dark:text-[#94A3B8] dark:hover:bg-white/[0.05]"
              >
                {isRtl ? 'إغلاق' : 'Close'}
              </button>
              <a
                href={MIVRA_QUEST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-gradient-to-r from-[#00B87C] to-[#A855F7] px-5 py-2 text-xs font-bold text-white shadow-sm hover:opacity-95"
              >
                {isRtl ? 'العب الآن ◀' : 'Play Now ▶'}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
