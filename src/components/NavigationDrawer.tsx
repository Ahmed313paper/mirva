import React, {useEffect} from 'react';
import {ArrowUpLeft, ArrowUpRight, X} from 'lucide-react';
import {ECOSYSTEM_CONFIG} from '../config/ecosystem';
import type {Locale, TranslationDictionary} from '../config/i18n';
import type {ResolvedEcosystemApp} from '../utils/ecosystem';
import {AhmedPaperIcon} from './AhmedPaperIcon';
import {ContactEmailActions} from './ContactEmailActions';
import {DirhamIcon} from './DirhamIcon';
import {MadaIcon} from './MadaIcon';
import {MiqyasIcon} from './MiqyasIcon';
import {MivraStackedLockup} from './MivraEmblem';
import {MuhawwilIcon} from './MuhawwilIcon';
import {NasagIcon} from './NasagIcon';
import {PWAInstallButton} from './PWAInstallButton';
import {QalamiIcon} from './QalamiIcon';
import {TayfIcon} from './TayfIcon';
import {ZimamIcon} from './ZimamIcon';

interface NavigationDrawerProps {
  open: boolean;
  locale: Locale;
  copy: TranslationDictionary;
  apps: ResolvedEcosystemApp[];
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenDownload?: (app: ResolvedEcosystemApp) => void;
}

export const NavigationDrawer: React.FC<NavigationDrawerProps> = ({
  open,
  locale,
  copy,
  apps,
  onClose,
  onNavigateSection,
  onOpenDownload,
}) => {
  const isRtl = locale === 'ar';
  const ExternalArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const navLinks: {id: string; label: string; isGame?: boolean}[] = [
    {id: 'home', label: copy.nav.home},
    {id: 'apps', label: copy.nav.apps},
    {id: 'mivra-quest', label: copy.nav.games, isGame: true},
    {id: 'philosophy', label: copy.nav.philosophy},
    {id: 'contact', label: copy.nav.contact},
  ];

  const drawerSidePosition = isRtl ? 'right-0 border-l' : 'left-0 border-r';
  const drawerTransform = open
    ? 'translate-x-0'
    : isRtl
      ? 'translate-x-full'
      : '-translate-x-full';

  return (
    <div
      className={`fixed inset-0 z-50 ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      {/* Dimmed scrim overlay */}
      <div
        onClick={onClose}
        data-testid="drawer-scrim"
        className={`fixed inset-0 bg-black/65 transition-opacity duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Slide-in Panel (opaque surface, no backdrop-filter for iOS Safari reliability) */}
      <aside
        id="mivra-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={copy.drawer.ecosystemLabel}
        style={{
          paddingTop: 'calc(env(safe-area-inset-top, 0px) + 20px)',
          paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 20px)',
        }}
        className={`fixed top-0 bottom-0 flex w-[min(88vw,360px)] flex-col justify-between border-slate-900/10 bg-[#FAFAFA] px-5 shadow-2xl transition-transform duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform sm:px-6 dark:border-white/[0.08] dark:bg-[#080B0C] ${drawerSidePosition} ${drawerTransform}`}
      >
        <div className="flex flex-col gap-4 overflow-y-auto">
          {/* 1. Header */}
          <div className="flex items-start justify-between border-b border-slate-900/10 pb-4 dark:border-white/[0.07]">
            <MivraStackedLockup compact />

            <button
              type="button"
              onClick={onClose}
              aria-label={copy.controls.closeMenu}
              data-testid="drawer-close"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-900/10 bg-white text-[#0F172A] transition-colors duration-150 hover:border-[#10B981]/50 hover:text-[#059669] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] dark:border-white/[0.08] dark:bg-[#0E1315] dark:text-[#F8FAFC] dark:hover:text-[#10B981]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* 2. Quick Navigation */}
          <nav aria-label={copy.drawer.navigationLabel} className="flex flex-col gap-0.5">
            <span className="mb-1 text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
              {copy.drawer.navigationLabel}
            </span>
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection(link.id);
                  onClose();
                }}
                className="flex min-h-[38px] items-center justify-between rounded-xl px-3 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:bg-slate-900/[0.04] hover:text-[#059669] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] dark:text-[#F8FAFC] dark:hover:bg-white/[0.05] dark:hover:text-[#10B981]"
              >
                <span>{link.label}</span>
                {link.isGame && (
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-gradient-to-tr from-[#00B87C] to-[#A855F7] shadow-[0_0_8px_#A855F7]"
                  />
                )}
              </a>
            ))}
          </nav>

          {/* 3. Direct Ecosystem Switcher */}
          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
              {copy.drawer.switcherLabel}
            </span>
            {apps.map((app) => {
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

              const innerContent = (
                <div className="flex w-full items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    {isAhmed ? (
                      <AhmedPaperIcon size="sm" />
                    ) : isTayf ? (
                      <TayfIcon size="sm" />
                    ) : isMiqyas ? (
                      <MiqyasIcon size="sm" />
                    ) : isNasag ? (
                      <NasagIcon size="sm" />
                    ) : isMuhawwil ? (
                      <MuhawwilIcon size="sm" />
                    ) : isDirham ? (
                      <DirhamIcon size="sm" />
                    ) : isZimam ? (
                      <ZimamIcon size="sm" />
                    ) : isMada ? (
                      <MadaIcon size="sm" />
                    ) : (
                      <QalamiIcon size="sm" />
                    )}
                    <div className="flex min-w-0 flex-col text-start">
                      <span className="truncate text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                        {isRtl ? app.nameAr : app.nameEn}
                      </span>
                      <span className="font-mono-tabular text-xs text-slate-500 dark:text-[#94A3B8]">
                        {app.version} ·{' '}
                        {isLive || app.hasApkDownload
                          ? appCopy.statusLive
                          : appCopy.statusComingSoon}
                      </span>
                    </div>
                  </div>
                  {(isLive || app.hasApkDownload) && (
                    <ExternalArrow
                      className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:text-[#10B981]"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );

              if (isLive && app.resolvedUrl) {
                return (
                  <a
                    key={app.id}
                    href={app.resolvedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[54px] items-center rounded-xl border border-slate-900/10 bg-white px-3.5 py-2.5 transition-colors duration-150 hover:border-slate-900/20 dark:border-white/[0.08] dark:bg-[#0B0F10] dark:hover:border-white/[0.16]"
                  >
                    {innerContent}
                  </a>
                );
              }

              if (app.hasApkDownload && onOpenDownload) {
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenDownload(app);
                    }}
                    className="group flex min-h-[54px] w-full items-center rounded-xl border border-[#7C3AED]/25 bg-white px-3.5 py-2.5 transition-colors duration-150 hover:border-[#8B5CF6]/55 dark:border-[#7C3AED]/30 dark:bg-[#0B0F10] dark:hover:border-[#8B5CF6]/60"
                  >
                    {innerContent}
                  </button>
                );
              }

              return (
                <div
                  key={app.id}
                  aria-disabled="true"
                  className="flex min-h-[54px] items-center rounded-xl border border-slate-900/8 bg-slate-100/70 px-3.5 py-2.5 opacity-80 dark:border-white/[0.05] dark:bg-[#0B0F10]/60"
                >
                  {innerContent}
                </div>
              );
            })}
          </div>

          {/* 4. Direct Email Contact inside Drawer */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
              {copy.drawer.contactLabel}
            </span>
            <ContactEmailActions
              email={ECOSYSTEM_CONFIG.contact.email}
              copy={copy}
              compact
            />
          </div>

          {/* Optional PWA Install Button when supported */}
          <PWAInstallButton copy={copy} />
        </div>

        {/* 5. Drawer Footer */}
        <div className="mt-5 border-t border-slate-900/10 pt-4 dark:border-white/[0.07]">
          <p className="text-xs font-medium text-[#059669] dark:text-[#10B981]">
            {copy.drawer.footerStatus}
          </p>
        </div>
      </aside>
    </div>
  );
};
