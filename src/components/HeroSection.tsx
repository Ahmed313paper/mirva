import React from 'react';
import {ArrowDown} from 'lucide-react';
import type {TranslationDictionary} from '../config/i18n';

interface HeroSectionProps {
  copy: TranslationDictionary;
  onNavigateSection: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  copy,
  onNavigateSection,
}) => {
  return (
    <section
      id="home"
      className="mivra-hero-stage relative flex w-full items-center justify-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Architectural Grid Layer */}
      <div
        className="mivra-arch-grid pointer-events-none absolute inset-0 opacity-90"
        aria-hidden="true"
      />

      {/* Centered Emerald Ambient Glow (pure CSS radial gradient) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 54% at 50% 42%, rgba(16, 185, 129, 0.14), transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="mivra-safe-container relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center lg:px-8">
        {/* Minimal Eyebrow */}
        <p className="mb-5 text-xs font-semibold tracking-wide text-[#059669] sm:text-sm dark:text-[#10B981]">
          {copy.hero.eyebrow}
        </p>

        {/* Primary Display Headline */}
        <h1
          className="max-w-3xl text-balance font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]"
          style={{
            fontSize: 'clamp(1.75rem, 4.4vw, 3.85rem)',
            lineHeight: 1.2,
          }}
        >
          {copy.hero.headline}
        </h1>

        {/* Concise Subtitle */}
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:mt-6 sm:text-lg dark:text-[#94A3B8]">
          {copy.hero.subtitle}
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-9 sm:gap-3.5">
          <button
            type="button"
            onClick={() => onNavigateSection('apps')}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#10B981] px-6 py-3 text-sm font-semibold text-[#050708] transition-colors duration-150 hover:bg-[#059669] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA] dark:focus-visible:ring-offset-[#050708]"
          >
            <span>{copy.hero.primaryCta}</span>
            <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('philosophy')}
            className="inline-flex min-h-[46px] items-center justify-center whitespace-nowrap rounded-xl border border-slate-900/12 bg-white px-6 py-3 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#10B981]/50 hover:text-[#059669] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] dark:border-white/12 dark:bg-[#0B0F10] dark:text-[#F8FAFC] dark:hover:border-[#10B981]/50 dark:hover:text-[#10B981]"
          >
            {copy.hero.secondaryCta}
          </button>
        </div>
      </div>
    </section>
  );
};
