import React from 'react';
import {ArrowUpLeft, ArrowUpRight, Clock} from 'lucide-react';
import type {Locale, TranslationDictionary} from '../config/i18n';
import {useReveal} from '../hooks/useReveal';
import type {ResolvedEcosystemApp} from '../utils/ecosystem';
import {AhmedPaperIcon} from './AhmedPaperIcon';
import {AhmedsPaperMockup, QalamiMockup} from './AppPreviewMockups';
import {QalamiIcon} from './QalamiIcon';

interface EcosystemShowcaseProps {
  locale: Locale;
  copy: TranslationDictionary;
  apps: ResolvedEcosystemApp[];
}

export const EcosystemShowcase: React.FC<EcosystemShowcaseProps> = ({
  locale,
  copy,
  apps,
}) => {
  const isRtl = locale === 'ar';
  const ExternalArrow = isRtl ? ArrowUpLeft : ArrowUpRight;
  const {ref: sectionRef, visible} = useReveal<HTMLElement>();

  return (
    <section
      id="apps"
      ref={sectionRef}
      className="scroll-mt-20 border-t border-slate-900/8 py-16 sm:py-24 dark:border-white/[0.06]"
    >
      <div className="mivra-safe-container mx-auto max-w-6xl lg:px-8">
        {/* Section Heading */}
        <div
          className="mivra-reveal mb-10 max-w-2xl sm:mb-12"
          data-visible={visible ? 'true' : 'false'}
        >
          <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
            {copy.showcase.sectionTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-[#94A3B8]">
            {copy.showcase.sectionSubtitle}
          </p>
        </div>

        {/* Panoramic Split Cards */}
        <div className="flex flex-col gap-8">
          {apps.map((app) => {
            const appCopy = copy.showcase.apps[app.id];
            const isLive = app.effectiveStatus === 'live' && !!app.resolvedUrl;
            const isAhmed = app.id === 'ahmeds-paper';

            return (
              <article
                key={app.id}
                data-visible={visible ? 'true' : 'false'}
                className="mivra-reveal group relative overflow-hidden rounded-2xl border border-slate-900/10 bg-white transition-colors duration-200 hover:border-slate-900/20 dark:border-white/[0.07] dark:bg-[#0B0F10] dark:hover:border-white/[0.15]"
              >
                {/* Subtle accent hover glow inside card edge */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(600px circle at ${isRtl ? '15% 20%' : '85% 20%'}, ${app.accentSoft}, transparent 60%)`,
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10 grid grid-cols-1 items-stretch gap-7 p-5 sm:gap-8 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
                  {/* Text & Controls Column */}
                  <div className="flex flex-col justify-between gap-6 lg:col-span-6">
                    <div>
                      <div className="flex items-center gap-4">
                        {isAhmed ? (
                          <AhmedPaperIcon size="lg" />
                        ) : (
                          <QalamiIcon size="lg" />
                        )}

                        <div>
                          {/* Unboxed Metadata Line (Status · Version) */}
                          <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-[#94A3B8]">
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
                              style={{backgroundColor: app.accent}}
                              aria-hidden="true"
                            />
                            <span>
                              {isLive
                                ? appCopy.statusLive
                                : appCopy.statusComingSoon}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-tabular">
                              {app.version}
                            </span>
                          </div>

                          {/* Title */}
                          <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
                            {appCopy.title}
                          </h3>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                        {appCopy.description}
                      </p>

                      {/* Clean Micro-Features */}
                      <ul
                        className={`mt-6 grid gap-2 ${
                          appCopy.features.length === 4
                            ? 'grid-cols-1 sm:grid-cols-2'
                            : 'grid-cols-1 sm:grid-cols-3'
                        }`}
                      >
                        {appCopy.features.map((feat) => (
                          <li
                            key={feat}
                            className="rounded-md border border-slate-900/10 bg-slate-50 px-3 py-1.5 text-center text-xs font-medium text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300"
                          >
                            {feat}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action CTA */}
                    <div className="pt-2">
                      {isLive && app.resolvedUrl ? (
                        <a
                          href={app.resolvedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0F10] ${
                            isAhmed
                              ? 'bg-[#E60026] hover:bg-[#cc0022] focus-visible:ring-[#E60026]'
                              : 'bg-[#2563EB] hover:bg-[#3B82F6] focus-visible:ring-[#2563EB]'
                          }`}
                        >
                          <span>{appCopy.ctaLive}</span>
                          <ExternalArrow
                            className="h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <span
                          aria-disabled="true"
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-900/10 bg-slate-100 px-5 py-2.5 text-sm font-medium text-slate-500 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#94A3B8]"
                        >
                          <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{appCopy.ctaComingSoon}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Visual Mockup Column */}
                  <div className="lg:col-span-6">
                    {isAhmed ? (
                      <AhmedsPaperMockup locale={locale} />
                    ) : (
                      <QalamiMockup locale={locale} />
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Understated Upcoming Ecosystem Strip */}
        <div
          data-visible={visible ? 'true' : 'false'}
          className="mivra-reveal mt-8 flex items-center justify-center rounded-xl border border-dashed border-slate-900/12 px-5 py-4 text-center text-sm text-slate-500 dark:border-white/[0.09] dark:text-[#94A3B8]"
        >
          {copy.showcase.upcomingBanner}
        </div>
      </div>
    </section>
  );
};
