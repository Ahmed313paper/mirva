import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {AppDownloadModal} from './components/AppDownloadModal';
import {EcosystemShowcase} from './components/EcosystemShowcase';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {MivraCubeParticles} from './components/MivraCubeParticles';
import {MivraQuestShowcase} from './components/MivraQuestShowcase';
import {NavigationDrawer} from './components/NavigationDrawer';
import {OfflineIndicator} from './components/OfflineIndicator';
import {PhilosophySection} from './components/PhilosophySection';
import {TopBar} from './components/TopBar';
import {ECOSYSTEM_CONFIG} from './config/ecosystem';
import {TRANSLATIONS, type Locale, type ThemeMode} from './config/i18n';
import {
  AmbientSoundscapeEngine,
  persistMusicPreference,
  readInitialMusicPreference,
} from './utils/ambientAudio';
import {
  detectAppleMobileDevice,
  resolveActiveSocialLinks,
  resolveAppEntry,
  type ResolvedEcosystemApp,
} from './utils/ecosystem';

function readInitialLocale(): Locale {
  try {
    return localStorage.getItem('mivra_lang') === 'en' ? 'en' : 'ar';
  } catch {
    return 'ar';
  }
}

function readInitialTheme(): ThemeMode {
  try {
    return localStorage.getItem('mivra_theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(readInitialLocale);
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [downloadModalApp, setDownloadModalApp] =
    useState<ResolvedEcosystemApp | null>(null);
  const [isMusicEnabled, setIsMusicEnabled] = useState<boolean>(
    readInitialMusicPreference
  );
  const [isAudioRunning, setIsAudioRunning] = useState(false);

  const audioEngineRef = useRef<AmbientSoundscapeEngine | null>(null);
  const musicEnabledRef = useRef<boolean>(isMusicEnabled);
  const cleanupUnlockRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    musicEnabledRef.current = isMusicEnabled;
  }, [isMusicEnabled]);

  const copy = TRANSLATIONS[locale];

  const resolvedApps = useMemo(
    () => ECOSYSTEM_CONFIG.apps.map(resolveAppEntry),
    []
  );

  const activeSocialLinks = useMemo(
    () => resolveActiveSocialLinks(ECOSYSTEM_CONFIG.socialLinks),
    []
  );

  useEffect(() => {
    try {
      const root = document.documentElement;
      root.lang = locale;
      root.dir = locale === 'ar' ? 'rtl' : 'ltr';
      localStorage.setItem('mivra_lang', locale);
    } catch {
      // Ignore storage or DOM failures in restricted contexts
    }
  }, [locale]);

  useEffect(() => {
    try {
      const root = document.documentElement;
      root.classList.toggle('dark', theme === 'dark');
      localStorage.setItem('mivra_theme', theme);
    } catch {
      // Ignore storage or DOM failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    try {
      const isIOS = detectAppleMobileDevice(
        navigator.userAgent || '',
        navigator.platform || '',
        navigator.maxTouchPoints || 0
      );
      if (isIOS) {
        document.documentElement.setAttribute('data-ios', 'true');
      } else {
        document.documentElement.removeAttribute('data-ios');
      }
    } catch {
      // Ignore navigator access errors
    }
  }, []);

  const clearPendingUnlock = useCallback(() => {
    if (cleanupUnlockRef.current) {
      cleanupUnlockRef.current();
      cleanupUnlockRef.current = null;
    }
  }, []);

  const attachFirstGestureUnlock = useCallback(() => {
    clearPendingUnlock();

    const events: (keyof WindowEventMap)[] = [
      'pointerdown',
      'touchend',
      'click',
      'keydown',
    ];

    const handleFirstGesture = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (target && target.closest('[data-testid="audio-toggle"]')) {
        return;
      }

      if (!musicEnabledRef.current || !audioEngineRef.current) {
        clearPendingUnlock();
        return;
      }

      audioEngineRef.current.start(0.6);

      if (audioEngineRef.current.isUnlocked()) {
        clearPendingUnlock();
      }
    };

    for (const evt of events) {
      window.addEventListener(evt, handleFirstGesture, {
        capture: true,
        passive: true,
      });
    }

    cleanupUnlockRef.current = () => {
      for (const evt of events) {
        window.removeEventListener(evt, handleFirstGesture, {capture: true});
      }
    };
  }, [clearPendingUnlock]);

  useEffect(() => {
    const engine = new AmbientSoundscapeEngine();
    audioEngineRef.current = engine;

    const unsubscribe = engine.subscribe((running) => {
      setIsAudioRunning(running);
      if (running) {
        clearPendingUnlock();
      }
    });

    if (musicEnabledRef.current) {
      const startedImmediately = engine.tryAutoStart();
      if (!startedImmediately) {
        attachFirstGestureUnlock();
      }
    }

    const handleVisibilityChange = () => {
      const currentEngine = audioEngineRef.current;
      if (!currentEngine) return;

      if (document.hidden) {
        if (currentEngine.isPlaying()) {
          currentEngine.pause(0.35);
        }
      } else if (musicEnabledRef.current && currentEngine.isUnlocked()) {
        currentEngine.start(0.6);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      unsubscribe();
      clearPendingUnlock();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      engine.dispose();
      audioEngineRef.current = null;
    };
  }, [attachFirstGestureUnlock, clearPendingUnlock]);

  const handleToggleAudio = useCallback(() => {
    if (!audioEngineRef.current) {
      const engine = new AmbientSoundscapeEngine((running) => {
        setIsAudioRunning(running);
      });
      audioEngineRef.current = engine;
    }
    const engine = audioEngineRef.current;

    if (musicEnabledRef.current) {
      clearPendingUnlock();
      musicEnabledRef.current = false;
      setIsMusicEnabled(false);
      persistMusicPreference(false);
      engine.pause(0.35);
      setIsAudioRunning(false);
    } else {
      clearPendingUnlock();
      musicEnabledRef.current = true;
      setIsMusicEnabled(true);
      persistMusicPreference(true);
      engine.start(0.6);
    }
  }, [clearPendingUnlock]);

  const handleToggleLocale = useCallback(() => {
    setLocale((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    try {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    } catch {
      const target = document.getElementById(sectionId);
      target?.scrollIntoView();
    }
  }, []);

  return (
    <div className="relative min-h-screen min-h-[100dvh] bg-[#FAFAFA] text-[#0F172A] transition-colors duration-200 dark:bg-[#050708] dark:text-[#F8FAFC]">
      <MivraCubeParticles theme={theme} />

      <div className="relative z-[1]">
        <TopBar
          locale={locale}
          theme={theme}
          copy={copy}
          drawerOpen={drawerOpen}
          musicEnabled={isMusicEnabled}
          audioRunning={isAudioRunning}
          onToggleLocale={handleToggleLocale}
          onToggleTheme={handleToggleTheme}
          onToggleAudio={handleToggleAudio}
          onOpenDrawer={() => setDrawerOpen(true)}
          onNavigateSection={handleNavigateSection}
        />

        <NavigationDrawer
          open={drawerOpen}
          locale={locale}
          copy={copy}
          apps={resolvedApps}
          onClose={() => setDrawerOpen(false)}
          onNavigateSection={handleNavigateSection}
          onOpenDownload={setDownloadModalApp}
        />

        <main>
          <HeroSection copy={copy} onNavigateSection={handleNavigateSection} />
          <EcosystemShowcase
            locale={locale}
            copy={copy}
            apps={resolvedApps}
            onOpenDownload={setDownloadModalApp}
          />
          <MivraQuestShowcase locale={locale} theme={theme} />
          <PhilosophySection copy={copy} />
        </main>

        <Footer
          locale={locale}
          copy={copy}
          apps={resolvedApps}
          socialLinks={activeSocialLinks}
          onOpenDownload={setDownloadModalApp}
        />

        <AppDownloadModal
          app={downloadModalApp}
          locale={locale}
          copy={copy}
          onClose={() => setDownloadModalApp(null)}
        />

        <OfflineIndicator copy={copy} />
      </div>
    </div>
  );
}
