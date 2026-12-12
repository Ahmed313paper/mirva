export type Locale = 'ar' | 'en';
export type ThemeMode = 'dark' | 'light';

export interface AppCopy {
  statusLive: string;
  statusComingSoon: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  ctaLive: string;
  ctaComingSoon: string;
}

export interface TranslationDictionary {
  brandWordmark: string;
  brandTitle: string;
  nav: {
    home: string;
    apps: string;
    games: string;
    philosophy: string;
    contact: string;
  };
  controls: {
    switchLang: string;
    switchLangAria: string;
    toggleThemeDark: string;
    toggleThemeLight: string;
    toggleAudioAria: string;
    audioOnLabel: string;
    audioOffLabel: string;
    openMenu: string;
    closeMenu: string;
    installApp: string;
    installIOS: string;
    iosGuideTitle: string;
    iosGuideStep1: string;
    iosGuideStep2: string;
    iosGuideClose: string;
    offlineBadge: string;
    errorTitle: string;
    errorBody: string;
    errorReload: string;
  };
  drawer: {
    ecosystemLabel: string;
    navigationLabel: string;
    switcherLabel: string;
    contactLabel: string;
    footerStatus: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  showcase: {
    sectionTitle: string;
    sectionSubtitle: string;
    allAppsTab: string;
    upcomingBanner: string;
    apps: {
      'ahmeds-paper': AppCopy;
      qalami: AppCopy;
      tayf: AppCopy;
      miqyas: AppCopy;
      nasag: AppCopy;
      muhawwil: AppCopy;
      dirham: AppCopy;
      zimam: AppCopy;
      mada: AppCopy;
    };
  };
  downloads: {
    buttonLabel: string;
    modalTitlePrefix: string;
    modalSubtitle: string;
    closeLabel: string;
    loadingRelease: string;
    latestVersionLabel: string;
    recommendedBadge: string;
    androidTitle: string;
    androidBody: string;
    androidDirectCta: string;
    androidFallbackCta: string;
    iosTitle: string;
    iosStep1: string;
    iosStep2: string;
    iosOpenWebCta: string;
    desktopTitle: string;
    desktopBody: string;
    desktopInstallCta: string;
    desktopFallbackNote: string;
    releasesPageLink: string;
    webUrlPendingNote: string;
  };
  philosophy: {
    sectionTitle: string;
    sectionSubtitle: string;
    pillars: {
      id: 'privacy' | 'performance' | 'minimalism';
      index: string;
      title: string;
      body: string;
    }[];
  };
  contact: {
    title: string;
    subtitle: string;
    sendEmail: string;
    copyEmail: string;
    copied: string;
  };
  footer: {
    tagline: string;
    copyright: string;
    onlineStatus: string;
    offlineStatus: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  ar: {
    brandWordmark: 'MIRVA',
    brandTitle: 'منظومة ميرفا',
    nav: {
      home: 'الرئيسية',
      apps: 'التطبيقات',
      games: 'الألعاب',
      philosophy: 'فلسفة ميرفا',
      contact: 'تواصل معنا',
    },
    controls: {
      switchLang: 'EN',
      switchLangAria: 'Switch language to English',
      toggleThemeDark: 'التبديل إلى الوضع الداكن',
      toggleThemeLight: 'التبديل إلى الوضع الفاتح',
      toggleAudioAria: 'Toggle ambient music',
      audioOnLabel: 'تشغيل الصوت الهادئ',
      audioOffLabel: 'إيقاف الصوت الهادئ',
      openMenu: 'فتح قائمة التنقل',
      closeMenu: 'إغلاق قائمة التنقل',
      installApp: 'تثبيت التطبيق',
      installIOS: 'تثبيت على iOS',
      iosGuideTitle: 'التثبيت على iPhone / iPad',
      iosGuideStep1: 'اضغط على زر المشاركة (Share) في شريط سفاري.',
      iosGuideStep2: 'مرّر للأسفل واختر «إضافة إلى الشاشة الرئيسية».',
      iosGuideClose: 'إغلاق',
      offlineBadge: 'وضع عدم الاتصال — يتم استخدام النسخة المحلية المحفوظة.',
      errorTitle: 'حدث خطأ غير متوقع',
      errorBody: 'نعتذر عن هذا الخلل البسيط. يمكنك إعادة تحميل الصفحة لاستعادة التجربة.',
      errorReload: 'إعادة التحميل',
    },
    drawer: {
      ecosystemLabel: 'منظومة ميرفا',
      navigationLabel: 'التنقل السريع',
      switcherLabel: 'تطبيقات المنظومة',
      contactLabel: 'تواصل معنا',
      footerStatus: '100% محلي وخاص · بدون إعلانات',
    },
    hero: {
      eyebrow: 'منظومة تطبيقات محلية ومصقولة',
      headline: 'ميرفا — أدوات رقمية هادئة، صُمّمت لتبقى لك.',
      subtitle:
        'مجموعة متكاملة من تطبيقات الويب والهاتف فائقة السرعة والجاهزة للعمل دون إنترنت؛ صُمّمت للقراءة والكتابة والدراسة بتركيز كامل دون ضجيج أو حسابات أو تتبّع.',
      primaryCta: 'استكشف التطبيقات',
      secondaryCta: 'فلسفة ميرفا',
    },
    showcase: {
      sectionTitle: 'تطبيقات المنظومة',
      sectionSubtitle: 'أدوات متخصصة تعمل بكفاءة محلية على جهازك، بواجهات صافية وتركيز كامل على المهمة.',
      allAppsTab: 'جميع التطبيقات',
      upcomingBanner: 'المزيد من أدوات ميرفا قيد التطوير...',
      apps: {
        'ahmeds-paper': {
          statusLive: 'متاح الآن',
          statusComingSoon: 'قريباً',
          title: "Ahmed's Paper",
          subtitle: 'أحمد بيبر',
          description:
            'قارئ واستوديو PDF ومستندات سريع يعمل بالكامل داخل جهازك بدون إنترنت، مع استجابة سلسة للكتابة والشرح والتنقل.',
          features: [
            '8 أدوات PDF والكتيّب',
            'وضع الشرح والليزر',
            'خصوصية محلية 100%',
          ],
          ctaLive: "افتح Ahmed's Paper",
          ctaComingSoon: 'قريباً في المنظومة',
        },
        qalami: {
          statusLive: 'متاح الآن',
          statusComingSoon: 'قريباً',
          title: 'قلمي — Qalami',
          subtitle: 'Qalami',
          description:
            'مساحة كتابة وتدوين نظيفة وهادئة لصياغة الأفكار والملاحظات والنصوص بتركيز تام دون تشتيت.',
          features: ['كتابة بلا تشتيت', 'حفظ محلي فوري', 'تنظيم مرن'],
          ctaLive: 'افتح قلمي',
          ctaComingSoon: 'قريباً في المنظومة',
        },
        tayf: {
          statusLive: 'متاح الآن',
          statusComingSoon: 'قريباً',
          title: 'طَيف — Tayf',
          subtitle: 'Tayf',
          description:
            'استوديو التصميم الجرافيكي وتعديل الصور المتكامل بنظام الطبقات الاحترافي، التيبوغرافي العربي، والمحرك المتجهي الهجين (Vector) — يعمل محلياً 100%.',
          features: [
            'نظام الطبقات والدمج',
            'تيبوغرافي عربي متقدم',
            'محرك Vector هجين',
            'تعديل صور غير تدميري',
          ],
          ctaLive: 'افتح طَيف',
          ctaComingSoon: 'قريباً في المنظومة',
        },
        miqyas: {
          statusLive: 'متاح الآن',
          statusComingSoon: 'قريباً',
          title: 'مِقياس — Miqyas',
          subtitle: 'الرفيق الهندسي والحاسبة المعمارية المتكاملة',
          description:
            'تطبيق هندسي محلي بالكامل يجمع الحاسبة العلمية المتطورة (المعادلات، التفاضل والتكامل، والمصفوفات)، محرّك مقاييس الرسم، حلّال الدرج والمنحدرات، المساحات والحجوم، نسب البناء والفراغ، ومحوّل الوحدات العالمي — سريع وبدون إنترنت أو تتبع.',
          features: [
            'حاسبة علمية ومصفوفات (mathjs)',
            'محرّك مقاييس الرسم (A0–A4)',
            'حلّال الدرج والمنحدرات',
            'المساحات ونسب البناء والفراغ',
            'محوّل وحدات عالمي + مفكرة مشاريع',
            'يعمل محلياً 100% بدون إنترنت',
          ],
          ctaLive: 'افتح مقياس',
          ctaComingSoon: 'قريباً في المنظومة',
        },
        nasag: {
          statusLive: 'متاح الآن',
          statusComingSoon: 'قريباً',
          title: 'نسق – Nasag',
          subtitle: 'Nasag',
          description:
            'منظّم الوقت والمهام والعادات اليومية؛ مساحة هادئة لترتيب جدولك الدراسي والعملي، تتبّع الإنجاز، وجلسات التركيز العميق — يعمل محلياً 100% دون حسابات أو إشعارات مزعجة.',
          features: [
            'تنظيم المهام والروتين اليومي',
            'مؤقت تركيز وإيقاع إنجاز',
            'خصوصية محلية 100%',
          ],
          ctaLive: 'افتح نسق',
          ctaComingSoon: 'قريباً في المنظومة',
        },
        muhawwil: {
          statusLive: 'متاح الآن',
          statusComingSoon: 'قريباً',
          title: 'مُحوّل – Muhawwil',
          subtitle: 'Muhawwil',
          description:
            'مختبر التحويل المركزي الشامل للصور والمستندات والوسائط؛ يضغط ويحوّل صيغ الصور وملفات PDF والصوتيات مباشرة داخل متصفحك بسرعة فائقة دون رفع أي ملف إلى خادم خارجي.',
          features: [
            'تحويل وضغط الصور (PNG/WEBP/ICO)',
            'دمج وتقسيم وتحويل PDF',
            'استخراج وتحويل الصوتيات',
            'معالجة محلية 100% بدون رفع',
          ],
          ctaLive: 'افتح مُحوّل',
          ctaComingSoon: 'قريباً في المنظومة',
        },
        dirham: {
          statusLive: 'متاح الآن',
          statusComingSoon: 'قريباً',
          title: 'دِرهَم – Dirham',
          subtitle: 'Dirham',
          description:
            'مدير المصاريف الشخصية والادخار والديون بخصوصية مطلقة؛ يحسب الحد اليومي الآمن للإنفاق، ويفصل حصالات الادخار وسجل الديون داخل جهازك فقط بلا ربط بنكي أو تتبع.',
          features: [
            'الحد اليومي الآمن للمصاريف',
            'حصالات الادخار وسجل الديون',
            'خصوصية مالية محلية 100%',
          ],
          ctaLive: 'افتح دِرهَم',
          ctaComingSoon: 'قريباً في المنظومة',
        },
        zimam: {
          statusLive: 'متاح الآن',
          statusComingSoon: 'قريباً',
          title: 'زمام — Zimam',
          subtitle: 'Zimam',
          description:
            'نظام محلي لإدارة المهام والعادات وتنظيم الأولويات اليومية؛ يمنحك السيطرة الكاملة على وقتك وجدولك بواجهة سريعة وهادئة تعمل 100% على جهازك بدون حسابات أو تتبع.',
          features: [
            'إدارة ذكية للمهام والأولويات',
            'تتبع العادات والجدول اليومي',
            'خصوصية محلية 100% بدون إنترنت',
          ],
          ctaLive: 'افتح زمام',
          ctaComingSoon: 'قريباً في المنظومة',
        },
        mada: {
          statusLive: 'متاح الآن',
          statusComingSoon: 'قريباً',
          title: 'مدى — Mada',
          subtitle: 'Mada',
          description:
            'مشغّل وسائط محلي فائق السلاسة للفيديو والصوتيات؛ مصمّم لتجربة مشاهدة واستماع نقية مع تنظيم ذكي للمجلدات وتشغيل في الخلفية يعمل 100% بدون إنترنت أو إعلانات.',
          features: [
            'مشغّل فيديو وصوتيات فائق السلاسة',
            'تنظيم ذكي للمجلدات وقوائم التشغيل',
            'تشغيل في الخلفية وخصوصية محلية 100%',
          ],
          ctaLive: 'افتح مدى',
          ctaComingSoon: 'قريباً في المنظومة',
        },
      },
    },
    downloads: {
      buttonLabel: 'تحميل التطبيق',
      modalTitlePrefix: 'مركز التحميل والتثبيت',
      modalSubtitle: 'اختر الطريقة المناسبة لجهازك لتشغيل التطبيق محلياً وبدون إنترنت.',
      closeLabel: 'إغلاق',
      loadingRelease: 'جارٍ التحقق من أحدث إصدار...',
      latestVersionLabel: 'الإصدار',
      recommendedBadge: 'الموصى به لجهازك',
      androidTitle: 'أندرويد وهارموني (Android / HarmonyOS APK)',
      androidBody: 'ثبّت حزمة APK الرسمية للعمل المحلي السريع دون متصفح.',
      androidDirectCta: 'تنزيل حزمة APK المباشرة',
      androidFallbackCta: 'عرض الإصدارات على GitHub',
      iosTitle: 'آيفون وآيباد (iOS / iPadOS — Safari)',
      iosStep1: 'افتح التطبيق في متصفح Safari واضغط على زر المشاركة (Share).',
      iosStep2: 'مرّر للأسفل واختر «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).',
      iosOpenWebCta: 'فتح نسخة الويب في Safari',
      desktopTitle: 'سطح المكتب (Windows / macOS / Linux PWA)',
      desktopBody: 'ثبّت التطبيق كتطبيق سطح مكتب مستقل عبر المتصفح (Chrome / Edge).',
      desktopInstallCta: 'تثبيت تطبيق الويب (PWA)',
      desktopFallbackNote: 'من شريط العنوان في Chrome أو Edge اضغط على أيقونة التثبيت (+).',
      releasesPageLink: 'جميع إصدارات منظومة ميرفا على GitHub',
      webUrlPendingNote: 'رابط نسخة الويب قيد التفعيل النهائي — يتوفر التحميل عبر حزمة APK.',
    },
    philosophy: {
      sectionTitle: 'فلسفة ميرفا',
      sectionSubtitle: 'ثلاث ركائز معمارية تحكم كل سطر برمجي وكل تفصيل بصري في تطبيقاتنا.',
      pillars: [
        {
          id: 'privacy',
          index: '01.',
          title: 'خصوصية محلية 100%',
          body: 'ملفاتك وملاحظاتك تبقى على جهازك فقط — بلا حسابات إجبارية ولا خوادم تتبع أو جمع بيانات.',
        },
        {
          id: 'performance',
          index: '02.',
          title: 'أداء بمستوى التطبيقات الأصلية',
          body: 'خفة فائقة، عمل كامل بدون إنترنت (PWA)، واستجابة سلسة على أندرويد وآيفون والحاسوب.',
        },
        {
          id: 'minimalism',
          index: '03.',
          title: 'هدوء بصري مقصود',
          body: 'واجهات مصقولة تزيل الضجيج وتترك المساحة كاملة للقراءة والكتابة والإبداع.',
        },
      ],
    },
    contact: {
      title: 'تواصل معنا',
      subtitle: 'للاستفسارات والاقتراحات أو التعاون حول تطبيقات منظومة ميرفا، يسعدنا تواصلك المباشر.',
      sendEmail: 'راسلنا عبر البريد',
      copyEmail: 'نسخ البريد',
      copied: 'تم النسخ ✓',
    },
    footer: {
      tagline: 'منظومة تطبيقات محلية هادئة',
      copyright: 'صُمّم بشغف ودقة معمارية · © 2026 MIRVA',
      onlineStatus: 'جميع الأنظمة تعمل بكفاءة',
      offlineStatus: 'العمل المحلي دون إنترنت مفعّل',
    },
  },
  en: {
    brandWordmark: 'MIRVA',
    brandTitle: 'MIRVA Ecosystem',
    nav: {
      home: 'Home',
      apps: 'Apps',
      games: 'Games',
      philosophy: 'Philosophy',
      contact: 'Contact',
    },
    controls: {
      switchLang: 'ع',
      switchLangAria: 'التبديل إلى اللغة العربية',
      toggleThemeDark: 'Switch to Dark Mode',
      toggleThemeLight: 'Switch to Light Mode',
      toggleAudioAria: 'Toggle ambient music',
      audioOnLabel: 'Ambient Music On',
      audioOffLabel: 'Ambient Music Off',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      installApp: 'Install App',
      installIOS: 'Install on iOS',
      iosGuideTitle: 'Install on iPhone / iPad',
      iosGuideStep1: 'Tap the Share button in the Safari toolbar.',
      iosGuideStep2: 'Scroll down and tap "Add to Home Screen".',
      iosGuideClose: 'Close',
      offlineBadge: 'Offline Mode — Cached local portal active.',
      errorTitle: 'Something went wrong',
      errorBody: 'An unexpected issue occurred. Reload the page to restore the portal.',
      errorReload: 'Reload Page',
    },
    drawer: {
      ecosystemLabel: 'MIRVA Ecosystem',
      navigationLabel: 'Quick Navigation',
      switcherLabel: 'Direct App Switcher',
      contactLabel: 'Contact Us',
      footerStatus: '100% Local & Private · Ad-Free',
    },
    hero: {
      eyebrow: 'Calm Local-First Software Ecosystem',
      headline: 'MIRVA — Calm Digital Tools, Built to Stay Yours.',
      subtitle:
        'A minimalist suite of fast, offline-ready web and mobile apps built for reading, writing, and focused study without clutter, mandatory accounts, or tracking.',
      primaryCta: 'Explore Apps',
      secondaryCta: 'Mirva Philosophy',
    },
    showcase: {
      sectionTitle: 'The Ecosystem',
      sectionSubtitle: 'Focused instruments engineered to run locally on your device with clarity and speed.',
      allAppsTab: 'All Apps',
      upcomingBanner: 'More MIRVA tools are currently in development...',
      apps: {
        'ahmeds-paper': {
          statusLive: 'Live Now',
          statusComingSoon: 'Coming Soon',
          title: "Ahmed's Paper",
          subtitle: 'أحمد بيبر',
          description:
            'A fast, offline-first PDF reader and document studio running entirely on your device with fluid zoom, annotations, and study tools.',
          features: [
            '8 PDF & booklet tools',
            'Lecture & laser mode',
            '100% local privacy',
          ],
          ctaLive: "Open Ahmed's Paper",
          ctaComingSoon: 'Coming Soon to MIRVA',
        },
        qalami: {
          statusLive: 'Available Now',
          statusComingSoon: 'Coming Soon',
          title: 'Qalami',
          subtitle: 'قلمي',
          description:
            'A quiet, distraction-free writing and note-taking studio designed for drafting thoughts, manuscripts, and structured notes with total focus.',
          features: ['Distraction-free writing', 'Instant local save', 'Flexible organization'],
          ctaLive: 'Open Qalami',
          ctaComingSoon: 'Coming Soon to MIRVA',
        },
        tayf: {
          statusLive: 'Available Now',
          statusComingSoon: 'Coming Soon',
          title: 'Tayf',
          subtitle: 'طَيف',
          description:
            'Local-first graphic design & photo retouching studio with multi-layer blending, Arabic typography, and hybrid vector editing.',
          features: [
            'Layer & Blend System',
            'Arabic Typography',
            'Hybrid Vector Engine',
            'Non-Destructive Retouching',
          ],
          ctaLive: 'Launch Tayf',
          ctaComingSoon: 'Coming Soon to MIRVA',
        },
        miqyas: {
          statusLive: 'Available Now',
          statusComingSoon: 'Coming Soon',
          title: 'Miqyas',
          subtitle: 'All-in-One Engineering & Architectural Companion',
          description:
            'An offline-first engineering suite combining a Casio-class scientific calculator (equations, calculus & matrices), architectural scale engine, stairs & ramps solver, areas & volumes, built-to-void zoning, and a global unit converter — fast, local, and zero-tracking.',
          features: [
            'Pro Calculator & Matrices',
            'Architectural Scale Engine (A0–A4)',
            'Stairs & Ramps Solver',
            'Areas & Built-to-Void Zoning',
            'Global Unit Converter & Project Log',
            '100% Offline & Local Privacy',
          ],
          ctaLive: 'Open Miqyas',
          ctaComingSoon: 'Coming Soon to MIRVA',
        },
        nasag: {
          statusLive: 'Available Now',
          statusComingSoon: 'Coming Soon',
          title: 'Nasag',
          subtitle: 'نسق',
          description:
            'Daily time, task, and habit organizer; a calm workspace to structure your schedule, track progress, and run deep focus sessions — 100% local with zero accounts or clutter.',
          features: [
            'Daily Tasks & Routines',
            'Focus Timer & Rhythm',
            '100% Local Privacy',
          ],
          ctaLive: 'Open Nasag',
          ctaComingSoon: 'Coming Soon to MIRVA',
        },
        muhawwil: {
          statusLive: 'Available Now',
          statusComingSoon: 'Coming Soon',
          title: 'Muhawwil',
          subtitle: 'مُحوّل',
          description:
            'All-in-one local media and document conversion lab; compresses and converts images, PDFs, text, and audio directly inside your device without uploading a single byte.',
          features: [
            'Image & ICO Lab',
            'PDF & Docs Studio',
            'Local Audio & GIF',
            '100% Offline Processing',
          ],
          ctaLive: 'Open Muhawwil',
          ctaComingSoon: 'Coming Soon to MIRVA',
        },
        dirham: {
          statusLive: 'Available Now',
          statusComingSoon: 'Coming Soon',
          title: 'Dirham',
          subtitle: 'دِرهَم',
          description:
            'Private personal expense, savings pot, and debt ledger; calculates your safe daily spending limit and tracks debts offline on your device with zero bank linking.',
          features: [
            'Safe Daily Spend Limit',
            'Savings Pots & Debt Ledger',
            '100% Offline Privacy',
          ],
          ctaLive: 'Open Dirham',
          ctaComingSoon: 'Coming Soon to MIRVA',
        },
        zimam: {
          statusLive: 'Available Now',
          statusComingSoon: 'Coming Soon',
          title: 'Zimam',
          subtitle: 'زمام',
          description:
            'A local-first task, habit, and daily priority manager designed to give you complete control over your schedule and focus—running 100% offline on your device with zero accounts or tracking.',
          features: [
            'Smart Task & Priority Management',
            'Daily Habit & Schedule Tracking',
            '100% Local & Offline Privacy',
          ],
          ctaLive: 'Open Zimam',
          ctaComingSoon: 'Coming Soon to MIRVA',
        },
        mada: {
          statusLive: 'Available Now',
          statusComingSoon: 'Coming Soon',
          title: 'Mada',
          subtitle: 'مدى',
          description:
            'An ultra-smooth local video and audio media player built for distraction-free playback—featuring smart folder organization and background audio running 100% offline with zero ads.',
          features: [
            'Ultra-Smooth Video & Audio Player',
            'Smart Folder & Playlist Organization',
            'Background Playback & 100% Local Privacy',
          ],
          ctaLive: 'Open Mada',
          ctaComingSoon: 'Coming Soon to MIRVA',
        },
      },
    },
    downloads: {
      buttonLabel: 'Download APK',
      modalTitlePrefix: 'Downloads & Install Center',
      modalSubtitle: 'Choose the right installation method for your device to run 100% offline.',
      closeLabel: 'Close',
      loadingRelease: 'Checking latest release...',
      latestVersionLabel: 'Release',
      recommendedBadge: 'Recommended for your device',
      androidTitle: 'Android & HarmonyOS (APK)',
      androidBody: 'Install the official standalone APK package for instant offline access.',
      androidDirectCta: 'Download Direct APK',
      androidFallbackCta: 'Open GitHub Releases',
      iosTitle: 'iOS / iPadOS (Safari)',
      iosStep1: 'Open the web app in Safari and tap the Share button in the toolbar.',
      iosStep2: 'Scroll down and tap "Add to Home Screen".',
      iosOpenWebCta: 'Open Web App in Safari',
      desktopTitle: 'Desktop (Windows / macOS / Linux PWA)',
      desktopBody: 'Install as a standalone offline desktop app via Chrome or Edge.',
      desktopInstallCta: 'Install Desktop PWA',
      desktopFallbackNote: 'Click the Install (+) icon in the Chrome or Edge address bar.',
      releasesPageLink: 'View all MIRVA Releases on GitHub',
      webUrlPendingNote: 'Web URL is being finalized — APK release download is available below.',
    },
    philosophy: {
      sectionTitle: 'Mirva Philosophy',
      sectionSubtitle: 'Three architectural principles guiding every interaction and line of code.',
      pillars: [
        {
          id: 'privacy',
          index: '01.',
          title: '100% Local-First Privacy',
          body: 'Your documents and notes stay strictly on your device — no forced accounts, no tracking servers, and zero telemetry.',
        },
        {
          id: 'performance',
          index: '02.',
          title: 'Native Fluidity',
          body: 'Ultra-lightweight engineering, full offline PWA readiness, and crisp responsiveness across Android, iOS, and desktop.',
        },
        {
          id: 'minimalism',
          index: '03.',
          title: 'Intentional Minimalism',
          body: 'Refined surfaces that strip away visual noise so the entire canvas belongs to your reading, writing, and craft.',
        },
      ],
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'Questions, feedback, or collaboration around the MIRVA ecosystem? Reach out directly anytime.',
      sendEmail: 'Send Email',
      copyEmail: 'Copy Email',
      copied: 'Copied ✓',
    },
    footer: {
      tagline: 'Calm Local-First Software Ecosystem',
      copyright: 'Crafted with architectural precision · © 2026 MIRVA',
      onlineStatus: 'Local & Offline-First',
      offlineStatus: 'Offline Cache Active',
    },
  },
};
