import React, {useState} from 'react';
import {Download, X} from 'lucide-react';
import type {TranslationDictionary} from '../config/i18n';
import {usePWAInstall} from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  copy: TranslationDictionary;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({copy}) => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#10B981] px-4 py-2.5 text-sm font-semibold text-[#050708] transition-colors duration-150 hover:bg-[#059669] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{copy.controls.installApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 px-4 py-2.5 text-sm font-semibold text-[#059669] transition-colors duration-150 hover:bg-[#10B981]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] dark:text-[#10B981]"
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{copy.controls.installIOS}</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={copy.controls.iosGuideTitle}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4"
          >
            <div className="w-full max-w-sm rounded-2xl border border-slate-900/10 bg-white p-6 shadow-2xl dark:border-white/[0.08] dark:bg-[#0B0F10]">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {copy.controls.iosGuideTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={copy.controls.iosGuideClose}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                <li>1. {copy.controls.iosGuideStep1}</li>
                <li>2. {copy.controls.iosGuideStep2}</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center rounded-xl bg-[#10B981] px-4 py-2 text-sm font-semibold text-[#050708] transition-colors hover:bg-[#059669]"
              >
                {copy.controls.iosGuideClose}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
