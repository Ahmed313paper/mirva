import assert from 'node:assert/strict';
import test from 'node:test';
import {ECOSYSTEM_CONFIG} from '../config/ecosystem';
import {TRANSLATIONS} from '../config/i18n';
import {
  AMBIENT_CHORD_PROGRESSION,
  AMBIENT_COMPRESSOR_CONFIG,
  AMBIENT_LOWPASS_HZ_DESKTOP,
  AMBIENT_LOWPASS_HZ_MOBILE,
  AMBIENT_MASTER_GAIN_DESKTOP,
  AMBIENT_MASTER_GAIN_MOBILE,
  AMBIENT_STORAGE_KEY,
  AmbientSoundscapeEngine,
  configureIosAudioSession,
  getChordByStep,
  persistMusicPreference,
  readInitialMusicPreference,
  resolveAmbientAudioProfile,
} from './ambientAudio';
import {
  detectAppleMobileDevice,
  isPlaceholderOrEmptyUrl,
  normalizeExternalUrl,
  resolveActiveSocialLinks,
  resolveAppEntry,
} from './ecosystem';
import {
  detectClientPlatform,
  findMatchingAppRelease,
  formatReleaseVersion,
} from './githubReleases';

test('detects Arabic template placeholders and empty URLs', () => {
  assert.equal(isPlaceholderOrEmptyUrl('[ضع_رابط_احمد_بيبر_هنا]'), true);
  assert.equal(isPlaceholderOrEmptyUrl('[ضع_رابط_قلمي_هنا]'), true);
  assert.equal(isPlaceholderOrEmptyUrl('   '), true);
  assert.equal(isPlaceholderOrEmptyUrl(''), true);
  assert.equal(isPlaceholderOrEmptyUrl('https://ahmed-paper.vercel.app/'), false);
});

test('rejects unsafe protocols and invalid URLs', () => {
  assert.equal(normalizeExternalUrl('javascript:alert(1)'), null);
  assert.equal(normalizeExternalUrl('not a url'), null);
  assert.equal(
    normalizeExternalUrl('https://ahmed-paper.vercel.app/'),
    'https://ahmed-paper.vercel.app/'
  );
});

test("resolves Ahmed's Paper V3.2 live URL and icon configuration", () => {
  const ahmedsPaper = ECOSYSTEM_CONFIG.apps.find((a) => a.id === 'ahmeds-paper')!;
  const resolved = resolveAppEntry(ahmedsPaper);
  assert.equal(resolved.effectiveStatus, 'live');
  assert.equal(resolved.version, 'V3.2');
  assert.equal(resolved.resolvedUrl, 'https://ahmed-paper.vercel.app/');
  assert.equal(resolved.iconSrc, '/ahmed-paper-icon.png');
  assert.equal(resolved.iconFallbackSrc, '/ahmed-paper-icon.png');
});

test('resolves Qalami V1.0 as live with Sapphire Blue accent, icon, and URL', () => {
  const qalami = ECOSYSTEM_CONFIG.apps.find((a) => a.id === 'qalami')!;
  const resolved = resolveAppEntry(qalami);
  assert.equal(resolved.effectiveStatus, 'live');
  assert.equal(resolved.version, 'V1.0');
  assert.equal(resolved.accent, '#2563EB');
  assert.equal(resolved.resolvedUrl, 'https://qalamy.vercel.app/');
  assert.equal(resolved.iconSrc, '/qalami-icon.png');
  assert.equal(TRANSLATIONS.ar.showcase.apps.qalami.statusLive, 'متاح الآن');
  assert.equal(TRANSLATIONS.en.showcase.apps.qalami.statusLive, 'Available Now');
});

test('resolves Tayf V1.0 as live with Solar-Gold #FFB800 accent, icon, and URL', () => {
  const tayf = ECOSYSTEM_CONFIG.apps.find((a) => a.id === 'tayf')!;
  const resolved = resolveAppEntry(tayf);
  assert.equal(resolved.effectiveStatus, 'live');
  assert.equal(resolved.version, 'V1.0');
  assert.equal(resolved.accent, '#FFB800');
  assert.equal(resolved.resolvedUrl, 'https://tayf-seven.vercel.app/');
  assert.equal(resolved.iconSrc, '/tayf-icon.png');
  assert.equal(TRANSLATIONS.ar.showcase.apps.tayf.features.length, 4);
  assert.equal(TRANSLATIONS.en.showcase.apps.tayf.features.length, 4);
});

test('keeps app entry coming_soon if explicitly marked coming_soon', () => {
  const qalami = ECOSYSTEM_CONFIG.apps.find((a) => a.id === 'qalami')!;
  const resolved = resolveAppEntry({
    ...qalami,
    status: 'coming_soon',
  });
  assert.equal(resolved.effectiveStatus, 'coming_soon');
});

test('configures official MIRVA contact email and MIRVA/ميرفا brand wordmarks', () => {
  assert.equal(ECOSYSTEM_CONFIG.brand.nameEn, 'MIRVA');
  assert.equal(ECOSYSTEM_CONFIG.brand.nameAr, 'ميرفا');
  assert.equal(TRANSLATIONS.ar.brandWordmark, 'MIRVA');
  assert.equal(TRANSLATIONS.en.brandWordmark, 'MIRVA');
  assert.equal(ECOSYSTEM_CONFIG.contact.email, 'dae55ser@gmail.com');
});

test('hides placeholder social links and keeps configured valid links', () => {
  assert.deepEqual(resolveActiveSocialLinks(ECOSYSTEM_CONFIG.socialLinks), []);

  const withTelegram = resolveActiveSocialLinks([
    ...ECOSYSTEM_CONFIG.socialLinks.slice(0, 1),
    {
      id: 'telegram',
      labelEn: 'Telegram',
      labelAr: 'تيليغرام',
      url: 'https://t.me/mivra_apps',
    },
  ]);
  assert.equal(withTelegram.length, 1);
  assert.equal(withTelegram[0].id, 'telegram');
  assert.equal(withTelegram[0].resolvedUrl, 'https://t.me/mivra_apps');
});

test('detects iPhone, iPad, and iPadOS desktop-UA devices accurately', () => {
  assert.equal(
    detectAppleMobileDevice('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)'),
    true
  );
  assert.equal(
    detectAppleMobileDevice('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 'MacIntel', 5),
    true
  );
  assert.equal(
    detectAppleMobileDevice('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 'MacIntel', 0),
    false
  );
});

test('ambient audio progression wraps cleanly and adapts gain and EQ for mobile vs desktop', () => {
  const desktopProfile = resolveAmbientAudioProfile(false);
  const mobileProfile = resolveAmbientAudioProfile(true);

  assert.equal(desktopProfile.masterGain, AMBIENT_MASTER_GAIN_DESKTOP);
  assert.equal(desktopProfile.masterGain, 0.065);
  assert.equal(desktopProfile.lowpassHz, AMBIENT_LOWPASS_HZ_DESKTOP);
  assert.equal(desktopProfile.lowpassHz, 720);
  assert.equal(desktopProfile.presenceGainDb, 0);

  assert.equal(mobileProfile.masterGain, AMBIENT_MASTER_GAIN_MOBILE);
  assert.equal(mobileProfile.masterGain, 0.20);
  assert.equal(mobileProfile.lowpassHz, AMBIENT_LOWPASS_HZ_MOBILE);
  assert.equal(mobileProfile.lowpassHz, 980);
  assert.equal(mobileProfile.presenceFreqHz, 1150);
  assert.equal(mobileProfile.presenceQ, 0.9);
  assert.equal(mobileProfile.presenceGainDb, 3.5);

  assert.deepEqual(AMBIENT_COMPRESSOR_CONFIG, {
    threshold: -20,
    knee: 12,
    ratio: 4,
    attack: 0.01,
    release: 0.25,
  });

  assert.doesNotThrow(() => configureIosAudioSession());
  assert.equal(getChordByStep(0).name, 'Cmaj9');
  assert.equal(getChordByStep(AMBIENT_CHORD_PROGRESSION.length).name, 'Cmaj9');
  assert.equal(getChordByStep(-1).name, 'Em7');

  const states: boolean[] = [];
  const engine = new AmbientSoundscapeEngine();
  const unsub = engine.subscribe((running) => states.push(running));
  assert.deepEqual(states, [false]);
  assert.equal(engine.isRunning(), false);
  unsub();
  engine.dispose();
});

test("Ahmed's Paper showcase keeps 3 clean feature pills without Xodo reference", () => {
  const arFeatures = TRANSLATIONS.ar.showcase.apps['ahmeds-paper'].features;
  const enFeatures = TRANSLATIONS.en.showcase.apps['ahmeds-paper'].features;
  assert.equal(arFeatures.length, 3);
  assert.equal(enFeatures.length, 3);
  assert.equal(arFeatures.some((f) => /xodo|زوم/i.test(f)), false);
  assert.equal(enFeatures.some((f) => /xodo|zoom/i.test(f)), false);
});

test('ambient music preference defaults to true and persists across toggles safely', () => {
  const map = new Map<string, string>();
  const mockStorage = {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, val: string) => {
      map.set(key, val);
    },
  };

  assert.equal(readInitialMusicPreference(mockStorage), true);
  persistMusicPreference(false, mockStorage);
  assert.equal(map.get(AMBIENT_STORAGE_KEY), 'false');
  assert.equal(readInitialMusicPreference(mockStorage), false);
  persistMusicPreference(true, mockStorage);
  assert.equal(readInitialMusicPreference(mockStorage), true);

  const throwingStorage = {
    getItem: () => {
      throw new Error('blocked');
    },
    setItem: () => {
      throw new Error('blocked');
    },
  };
  assert.equal(readInitialMusicPreference(throwingStorage), true);
  assert.doesNotThrow(() => persistMusicPreference(false, throwingStorage));
});

test('configures bilingual Games navigation labels and MIRVA Quest URL', async () => {
  assert.equal(TRANSLATIONS.ar.nav.games, 'الألعاب');
  assert.equal(TRANSLATIONS.en.nav.games, 'Games');
  const mod = await import('../components/MivraQuestShowcase');
  assert.equal(mod.MIVRA_QUEST_URL, 'https://mirvax-quest.vercel.app');
});

test('configures Miqyas V1.2 with Royal Purple #7C3AED/#8B5CF6 palette, live URL, local icon, and bilingual features', () => {
  const miqyas = ECOSYSTEM_CONFIG.apps.find((a) => a.id === 'miqyas')!;
  assert.ok(miqyas);
  const resolved = resolveAppEntry(miqyas);
  assert.equal(resolved.effectiveStatus, 'live');
  assert.equal(resolved.resolvedUrl, 'https://miqyasx.vercel.app/');
  assert.equal(miqyas.version, 'V1.2');
  assert.equal(miqyas.accent, '#7C3AED');
  assert.equal(miqyas.accentHover, '#8B5CF6');
  assert.equal(miqyas.iconSrc, '/assets/aistudio/1796414593440.jpg_b1753725.jpeg');

  assert.equal(TRANSLATIONS.ar.showcase.apps.miqyas.title, 'مِقياس — Miqyas');
  assert.equal(TRANSLATIONS.en.showcase.apps.miqyas.title, 'Miqyas');
  assert.equal(TRANSLATIONS.ar.showcase.apps.miqyas.features.length, 6);
  assert.equal(TRANSLATIONS.en.showcase.apps.miqyas.features.length, 6);
  assert.equal(TRANSLATIONS.ar.showcase.apps.miqyas.ctaLive, 'افتح مقياس');
  assert.equal(TRANSLATIONS.en.showcase.apps.miqyas.ctaLive, 'Open Miqyas');
});

test('matches Miqyas GitHub Releases and falls back cleanly when absent', () => {
  assert.equal(formatReleaseVersion('miqyas-v1.2'), 'V1.2');
  assert.equal(formatReleaseVersion('v1.3.1'), 'V1.3.1');

  const matched = findMatchingAppRelease(
    [
      {
        tag_name: 'qalami-v1.0',
        name: 'Qalami V1.0',
        html_url: 'https://github.com/Ahmed313paper/mivra-releases/releases/tag/qalami-v1.0',
        assets: [
          {
            name: 'qalami-v1.0.apk',
            browser_download_url: 'https://example.com/qalami.apk',
          },
        ],
      },
      {
        tag_name: 'miqyas-v1.2',
        name: 'Miqyas V1.2',
        html_url: 'https://github.com/Ahmed313paper/mivra-releases/releases/tag/miqyas-v1.2',
        assets: [
          {
            name: 'miqyas-v1.2.apk',
            browser_download_url: 'https://example.com/miqyas-v1.2.apk',
          },
        ],
      },
    ],
    ['miqyas', 'مقياس']
  );

  assert.equal(matched.version, 'V1.2');
  assert.equal(matched.apkUrl, 'https://example.com/miqyas-v1.2.apk');
  assert.equal(
    matched.releaseUrl,
    'https://github.com/Ahmed313paper/mivra-releases/releases/tag/miqyas-v1.2'
  );

  const fallback = findMatchingAppRelease([], ['miqyas']);
  assert.equal(fallback.version, null);
  assert.equal(fallback.apkUrl, null);
  assert.equal(
    fallback.releaseUrl,
    'https://github.com/Ahmed313paper/mivra-releases/releases'
  );
});

test('detects Android/HarmonyOS, iOS/iPadOS, and Desktop platforms for download instructions', () => {
  assert.equal(
    detectClientPlatform('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36'),
    'android'
  );
  assert.equal(
    detectClientPlatform('Mozilla/5.0 (Linux; HarmonyOS 4.0; HUAWEI) AppleWebKit/537.36'),
    'android'
  );
  assert.equal(
    detectClientPlatform('Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X)'),
    'ios'
  );
  assert.equal(
    detectClientPlatform('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 'MacIntel', 5),
    'ios'
  );
  assert.equal(
    detectClientPlatform('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/125.0.0.0'),
    'desktop'
  );
});

test('orders all 9 ecosystem apps cleanly with Zimam and Mada, live URLs, accents, and attached icons', () => {
  assert.deepEqual(
    ECOSYSTEM_CONFIG.apps.map((a) => a.id),
    ['ahmeds-paper', 'qalami', 'tayf', 'miqyas', 'nasag', 'muhawwil', 'dirham', 'zimam', 'mada']
  );

  const nasag = resolveAppEntry(ECOSYSTEM_CONFIG.apps.find((a) => a.id === 'nasag')!);
  assert.equal(nasag.effectiveStatus, 'live');
  assert.equal(nasag.version, 'V1.0');
  assert.equal(nasag.accent, '#EA288C');
  assert.equal(nasag.resolvedUrl, 'https://nasag-iota.vercel.app/');
  assert.equal(nasag.iconSrc, '/assets/aistudio/1796421126804.jpg_5bfb077f.jpeg');
  assert.equal(TRANSLATIONS.ar.showcase.apps.nasag.title, 'نسق – Nasag');
  assert.equal(TRANSLATIONS.en.showcase.apps.nasag.title, 'Nasag');
  assert.equal(TRANSLATIONS.ar.showcase.apps.nasag.features.length, 3);
  assert.equal(TRANSLATIONS.en.showcase.apps.nasag.features.length, 3);
  assert.equal(TRANSLATIONS.ar.showcase.apps.nasag.ctaLive, 'افتح نسق');
  assert.equal(TRANSLATIONS.en.showcase.apps.nasag.ctaLive, 'Open Nasag');

  const muhawwil = resolveAppEntry(ECOSYSTEM_CONFIG.apps.find((a) => a.id === 'muhawwil')!);
  assert.equal(muhawwil.effectiveStatus, 'live');
  assert.equal(muhawwil.version, 'V1.0');
  assert.equal(muhawwil.accent, '#5B6472');
  assert.equal(muhawwil.resolvedUrl, 'https://mhawwel.vercel.app/');
  assert.equal(muhawwil.iconSrc, '/assets/aistudio/1796938876492_d22f548f.jpg');
  assert.equal(TRANSLATIONS.ar.showcase.apps.muhawwil.title, 'مُحوّل – Muhawwil');
  assert.equal(TRANSLATIONS.en.showcase.apps.muhawwil.title, 'Muhawwil');
  assert.equal(TRANSLATIONS.ar.showcase.apps.muhawwil.features.length, 4);
  assert.equal(TRANSLATIONS.en.showcase.apps.muhawwil.features.length, 4);
  assert.equal(TRANSLATIONS.ar.showcase.apps.muhawwil.ctaLive, 'افتح مُحوّل');
  assert.equal(TRANSLATIONS.en.showcase.apps.muhawwil.ctaLive, 'Open Muhawwil');

  const dirham = resolveAppEntry(ECOSYSTEM_CONFIG.apps.find((a) => a.id === 'dirham')!);
  assert.equal(dirham.effectiveStatus, 'live');
  assert.equal(dirham.version, 'V1.0');
  assert.equal(dirham.accent, '#52270A');
  assert.equal(dirham.resolvedUrl, 'https://dirham-sand.vercel.app/');
  assert.equal(dirham.iconSrc, '/assets/aistudio/1796931154945_c7f1bf42.jpg');
  assert.equal(TRANSLATIONS.ar.showcase.apps.dirham.title, 'دِرهَم – Dirham');
  assert.equal(TRANSLATIONS.en.showcase.apps.dirham.title, 'Dirham');
  assert.equal(TRANSLATIONS.ar.showcase.apps.dirham.features.length, 3);
  assert.equal(TRANSLATIONS.en.showcase.apps.dirham.features.length, 3);
  assert.equal(TRANSLATIONS.ar.showcase.apps.dirham.ctaLive, 'افتح دِرهَم');
  assert.equal(TRANSLATIONS.en.showcase.apps.dirham.ctaLive, 'Open Dirham');

  const zimam = resolveAppEntry(ECOSYSTEM_CONFIG.apps.find((a) => a.id === 'zimam')!);
  assert.equal(zimam.effectiveStatus, 'live');
  assert.equal(zimam.version, 'V1.0');
  assert.equal(zimam.accent, '#EB530A');
  assert.equal(zimam.resolvedUrl, 'https://zimam-psi.vercel.app/');
  assert.equal(zimam.iconSrc, '/assets/aistudio/1796986487498_636e102a.jpg');
  assert.equal(TRANSLATIONS.ar.showcase.apps.zimam.title, 'زمام — Zimam');
  assert.equal(TRANSLATIONS.en.showcase.apps.zimam.title, 'Zimam');
  assert.equal(TRANSLATIONS.ar.showcase.apps.zimam.features.length, 3);
  assert.equal(TRANSLATIONS.en.showcase.apps.zimam.features.length, 3);
  assert.equal(TRANSLATIONS.ar.showcase.apps.zimam.ctaLive, 'افتح زمام');
  assert.equal(TRANSLATIONS.en.showcase.apps.zimam.ctaLive, 'Open Zimam');

  const mada = resolveAppEntry(ECOSYSTEM_CONFIG.apps.find((a) => a.id === 'mada')!);
  assert.equal(mada.effectiveStatus, 'live');
  assert.equal(mada.version, 'V1.0');
  assert.equal(mada.accent, '#048A55');
  assert.equal(mada.resolvedUrl, 'https://mada-six.vercel.app/');
  assert.equal(mada.iconSrc, '/assets/aistudio/1797015156976_9c213c7b.jpg');
  assert.equal(TRANSLATIONS.ar.showcase.apps.mada.title, 'مدى — Mada');
  assert.equal(TRANSLATIONS.en.showcase.apps.mada.title, 'Mada');
  assert.equal(TRANSLATIONS.ar.showcase.apps.mada.features.length, 3);
  assert.equal(TRANSLATIONS.en.showcase.apps.mada.features.length, 3);
  assert.equal(TRANSLATIONS.ar.showcase.apps.mada.ctaLive, 'افتح مدى');
  assert.equal(TRANSLATIONS.en.showcase.apps.mada.ctaLive, 'Open Mada');
});




