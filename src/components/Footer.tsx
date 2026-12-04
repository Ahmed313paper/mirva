import React from 'react';
import {ArrowUpLeft, ArrowUpRight} from 'lucide-react';
import {ECOSYSTEM_CONFIG} from '../config/ecosystem';
import type {Locale, TranslationDictionary} from '../config/i18n';
import {useOnlineStatus} from '../hooks/useOnlineStatus';
import type {
  ResolvedEcosystemApp,
  ResolvedSocialLink,
} from '../utils/ecosystem';
import {ContactEmailActions} from './ContactEmailActions';
import {MivraStackedLockup} from './MivraEmblem';

interface FooterProps {
  locale: Locale;
  copy: TranslationDictionary;
  apps: ResolvedEcosystemApp[];
  socialLinks: ResolvedSocialLink[];
  onOpenDownload?: (app: ResolvedEcosystemApp) => void;
}

export const Footer: React.FC<FooterProps> = ({
  locale,
  copy,
  apps,
  socialLinks,
  onOpenDownload,
}) => {
  const isRtl = locale === 'ar';
  const ExternalArrow = isRtl ? ArrowUpLeft : ArrowUpRight;
  const isOnline = useOnlineStatus();

  return (
    <footer
      id="contact"
      className="scroll-mt-20 border-t border-slate-900/10 bg-[#FAFAFA]/95 pt-14 pb-12 dark:border-white/[0.07] dark:bg-[#050708]/95"
      style={{
        paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 48px)',
      }}
    >
      <div className="mivra-safe-container mx-auto flex max-w-6xl flex-col gap-12 lg:px-8">
        {/* Panoramic Contact Band */}
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-900/10 bg-white p-6 sm:p-8 lg:flex-row lg:items-center dark:border-white/[0.07] dark:bg-[#0B0F10]">
          <div className="max-w-lg">
            <h2 className="text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl dark:text-[#F8FAFC]">
              {copy.contact.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-[#94A3B8]">
              {copy.contact.subtitle}
            </p>
          </div>

          <ContactEmailActions
            email={ECOSYSTEM_CONFIG.contact.email}
            copy={copy}
          />
        </div>

        {/* Bottom Architectural Footer Bar */}
        <div className="flex flex-col gap-8 border-t border-slate-900/8 pt-8 lg:flex-row lg:items-center lg:justify-between dark:border-white/[0.06]">
          {/* Stacked Brand Lockup & Copyright */}
          <div className="flex flex-col items-start gap-3">
            <MivraStackedLockup compact />
            <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
              {copy.footer.copyright}
            </p>
          </div>

          {/* Direct App & Configured Social Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            {apps.map((app) => {
              const label = isRtl ? app.nameAr : app.nameEn;
              const appCopy = copy.showcase.apps[app.id];
              if (app.effectiveStatus === 'live' && app.resolvedUrl) {
                return (
                  <a
                    key={app.id}
                    href={app.resolvedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#0F172A] transition-colors hover:text-[#059669] dark:text-[#F8FAFC] dark:hover:text-[#10B981]"
                  >
                    <span>{label}</span>
                    <ExternalArrow className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                );
              }
              if (app.hasApkDownload && onOpenDownload) {
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => onOpenDownload(app)}
                    className="inline-flex items-center gap-1.5 font-medium text-[#7C3AED] transition-colors hover:text-[#8B5CF6] dark:text-[#A78BFA] dark:hover:text-[#C4B5FD]"
                  >
                    <span>{label}</span>
                    <ExternalArrow className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                );
              }
              return (
                <span
                  key={app.id}
                  className="text-slate-400 dark:text-slate-500"
                >
                  {label} · {appCopy.statusComingSoon}
                </span>
              );
            })}

            {socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.resolvedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-600 transition-colors hover:text-[#059669] dark:text-[#94A3B8] dark:hover:text-[#10B981]"
              >
                <span>{isRtl ? social.labelAr : social.labelEn}</span>
                <ExternalArrow className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>

          {/* Local-first / Live Connectivity Status */}
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-[#94A3B8]">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                isOnline ? 'bg-[#10B981]' : 'bg-amber-500'
              }`}
              aria-hidden="true"
            />
            <span>
              {isOnline ? copy.footer.onlineStatus : copy.footer.offlineStatus}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
