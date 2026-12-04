import React from 'react';
import {Menu, Moon, Sun, Volume2, VolumeX} from 'lucide-react';
import type {Locale, ThemeMode, TranslationDictionary} from '../config/i18n';
import {MivraLeafMark, MivraWordmark} from './MivraEmblem';

interface TopBarProps {
  locale: Locale;
  theme: ThemeMode;
  copy: TranslationDictionary;
  drawerOpen: boolean;
  musicEnabled: boolean;
  audioRunning: boolean;
  onToggleLocale: () => void;
  onToggleTheme: () => void;
  onToggleAudio: () => void;
  onOpenDrawer: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  locale,
  theme,
  copy,
  drawerOpen,
  musicEnabled,
  audioRunning,
  onToggleLocale,
  onToggleTheme,
  onToggleAudio,
  onOpenDrawer,
  onNavigateSection,
}) => {
  const navItems: {id: string; label: string; isGame?: boolean}[] = [
    {id: 'home', label: copy.nav.home},
    {id: 'apps', label: copy.nav.apps},
    {id: 'mivra-quest', label: copy.nav.games, isGame: true},
    {id: 'philosophy', label: copy.nav.philosophy},
    {id: 'contact', label: copy.nav.contact},
  ];

  return (
    <header className="mivra-topbar fixed inset-x-0 top-0 z-40 border-b border-slate-900/10 bg-[#FAFAFA] transition-colors duration-200 dark:border-white/[0.07] dark:bg-[#050708]">
      <div className="mivra-safe-container mx-auto flex h-10 max-w-6xl items-center justify-between gap-2 sm:h-11 sm:gap-4 lg:px-8">
        {/* Start Zone: Transparent Emerald Pixel-Leaf + Custom Futuristic MIVRA Wordmark */}
        <a
          href="#home"
          aria-label={copy.brandWordmark}
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('home');
          }}
          dir="ltr"
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] sm:gap-2.5"
        >
          <MivraLeafMark className="h-7 w-7 sm:h-8 sm:w-8" />
          <MivraWordmark className="h-[13px] w-auto sm:h-[15px]" />
        </a>

        {/* Center Zone: Single-line navigation links on desktop */}
        <nav
          aria-label={copy.drawer.navigationLabel}
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection(item.id);
              }}
              className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
            >
              <span>{item.label}</span>
              {item.isGame && (
                <span
                  aria-hidden="true"
                  className="relative flex h-2 w-2 items-center justify-center"
                >
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A855F7] opacity-65" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gradient-to-tr from-[#00B87C] to-[#A855F7]" />
                </span>
              )}
            </a>
          ))}
        </nav>

        {/* End Zone: Ambient Audio, Language, Theme, and Menu Drawer trigger */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {(() => {
            const isActuallyPlaying = musicEnabled && audioRunning;
            const isAwaitingUnlock = musicEnabled && !audioRunning;
            return (
              <button
                type="button"
                onClick={onToggleAudio}
                aria-label={copy.controls.toggleAudioAria}
                aria-pressed={musicEnabled}
                data-audio-state={
                  !musicEnabled
                    ? 'muted'
                    : isActuallyPlaying
                      ? 'running'
                      : 'suspended'
                }
                title={
                  musicEnabled
                    ? copy.controls.audioOnLabel
                    : copy.controls.audioOffLabel
                }
                data-testid="audio-toggle"
                className={`relative inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg border px-2.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                  musicEnabled
                    ? isActuallyPlaying
                      ? 'border-[#10B981]/50 bg-[#10B981]/12 text-[#059669] dark:text-[#10B981]'
                      : 'border-[#10B981]/35 bg-[#10B981]/8 text-[#059669] dark:text-[#10B981]'
                    : 'border-slate-900/10 bg-white text-[#0F172A] hover:border-[#10B981]/50 hover:text-[#059669] dark:border-white/[0.08] dark:bg-[#0B0F10] dark:text-[#F8FAFC] dark:hover:border-[#10B981]/50 dark:hover:text-[#10B981]'
                }`}
              >
                {isAwaitingUnlock && (
                  <span
                    className="mivra-await-ring pointer-events-none absolute -inset-[2px] rounded-[10px] border border-[#10B981]/45"
                    aria-hidden="true"
                    data-testid="audio-await-ring"
                  />
                )}

                {musicEnabled ? (
                  <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}

                {/* Animate 3 emerald equalizer bars ONLY when music is enabled AND AudioContext is running */}
                {isActuallyPlaying && (
                  <span
                    className="flex h-3 items-end gap-[2px]"
                    aria-hidden="true"
                    data-testid="audio-equalizer"
                  >
                    <span className="h-3 w-[2px] origin-bottom rounded-full bg-current mivra-eq-1" />
                    <span className="h-3 w-[2px] origin-bottom rounded-full bg-current mivra-eq-2" />
                    <span className="h-3 w-[2px] origin-bottom rounded-full bg-current mivra-eq-3" />
                  </span>
                )}
              </button>
            );
          })()}

          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={copy.controls.switchLangAria}
            data-testid="lang-toggle"
            className="inline-flex h-10 min-w-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-slate-900/10 bg-white px-2.5 text-xs font-semibold text-[#0F172A] transition-colors duration-150 hover:border-[#10B981]/50 hover:text-[#059669] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] sm:min-w-[42px] sm:px-3 dark:border-white/[0.08] dark:bg-[#0B0F10] dark:text-[#F8FAFC] dark:hover:border-[#10B981]/50 dark:hover:text-[#10B981]"
          >
            <span className={locale === 'ar' ? 'font-latin' : ''}>
              {copy.controls.switchLang}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? copy.controls.toggleThemeLight
                : copy.controls.toggleThemeDark
            }
            data-testid="theme-toggle"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-900/10 bg-white text-[#0F172A] transition-colors duration-150 hover:border-[#10B981]/50 hover:text-[#059669] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] dark:border-white/[0.08] dark:bg-[#0B0F10] dark:text-[#F8FAFC] dark:hover:border-[#10B981]/50 dark:hover:text-[#10B981]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label={copy.controls.openMenu}
            aria-expanded={drawerOpen}
            aria-controls="mivra-nav-drawer"
            data-testid="menu-button"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-900/10 bg-white text-[#0F172A] transition-colors duration-150 hover:border-[#10B981]/50 hover:text-[#059669] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] dark:border-white/[0.08] dark:bg-[#0B0F10] dark:text-[#F8FAFC] dark:hover:border-[#10B981]/50 dark:hover:text-[#10B981]"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
};
