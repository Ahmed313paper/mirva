import React, {useState} from 'react';
import {ArrowUpLeft, ArrowUpRight, Clock} from 'lucide-react';
import type {EcosystemAppConfig} from '../config/ecosystem';
import type {Locale, TranslationDictionary} from '../config/i18n';
import {useReveal} from '../hooks/useReveal';
import type {ResolvedEcosystemApp} from '../utils/ecosystem';
import {AhmedPaperIcon} from './AhmedPaperIcon';
import {
  AhmedsPaperMockup,
  DirhamMockup,
  MadaMockup,
  MiqyasMockup,
  MuhawwilMockup,
  NasagMockup,
  QalamiMockup,
  TayfMockup,
  ZimamMockup,
} from './AppPreviewMockups';
import {DirhamIcon} from './DirhamIcon';
import {MadaIcon} from './MadaIcon';
import {MiqyasIcon} from './MiqyasIcon';
import {MuhawwilIcon} from './MuhawwilIcon';
import {NasagIcon} from './NasagIcon';
import {QalamiIcon} from './QalamiIcon';
import {TayfIcon} from './TayfIcon';
import {ZimamIcon} from './ZimamIcon';

interface EcosystemShowcaseProps {
  locale: Locale;
  copy: TranslationDictionary;
  apps: ResolvedEcosystemApp[];
  onOpenDownload?: (app: ResolvedEcosystemApp) => void;
}

type AppTabFilter = 'all' | EcosystemAppConfig['id'];

function renderAppIcon(id: EcosystemAppConfig['id'], size: 'xs' | 'sm' | 'md' | 'lg') {
  switch (id) {
    case 'ahmeds-paper':
      return <AhmedPaperIcon size={size} />;
    case 'tayf':
      return <TayfIcon size={size} />;
    case 'miqyas':
      return <MiqyasIcon size={size} />;
    case 'nasag':
      return <NasagIcon size={size} />;
    case 'muhawwil':
      return <MuhawwilIcon size={size} />;
    case 'dirham':
      return <DirhamIcon size={size} />;
    case 'zimam':
      return <ZimamIcon size={size} />;
    case 'mada':
      return <MadaIcon size={size} />;
    case 'qalami':
    default:
      return <QalamiIcon size={size} />;
  }
}

function renderAppMockup(id: EcosystemAppConfig['id'], locale: Locale) {
  switch (id) {
    case 'ahmeds-paper':
      return <AhmedsPaperMockup locale={locale} />;
    case 'tayf':
      return <TayfMockup locale={locale} />;
    case 'miqyas':
      return <MiqyasMockup locale={locale} />;
    case 'nasag':
      return <NasagMockup locale={locale} />;
    case 'muhawwil':
      return <MuhawwilMockup locale={locale} />;
    case 'dirham':
      return <DirhamMockup locale={locale} />;
    case 'zimam':
      return <ZimamMockup locale={locale} />;
    case 'mada':
      return <MadaMockup locale={locale} />;
    case 'qalami':
    default:
      return <QalamiMockup locale={locale} />;
  }
}

export const EcosystemShowcase: React.FC<EcosystemShowcaseProps> = ({
  locale,
  copy,
  apps,
}) => {
  const isRtl = locale === 'ar';
  const ExternalArrow = isRtl ? ArrowUpLeft : ArrowUpRight;
  const {ref: sectionRef, visible} = useReveal<HTMLElement>();
  const [selectedTab, setSelectedTab] = useState<AppTabFilter>('all');

  const visibleApps =
    selectedTab === 'all'
      ? apps
      : apps.filter((app) => app.id === selectedTab);

  return (
    <section
      id="apps"
      ref={sectionRef}
      className="scroll-mt-20 border-t border-slate-900/8 py-16 sm:py-24 dark:border-white/[0.06]"
    >
      <div className="mivra-safe-container mx-auto max-w-6xl lg:px-8">
        {/* Section Heading + Minimalist Ecosystem App Tabs */}
        <div
          className="mivra-reveal mb-8 flex flex-col gap-6 sm:mb-12 lg:flex-row lg:items-end lg:justify-between"
          data-visible={visible ? 'true' : 'false'}
        >
          <div className="max-w-md">
            <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
              {copy.showcase.sectionTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-[#94A3B8]">
              {copy.showcase.sectionSubtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.showcase.sectionTitle}
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-900/10 bg-white p-1 dark:border-white/[0.08] dark:bg-[#0B0F10]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedTab === 'all'}
              data-testid="tab-all"
              onClick={() => setSelectedTab('all')}
              className={`min-h-[36px] rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                selectedTab === 'all'
                  ? 'bg-[#10B981] text-[#050708]'
                  : 'text-slate-600 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
              }`}
            >
              {copy.showcase.allAppsTab}
            </button>
            {apps.map((app) => {
              const active = selectedTab === app.id;
              const isTayf = app.id === 'tayf';
              const isDirham = app.id === 'dirham';
              return (
                <button
                  key={app.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`tab-${app.id}`}
                  onClick={() => setSelectedTab(app.id)}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                    active
                      ? isTayf
                        ? 'text-[#09090B]'
                        : isDirham
                          ? 'border border-[#8B4513] text-white'
                          : 'text-white'
                      : 'text-slate-600 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
                  style={active ? {backgroundColor: app.accent} : undefined}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      active
                        ? 'bg-current opacity-85'
                        : isDirham
                          ? 'ring-1 ring-[#8B4513]'
                          : ''
                    }`}
                    style={!active ? {backgroundColor: app.accent} : undefined}
                    aria-hidden="true"
                  />
                  <span>{isRtl ? app.nameAr : app.nameEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Panoramic Split Cards */}
        <div className="flex flex-col gap-8">
          {visibleApps.map((app) => {
            const appCopy = copy.showcase.apps[app.id];
            const isLive = app.effectiveStatus === 'live' && !!app.resolvedUrl;
            const isAhmed = app.id === 'ahmeds-paper';
            const isTayf = app.id === 'tayf';
            const isMiqyas = app.id === 'miqyas';
            const isNasag = app.id === 'nasag';
            const isMuhawwil = app.id === 'muhawwil';
            const isDirham = app.id === 'dirham';
            const isZimam = app.id === 'zimam';
            const isMada = app.id === 'mada';
            const displayVersion = app.version;

            const cardBorderClasses = isTayf
              ? 'border-[#FFB800]/30 hover:border-[#FFB800]/60 dark:border-[#FFB800]/30 dark:hover:border-[#FFB800]/60'
              : isMiqyas
                ? 'border-[#7C3AED]/30 hover:border-[#8B5CF6]/60 dark:border-[#7C3AED]/35 dark:hover:border-[#8B5CF6]/65'
                : isNasag
                  ? 'border-[#EA288C]/30 hover:border-[#EA288C]/60 dark:border-[#EA288C]/30 dark:hover:border-[#EA288C]/60'
                  : isMuhawwil
                    ? 'border-[#5B6472]/35 hover:border-[#94A3B8]/60 dark:border-[#5B6472]/40 dark:hover:border-[#94A3B8]/60'
                    : isDirham
                      ? 'border-[#85441A]/35 hover:border-[#85441A]/65 dark:border-[#85441A]/40 dark:hover:border-[#B45309]/65'
                      : isZimam
                        ? 'border-[#EB530A]/30 hover:border-[#EB530A]/60 dark:border-[#EB530A]/35 dark:hover:border-[#EB530A]/65'
                        : isMada
                          ? 'border-[#048A55]/30 hover:border-[#048A55]/60 dark:border-[#048A55]/35 dark:hover:border-[#048A55]/65'
                          : 'border-slate-900/10 hover:border-slate-900/20 dark:border-white/[0.07] dark:hover:border-white/[0.15]';

            const ctaClasses = isAhmed
              ? 'bg-[#E60026] text-white hover:bg-[#cc0022] focus-visible:ring-[#E60026]'
              : isTayf
                ? 'bg-[#FFB800] text-[#09090B] hover:bg-[#FFC72C] focus-visible:ring-[#FFB800]'
                : isMiqyas
                  ? 'bg-[#7C3AED] text-white hover:bg-[#8B5CF6] focus-visible:ring-[#7C3AED]'
                  : isNasag
                    ? 'bg-[#EA288C] text-white hover:bg-[#D61F7C] focus-visible:ring-[#EA288C]'
                    : isMuhawwil
                      ? 'bg-[#5B6472] text-white hover:bg-[#6B7585] focus-visible:ring-[#5B6472]'
                      : isDirham
                        ? 'border border-[#85441A] bg-[#52270A] text-white hover:bg-[#66320F] focus-visible:ring-[#85441A]'
                        : isZimam
                          ? 'bg-[#EB530A] text-white hover:bg-[#D44908] focus-visible:ring-[#EB530A]'
                          : isMada
                            ? 'bg-[#048A55] text-white hover:bg-[#037347] focus-visible:ring-[#048A55]'
                            : 'bg-[#2563EB] text-white hover:bg-[#3B82F6] focus-visible:ring-[#2563EB]';

            return (
              <article
                key={app.id}
                id={`app-${app.id}`}
                data-app-id={app.id}
                data-visible={visible ? 'true' : 'false'}
                className={`mivra-reveal group relative overflow-hidden rounded-2xl border bg-white transition-colors duration-200 dark:bg-[#0B0F10] ${cardBorderClasses}`}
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
                        {renderAppIcon(app.id, 'lg')}

                        <div>
                          {/* Unboxed Metadata Line (Status · Version) */}
                          <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-[#94A3B8]">
                            <span
                              className={`h-2 w-2 shrink-0 rounded-full ${isDirham ? 'ring-1 ring-[#8B4513]' : ''}`}
                              style={{backgroundColor: app.accent}}
                              aria-hidden="true"
                            />
                            <span>
                              {isLive || app.hasApkDownload
                                ? appCopy.statusLive
                                : appCopy.statusComingSoon}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span
                              className={`font-mono-tabular ${isMiqyas ? 'font-semibold text-[#7C3AED] dark:text-[#A78BFA]' : ''}`}
                            >
                              {displayVersion}
                            </span>
                          </div>

                          {/* Title */}
                          <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
                            {appCopy.title}
                          </h3>

                          {isMiqyas && (
                            <p className="mt-1 text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                              {appCopy.subtitle}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Description */}
                      <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                        {appCopy.description}
                      </p>

                      {/* Clean Micro-Features */}
                      <ul
                        className={`mt-6 grid gap-2 ${
                          appCopy.features.length === 4 || appCopy.features.length === 6
                            ? 'grid-cols-1 sm:grid-cols-2'
                            : 'grid-cols-1 sm:grid-cols-3'
                        }`}
                      >
                        {appCopy.features.map((feat) => (
                          <li
                            key={feat}
                            className={`rounded-md border px-3 py-1.5 text-center text-xs font-medium ${
                              isMiqyas
                                ? 'border-[#7C3AED]/15 bg-[#7C3AED]/[0.04] text-slate-700 dark:border-[#8B5CF6]/20 dark:bg-[#7C3AED]/[0.08] dark:text-slate-200'
                                : 'border-slate-900/10 bg-slate-50 text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300'
                            }`}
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
                          data-testid={`${app.id}-launch-btn`}
                          className={`inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0F10] ${ctaClasses}`}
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
                    {renderAppMockup(app.id, locale)}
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
