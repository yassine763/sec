import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Menu,
  Moon,
  RotateCcw,
  Sun,
  X,
} from 'lucide-react';
import { ActiveTab, LanguageMode, SM2Store } from './types/course';
import { allDiagrams, courseChapters, totalSectionsCount } from './data/courseData';
import { spacedCards } from './data/glossaryAndCards';
import { BilingualTextBlock } from './components/BilingualBlock';
import { CourseSectionRenderer } from './components/CourseSectionRenderer';
import { MermaidDiagram } from './components/MermaidDiagram';
import { SpacedRepetitionPanel } from './components/SpacedRepetitionPanel';
import { GlossaryView } from './components/GlossaryView';
import { isCardDue, loadSM2Store, saveSM2Store, scheduleSM2Card } from './utils/sm2';

const READ_STORAGE_KEY = 'crypto_course_read_sections_v1';
const THEME_STORAGE_KEY = 'crypto_course_theme_v1';
const LANG_STORAGE_KEY = 'crypto_course_lang_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('cours');
  const [langMode, setLangMode] = useState<LanguageMode>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'fr' || saved === 'ar' || saved === 'both') return saved;
    } catch {
      // ignore
    }
    return 'both';
  });
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });
  const [fontScale, setFontScale] = useState<number>(1);
  const [readSections, setReadSections] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(READ_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [sm2Store, setSm2Store] = useState<SM2Store>(() => loadSM2Store());
  const [scrollPct, setScrollPct] = useState<number>(0);
  const [activeSectionId, setActiveSectionId] = useState<string>('ch1-s1');
  const [mobileTocOpen, setMobileTocOpen] = useState<boolean>(false);
  const [heroImgError, setHeroImgError] = useState<boolean>(false);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  // Sync language preference
  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, langMode);
    } catch {
      // ignore
    }
  }, [langMode]);

  // Sync reading font scale CSS variable
  useEffect(() => {
    document.documentElement.style.setProperty('--reading-scale', String(fontScale));
  }, [fontScale]);

  // Persist read sections
  useEffect(() => {
    try {
      window.localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(readSections));
    } catch {
      // ignore
    }
  }, [readSections]);

  // Real-time scroll reading progress bar
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max <= 0) {
        setScrollPct(100);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [activeTab]);

  // Track currently visible section in the course view
  useEffect(() => {
    if (activeTab !== 'cours') return;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('article[data-section-id]'));
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          const id = visible[0].target.getAttribute('data-section-id');
          if (id) setActiveSectionId(id);
        }
      },
      { rootMargin: '-120px 0px -60% 0px', threshold: 0.05 },
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [activeTab]);

  const toggleReadSection = (sectionId: string) => {
    setReadSections((prev) =>
      prev.includes(sectionId) ? prev.filter((id) => id !== sectionId) : [...prev, sectionId],
    );
  };

  const handleRateCard = (cardId: string, rating: 'again' | 'good' | 'mastered') => {
    setSm2Store((prev) => {
      const next = {
        ...prev,
        [cardId]: scheduleSM2Card(prev[cardId], cardId, rating),
      };
      saveSM2Store(next);
      return next;
    });
  };

  const handleResetSM2 = () => {
    setSm2Store({});
    saveSM2Store({});
  };

  const jumpToSection = (sectionId: string) => {
    setActiveTab('cours');
    setMobileTocOpen(false);
    window.setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const completionPct = useMemo(
    () => Math.round((readSections.length / totalSectionsCount) * 100),
    [readSections],
  );

  const dueCardsCount = useMemo(() => {
    const now = Date.now();
    return spacedCards.filter((c) => isCardDue(sm2Store[c.id], now)).length;
  }, [sm2Store]);

  const masteredCardsCount = useMemo(
    () =>
      spacedCards.filter((c) => {
        const r = sm2Store[c.id];
        return r && r.intervalDays >= 7 && !isCardDue(r);
      }).length,
    [sm2Store],
  );

  const navItems: Array<{ id: ActiveTab; labelFr: string; labelAr: string }> = [
    { id: 'cours', labelFr: 'Cours', labelAr: 'الدرس' },
    { id: 'glossaire', labelFr: 'Glossaire', labelAr: 'المعجم' },
    { id: 'schemas', labelFr: 'Schémas', labelAr: 'المخططات' },
    { id: 'revision', labelFr: 'Révision', labelAr: 'المراجعة' },
    { id: 'progression', labelFr: 'Progression', labelAr: 'التقدم' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 transition-colors">
      {/* Strictly 3-Zone Sticky Top Bar + Slim Real-Time Reading Progress Line */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => {
              setActiveTab('cours');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sécurité &amp; Crypto
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-blue-700 dark:border-blue-500 text-blue-700 dark:text-blue-400'
                      : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {langMode === 'ar' ? item.labelAr : item.labelFr}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setActiveTab(activeTab === 'revision' ? 'cours' : 'revision');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {activeTab === 'revision'
                ? langMode === 'ar'
                  ? 'العودة للدرس'
                  : 'Lire le cours'
                : langMode === 'ar'
                  ? 'المراجعة المتباعدة'
                  : 'Réviser'}
            </button>
          </div>
        </div>

        {/* Real-Time Progress Hairline (reading scroll OR course mastery) */}
        <div
          className="h-[3px] w-full bg-slate-100 dark:bg-slate-800 overflow-hidden"
          role="progressbar"
          aria-valuenow={activeTab === 'cours' ? scrollPct : completionPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Barre de suivi en temps réel"
        >
          <div
            className="h-full bg-blue-700 dark:bg-blue-500 transition-[width] duration-150"
            style={{ width: `${activeTab === 'cours' ? scrollPct : completionPct}%` }}
          />
        </div>
      </header>

      {/* Mobile Compact Navigation Row */}
      <div className="md:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] px-3 py-2 flex items-center gap-1 overflow-x-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setActiveTab(item.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === item.id
                ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {langMode === 'ar' ? item.labelAr : item.labelFr}
          </button>
        ))}
      </div>

      {/* In-Page Workspace Toolbar (Language, Font Size, Theme, Real-Time Progress Summary) */}
      <div className="border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-50 dark:bg-[#0B1120]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Live Progress Readout */}
          <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
            <span className="font-medium text-slate-800 dark:text-slate-200">
              {langMode === 'ar'
                ? `التقدم: ${readSections.length}/${totalSectionsCount} (${completionPct}%)`
                : `Progression : ${readSections.length}/${totalSectionsCount} (${completionPct} %)`}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {langMode === 'ar'
                ? `قراءة الصفحة: ${scrollPct}%`
                : `Lecture : ${scrollPct} %`}
            </span>
          </div>

          {/* Reading Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Mobile TOC trigger */}
            {activeTab === 'cours' && (
              <button
                type="button"
                onClick={() => setMobileTocOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer whitespace-nowrap"
              >
                <Menu className="w-3.5 h-3.5" />
                <span>{langMode === 'ar' ? 'الفهرس' : 'Sommaire'}</span>
              </button>
            )}

            {/* Bilingual Segmented Control */}
            <div className="flex items-center gap-0.5 p-0.5 bg-slate-200/70 dark:bg-slate-800 rounded-lg">
              {(
                [
                  { id: 'both', label: 'FR + AR' },
                  { id: 'fr', label: 'FR' },
                  { id: 'ar', label: 'عربي' },
                ] as Array<{ id: LanguageMode; label: string }>
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLangMode(opt.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    langMode === opt.id
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Font comfort */}
            <div className="hidden sm:flex items-center gap-0.5 p-0.5 bg-slate-200/70 dark:bg-slate-800 rounded-lg">
              {[
                { val: 0.92, label: 'A−' },
                { val: 1, label: 'A' },
                { val: 1.12, label: 'A+' },
              ].map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setFontScale(s.val)}
                  className={`px-2 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    fontScale === s.val
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {/* Theme toggle */}
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label="Basculer le thème clair / sombre"
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {activeTab === 'cours' && (
          <div className="space-y-12">
            {/* Editorial Course Hero Split */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
                <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                  {langMode === 'ar'
                    ? 'مرجع جامعي ثنائي اللغة · بدون أسئلة أو اختبارات'
                    : langMode === 'fr'
                      ? 'Support de cours bilingue · Explications pures sans quiz'
                      : 'Support de cours bilingue · Explications pures sans quiz · شرح معمّق بدون اختبارات'}
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15] text-balance">
                  {langMode === 'ar' ? (
                    <span dir="rtl" lang="ar" className="font-arabic block leading-[1.45]">
                      أمن المعلومات وعلم التشفير: دليل شامل ومتدرّج
                    </span>
                  ) : (
                    'Sécurité informatique et cryptographie : le cours complet'
                  )}
                </h1>
                {langMode === 'both' && (
                  <p
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-300"
                  >
                    أمن المعلومات وعلم التشفير: شرح تدريجي ميسّر بالتشبيهات والمخططات
                  </p>
                )}
                <BilingualTextBlock
                  mode={langMode}
                  text={{
                    fr: 'Un parcours progressif couvrant les fondations X.800, le chiffrement classique, les modes ECB/CBC, l’architecture interne de DES et AES, l’algorithme RSA, le hachage, la signature numérique, les certificats X.509 et l’infrastructure PKI.',
                    ar: 'مسار تعليمي متدرج يغطي أساسيات X.800، والتشفير الكلاسيكي، وأنماط ECB و CBC، وبنية DES و AES، وخوارزمية RSA، ودوال التجزئة، والتوقيع الرقمي، وشهادات X.509 والبنية التحتية PKI.',
                  }}
                  className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300"
                />
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => jumpToSection('ch1-s1')}
                    className="px-5 py-2.5 rounded-lg bg-slate-900 dark:bg-blue-600 text-white text-sm font-semibold hover:bg-slate-800 dark:hover:bg-blue-500 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {langMode === 'ar' ? 'ابدأ القراءة من الفصل الأول' : 'Commencer la lecture'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('revision')}
                    className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm font-medium hover:bg-white dark:hover:bg-slate-900 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {langMode === 'ar'
                      ? `بطاقات المراجعة (${dueCardsCount})`
                      : `Répétition espacée (${dueCardsCount})`}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex">
                {!heroImgError ? (
                  <img
                    src="/src/assets/images/hero_cybersecurity_atlas_1798571131509.jpg"
                    alt="Illustration d’un coffre de verre géométrique et de clés symbolisant la cryptographie moderne"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover min-h-[240px]"
                  />
                ) : (
                  <div className="w-full min-h-[240px] flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-slate-500 text-sm">
                    Sécurité &amp; Cryptographie
                  </div>
                )}
              </div>
            </section>

            {/* Full-width 4-column Course Summary Strip */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-6 border-y border-slate-200 dark:border-slate-800">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {langMode === 'ar' ? 'عدد الفصول' : 'Chapitres structurés'}
                </p>
                <p className="text-2xl font-semibold tabular-nums text-slate-900 dark:text-white mt-1">
                  {courseChapters.length}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {langMode === 'ar' ? 'الأقسام المقروءة' : 'Sections assimilées'}
                </p>
                <p className="text-2xl font-semibold tabular-nums text-blue-700 dark:text-blue-400 mt-1">
                  {readSections.length} / {totalSectionsCount}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {langMode === 'ar' ? 'المخططات التوضيحية' : 'Diagrammes Mermaid'}
                </p>
                <p className="text-2xl font-semibold tabular-nums text-slate-900 dark:text-white mt-1">
                  {allDiagrams.length}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {langMode === 'ar' ? 'بطاقات متقنة (SM-2)' : 'Fiches mémorisées'}
                </p>
                <p className="text-2xl font-semibold tabular-nums text-teal-700 dark:text-teal-400 mt-1">
                  {masteredCardsCount} / {spacedCards.length}
                </p>
              </div>
            </section>

            {/* Main Two-Column Course Body with Sticky Chapter Rail */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Desktop Sticky Chapter Navigation */}
              <aside className="hidden lg:block lg:col-span-3 sticky top-24 max-h-[calc(100vh-110px)] overflow-y-auto pe-2 space-y-5">
                <div className="space-y-2 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-700 dark:text-slate-200">
                      {langMode === 'ar' ? 'تقدم القراءة' : 'Avancement global'}
                    </span>
                    <span className="tabular-nums text-blue-700 dark:text-blue-400">
                      {completionPct}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-blue-700 dark:bg-blue-500 transition-[width] duration-300"
                      style={{ width: `${completionPct}%` }}
                    />
                  </div>
                </div>

                {courseChapters.map((ch) => {
                  const chDone = ch.sections.filter((s) => readSections.includes(s.id)).length;
                  return (
                    <div key={ch.id} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          {ch.code}
                        </p>
                        <span className="text-[11px] font-mono-tech tabular-nums text-slate-500">
                          {chDone}/{ch.sections.length}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-slate-500 dark:text-slate-400 leading-snug mb-1">
                        {langMode === 'ar' ? ch.title.ar : ch.title.fr}
                      </p>
                      <ul className="space-y-0.5">
                        {ch.sections.map((s) => {
                          const active = activeSectionId === s.id;
                          const done = readSections.includes(s.id);
                          return (
                            <li key={s.id}>
                              <button
                                type="button"
                                onClick={() => jumpToSection(s.id)}
                                className={`w-full text-start px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 font-semibold'
                                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                                }`}
                              >
                                <span className="truncate">
                                  {s.number} · {langMode === 'ar' ? s.title.ar : s.title.fr}
                                </span>
                                {done && (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </aside>

              {/* Chapters Column */}
              <div className="lg:col-span-9 space-y-16">
                {courseChapters.map((chapter) => {
                  const chReadCount = chapter.sections.filter((s) =>
                    readSections.includes(s.id),
                  ).length;
                  const chPct = Math.round((chReadCount / chapter.sections.length) * 100);
                  return (
                    <section
                      key={chapter.id}
                      id={chapter.id}
                      className="scroll-mt-28 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10"
                    >
                      {/* Chapter Header */}
                      <header className="pb-8 mb-8 border-b border-slate-200 dark:border-slate-800 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-blue-700 dark:text-blue-400">
                              {chapter.code}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{chapter.estimatedMinutes} min</span>
                          </div>
                          <span>
                            {chReadCount}/{chapter.sections.length} ({chPct}%)
                          </span>
                        </div>

                        <BilingualTextBlock
                          text={chapter.title}
                          mode={langMode}
                          as="h2"
                          className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance"
                        />

                        <BilingualTextBlock
                          text={chapter.overview}
                          mode={langMode}
                          className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300"
                        />
                      </header>

                      {/* Sections */}
                      <div>
                        {chapter.sections.map((section) => (
                          <CourseSectionRenderer
                            key={section.id}
                            section={section}
                            mode={langMode}
                            darkMode={darkMode}
                            isRead={readSections.includes(section.id)}
                            onToggleRead={toggleReadSection}
                          />
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'glossaire' && <GlossaryView mode={langMode} />}

        {activeTab === 'schemas' && (
          <div className="max-w-5xl mx-auto space-y-8 animate-soft-fade">
            <div className="pb-6 border-b border-slate-200 dark:border-slate-800">
              <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-1">
                {langMode === 'ar' ? 'معرض المخططات المعمارية' : 'Atlas visuel Mermaid'}
              </p>
              <BilingualTextBlock
                mode={langMode}
                as="h2"
                className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white"
                text={{
                  fr: 'Tous les diagrammes du cours',
                  ar: 'جميع المخططات التوضيحية للدرس',
                }}
              />
            </div>

            <div className="space-y-6">
              {allDiagrams.map((item) => (
                <div key={item.diagram.id}>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                    {item.chapterCode} · Section {item.sectionNumber}
                  </p>
                  <MermaidDiagram spec={item.diagram} mode={langMode} darkMode={darkMode} />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'revision' && (
          <SpacedRepetitionPanel
            mode={langMode}
            sm2Store={sm2Store}
            onRateCard={handleRateCard}
            onResetAll={handleResetSM2}
          />
        )}

        {activeTab === 'progression' && (
          <div className="max-w-4xl mx-auto space-y-8 animate-soft-fade">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div>
                <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-1">
                  {langMode === 'ar' ? 'متابعة فورية' : 'Suivi en temps réel'}
                </p>
                <BilingualTextBlock
                  mode={langMode}
                  as="h2"
                  className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white"
                  text={{
                    fr: 'Votre tableau de progression',
                    ar: 'لوحة متابعة التقدم في الدرس',
                  }}
                />
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setReadSections(
                      courseChapters.flatMap((c) => c.sections.map((s) => s.id)),
                    )
                  }
                  className="px-3.5 py-2 rounded-lg text-xs font-medium bg-blue-700 text-white hover:bg-blue-800 cursor-pointer whitespace-nowrap"
                >
                  {langMode === 'ar' ? 'تحديد الكل كمقروء' : 'Tout marquer lu'}
                </button>
                <button
                  type="button"
                  onClick={() => setReadSections([])}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{langMode === 'ar' ? 'مسح' : 'Réinitialiser'}</span>
                </button>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
              <div className="flex items-center justify-between text-sm font-semibold tabular-nums">
                <span>
                  {langMode === 'ar' ? 'إجمالي الإنجاز' : 'Progression globale du cours'}
                </span>
                <span className="text-blue-700 dark:text-blue-400">{completionPct}%</span>
              </div>
              <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-blue-700 dark:bg-blue-500 transition-[width] duration-300"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {readSections.length} / {totalSectionsCount}{' '}
                {langMode === 'ar' ? 'أقسام مقروءة' : 'sections marquées comme assimilées'} ·{' '}
                {masteredCardsCount} / {spacedCards.length}{' '}
                {langMode === 'ar' ? 'بطاقات متقنة' : 'fiches mémorisées (J+7+)'}
              </p>
            </div>

            <div className="space-y-4">
              {courseChapters.map((ch) => {
                const doneCount = ch.sections.filter((s) => readSections.includes(s.id)).length;
                const pct = Math.round((doneCount / ch.sections.length) * 100);
                return (
                  <div
                    key={ch.id}
                    className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                          {ch.code}
                        </p>
                        <BilingualTextBlock
                          mode={langMode}
                          as="h3"
                          className="text-base font-semibold text-slate-900 dark:text-white"
                          text={ch.title}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => jumpToSection(ch.sections[0].id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>{langMode === 'ar' ? 'فتح' : 'Ouvrir'}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-teal-600 dark:bg-teal-500 transition-[width] duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs">
                      {ch.sections.map((s) => {
                        const isDone = readSections.includes(s.id);
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => jumpToSection(s.id)}
                            className={`px-2.5 py-1 rounded border text-[11px] font-medium cursor-pointer transition-colors ${
                              isDone
                                ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-300 dark:border-teal-800 text-teal-800 dark:text-teal-300'
                                : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            {s.number}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* Mobile Chapter Drawer */}
      {mobileTocOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-slate-950/60 backdrop-blur-sm flex"
          onClick={() => setMobileTocOpen(false)}
        >
          <div
            className="w-80 max-w-[85vw] h-full bg-white dark:bg-slate-900 border-e border-slate-200 dark:border-slate-800 p-5 overflow-y-auto space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <span className="text-sm font-semibold">
                {langMode === 'ar' ? 'فهرس الدرس' : 'Sommaire du cours'}
              </span>
              <button
                type="button"
                onClick={() => setMobileTocOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {courseChapters.map((ch) => (
              <div key={ch.id} className="space-y-1">
                <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                  {ch.code} · {langMode === 'ar' ? ch.title.ar : ch.title.fr}
                </p>
                {ch.sections.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => jumpToSection(s.id)}
                    className="w-full text-start px-2.5 py-1.5 rounded text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span className="truncate">
                      {s.number} · {langMode === 'ar' ? s.title.ar : s.title.fr}
                    </span>
                    {readSections.includes(s.id) && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Clean Quiet Footer */}
      <footer className="mt-16 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            Support de cours bilingue Français / Arabe · Sécurité informatique &amp; Cryptographie
          </p>
          <p>Source pédagogique : Institut Supérieur d’Informatique de Mahdia (ISIMA)</p>
        </div>
      </footer>
    </div>
  );
}
