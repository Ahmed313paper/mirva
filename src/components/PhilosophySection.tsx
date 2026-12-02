import React from 'react';
import {Layers, ShieldCheck, Zap} from 'lucide-react';
import type {TranslationDictionary} from '../config/i18n';
import {useReveal} from '../hooks/useReveal';

interface PhilosophySectionProps {
  copy: TranslationDictionary;
}

const PILLAR_ICONS = {
  privacy: ShieldCheck,
  performance: Zap,
  minimalism: Layers,
} as const;

export const PhilosophySection: React.FC<PhilosophySectionProps> = ({copy}) => {
  const {ref: sectionRef, visible} = useReveal<HTMLElement>();

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="scroll-mt-20 border-t border-slate-900/8 py-20 sm:py-24 dark:border-white/[0.06]"
    >
      <div className="mivra-safe-container mx-auto max-w-6xl lg:px-8">
        <div
          className="mivra-reveal mb-12 max-w-2xl"
          data-visible={visible ? 'true' : 'false'}
        >
          <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
            {copy.philosophy.sectionTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-[#94A3B8]">
            {copy.philosophy.sectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {copy.philosophy.pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id];
            return (
              <div
                key={pillar.id}
                data-visible={visible ? 'true' : 'false'}
                className="mivra-reveal flex flex-col justify-between rounded-2xl border border-slate-900/10 bg-white p-6 sm:p-7 dark:border-white/[0.07] dark:bg-[#0B0F10]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#10B981]/25 bg-[#10B981]/10 text-[#059669] dark:text-[#10B981]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono-tabular text-xs font-medium text-slate-400 dark:text-slate-500">
                      {pillar.index}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                    {pillar.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
