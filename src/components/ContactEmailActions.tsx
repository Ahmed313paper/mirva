import React, {useEffect, useRef, useState} from 'react';
import {Check, Copy, Mail} from 'lucide-react';
import type {TranslationDictionary} from '../config/i18n';
import {copyTextToClipboard} from '../utils/clipboard';

interface ContactEmailActionsProps {
  email: string;
  copy: TranslationDictionary;
  compact?: boolean;
}

export const ContactEmailActions: React.FC<ContactEmailActionsProps> = ({
  email,
  copy,
  compact = false,
}) => {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(email);
    if (ok) {
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
  };

  return (
    <div className={`flex flex-col ${compact ? 'gap-2.5' : 'gap-3'}`}>
      {/* Email display + secondary copy button */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-900/10 bg-white px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-[#0B0F10] ${
          compact ? '' : 'sm:inline-flex sm:w-auto'
        }`}
      >
        <span
          dir="ltr"
          className="font-mono-tabular select-all text-xs font-medium text-[#0F172A] sm:text-sm dark:text-[#F8FAFC]"
        >
          {email}
        </span>

        <button
          type="button"
          onClick={handleCopy}
          data-testid={compact ? 'drawer-copy-email' : 'copy-email'}
          aria-live="polite"
          className={`inline-flex min-h-[34px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
            copied
              ? 'border-[#10B981]/50 bg-[#10B981]/15 text-[#059669] dark:text-[#10B981]'
              : 'border-slate-900/10 bg-slate-50 text-slate-700 hover:border-[#10B981]/50 hover:text-[#059669] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:text-[#10B981]'
          }`}
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>{copied ? copy.contact.copied : copy.contact.copyEmail}</span>
        </button>
      </div>

      {/* Primary Send Email button */}
      <div>
        <a
          href={`mailto:${email}`}
          className={`inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-[#050708] transition-colors duration-150 hover:bg-[#059669] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
            compact ? 'w-full' : ''
          }`}
        >
          <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{copy.contact.sendEmail}</span>
        </a>
      </div>
    </div>
  );
};
