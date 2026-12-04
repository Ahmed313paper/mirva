import React, {useEffect, useState} from 'react';
import {Download, ExternalLink, Laptop, Smartphone, X} from 'lucide-react';
import {ECOSYSTEM_CONFIG} from '../config/ecosystem';
import type {Locale, TranslationDictionary} from '../config/i18n';
import {usePWAInstall} from '../hooks/usePWAInstall';
import type {ResolvedEcosystemApp} from '../utils/ecosystem';
import {
  detectClientPlatform,
  fetchMivraReleases,
  findMatchingAppRelease,
  type ResolvedAppRelease,
} from '../utils/githubReleases';
import {AhmedPaperIcon} from './AhmedPaperIcon';
import {MiqyasIcon} from './MiqyasIcon';
import {QalamiIcon} from './QalamiIcon';
import {TayfIcon} from './TayfIcon';

interface AppDownloadModalProps {
  app: ResolvedEcosystemApp | null;
  locale: Locale;
  copy: TranslationDictionary;
  onClose: () => void;
}

export const AppDownloadModal: React.FC<AppDownloadModalProps> = ({
  app,
  locale,
  copy,
  onClose,
}) => {
  const isRtl = locale === 'ar';
  const {isInstallable, install} = usePWAInstall();
  const [loadingRelease, setLoadingRelease] = useState(false);
  const [releaseInfo, setReleaseInfo] = useState<ResolvedAppRelease>({
    version: null,
    apkUrl: null,
    releaseUrl: ECOSYSTEM_CONFIG.releases.fallbackPageUrl,
  });

  const clientPlatform =
    typeof navigator !== 'undefined'
      ? detectClientPlatform(
          navigator.userAgent || '',
          navigator.platform || '',
          navigator.maxTouchPoints || 0
        )
      : 'desktop';

  useEffect(() => {
    if (!app) return;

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
  }, [app, onClose]);

  useEffect(() => {
    if (!app) return;
    let cancelled = false;
    setLoadingRelease(true);

    const keywords = app.releaseKeywords ?? [app.id];
    fetchMivraReleases()
      .then((releases) => {
        if (cancelled) return;
        const matched = findMatchingAppRelease(releases, keywords);
        setReleaseInfo(matched);
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingRelease(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [app]);

  if (!app) return null;

  const appCopy = copy.showcase.apps[app.id];
  const displayVersion = releaseInfo.version ?? app.version;
  const apkHref = releaseInfo.apkUrl ?? releaseInfo.releaseUrl;
  const isDirectApk = Boolean(releaseInfo.apkUrl);
  const accentColor = app.accent;
  const accentHover = app.accentHover ?? app.accent;

  const renderAppIcon = () => {
    switch (app.id) {
      case 'ahmeds-paper':
        return <AhmedPaperIcon size="md" />;
      case 'tayf':
        return <TayfIcon size="md" />;
      case 'miqyas':
        return <MiqyasIcon size="md" />;
      default:
        return <QalamiIcon size="md" />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mivra-download-modal-title"
      data-testid="app-download-modal"
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4"
    >
      <div
        onClick={onClose}
        data-testid="app-download-backdrop"
        className="fixed inset-0 bg-black/75"
      />

      <div className="relative z-10 flex max-h-[88vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-900/12 bg-[#FAFAFA] shadow-2xl dark:border-white/[0.1] dark:bg-[#0B0F10]">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-900/10 px-5 py-4 sm:px-6 dark:border-white/[0.08]">
          <div className="flex min-w-0 items-center gap-3">
            {renderAppIcon()}
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#94A3B8]">
                <span>{copy.downloads.modalTitlePrefix}</span>
                <span aria-hidden="true">·</span>
                <span
                  className="font-mono-tabular font-semibold"
                  style={{color: accentColor}}
                >
                  {displayVersion}
                </span>
              </div>
              <h3
                id="mivra-download-modal-title"
                className="truncate text-base font-bold text-[#0F172A] sm:text-lg dark:text-[#F8FAFC]"
              >
                {appCopy.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.downloads.closeLabel}
            data-testid="app-download-close"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-900/10 bg-white text-slate-600 transition-colors hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:border-white/[0.08] dark:bg-[#141418] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-col gap-3.5 overflow-y-auto p-5 sm:p-6">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
            {copy.downloads.modalSubtitle}
          </p>

          {loadingRelease && (
            <p className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
              {copy.downloads.loadingRelease}
            </p>
          )}

          {/* 1. Android / HarmonyOS APK */}
          <div
            className={`rounded-xl border p-4 transition-colors ${
              clientPlatform === 'android'
                ? 'bg-white dark:bg-[#141418]'
                : 'border-slate-900/10 bg-white/80 dark:border-white/[0.07] dark:bg-[#0E1115]'
            }`}
            style={
              clientPlatform === 'android'
                ? {borderColor: accentHover}
                : undefined
            }
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Smartphone
                  className="h-4 w-4 shrink-0"
                  style={{color: accentColor}}
                  aria-hidden="true"
                />
                <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {copy.downloads.androidTitle}
                </h4>
              </div>
              {clientPlatform === 'android' && (
                <span
                  className="rounded-md px-2 py-0.5 text-[11px] font-semibold text-white"
                  style={{backgroundColor: accentColor}}
                >
                  {copy.downloads.recommendedBadge}
                </span>
              )}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8]">
              {copy.downloads.androidBody}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <a
                href={apkHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="modal-apk-download-link"
                className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2"
                style={{backgroundColor: accentColor}}
              >
                <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {isDirectApk
                    ? copy.downloads.androidDirectCta
                    : copy.downloads.androidFallbackCta}
                </span>
              </a>

              {isDirectApk && (
                <a
                  href={releaseInfo.releaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-900/12 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-900/25 dark:border-white/12 dark:text-slate-300 dark:hover:border-white/25"
                >
                  <span>{copy.downloads.androidFallbackCta}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* 2. iOS / iPadOS (Safari Add to Home Screen) */}
          <div
            className={`rounded-xl border p-4 transition-colors ${
              clientPlatform === 'ios'
                ? 'bg-white dark:bg-[#141418]'
                : 'border-slate-900/10 bg-white/80 dark:border-white/[0.07] dark:bg-[#0E1115]'
            }`}
            style={
              clientPlatform === 'ios'
                ? {borderColor: accentHover}
                : undefined
            }
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Smartphone
                  className="h-4 w-4 shrink-0"
                  style={{color: accentColor}}
                  aria-hidden="true"
                />
                <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {copy.downloads.iosTitle}
                </h4>
              </div>
              {clientPlatform === 'ios' && (
                <span
                  className="rounded-md px-2 py-0.5 text-[11px] font-semibold text-white"
                  style={{backgroundColor: accentColor}}
                >
                  {copy.downloads.recommendedBadge}
                </span>
              )}
            </div>
            <ol className="mt-2 space-y-1 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8]">
              <li>1. {copy.downloads.iosStep1}</li>
              <li>2. {copy.downloads.iosStep2}</li>
            </ol>
            {app.resolvedUrl ? (
              <div className="mt-3">
                <a
                  href={app.resolvedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-900/12 px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-slate-900/25 dark:border-white/12 dark:text-[#F8FAFC] dark:hover:border-white/25"
                >
                  <span>{copy.downloads.iosOpenWebCta}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            ) : (
              <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                {copy.downloads.webUrlPendingNote}
              </p>
            )}
          </div>

          {/* 3. Desktop PWA Install */}
          <div
            className={`rounded-xl border p-4 transition-colors ${
              clientPlatform === 'desktop'
                ? 'bg-white dark:bg-[#141418]'
                : 'border-slate-900/10 bg-white/80 dark:border-white/[0.07] dark:bg-[#0E1115]'
            }`}
            style={
              clientPlatform === 'desktop'
                ? {borderColor: accentHover}
                : undefined
            }
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Laptop
                  className="h-4 w-4 shrink-0"
                  style={{color: accentColor}}
                  aria-hidden="true"
                />
                <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {copy.downloads.desktopTitle}
                </h4>
              </div>
              {clientPlatform === 'desktop' && (
                <span
                  className="rounded-md px-2 py-0.5 text-[11px] font-semibold text-white"
                  style={{backgroundColor: accentColor}}
                >
                  {copy.downloads.recommendedBadge}
                </span>
              )}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8]">
              {copy.downloads.desktopBody}
            </p>
            {isInstallable ? (
              <div className="mt-3">
                <button
                  type="button"
                  onClick={install}
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-xl px-4 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                  style={{backgroundColor: accentColor}}
                >
                  <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{copy.downloads.desktopInstallCta}</span>
                </button>
              </div>
            ) : (
              <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                {copy.downloads.desktopFallbackNote}
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className="flex shrink-0 items-center justify-between border-t border-slate-900/10 px-5 py-3 text-xs sm:px-6 dark:border-white/[0.08]"
        >
          <a
            href={ECOSYSTEM_CONFIG.releases.fallbackPageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium transition-colors hover:underline"
            style={{color: accentHover}}
          >
            <span>{copy.downloads.releasesPageLink}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-3 py-1.5 font-semibold text-slate-600 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
          >
            {copy.downloads.closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
