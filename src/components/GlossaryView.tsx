import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { LanguageMode } from '../types/course';
import { glossaryItems } from '../data/glossaryAndCards';
import { courseChapters } from '../data/courseData';
import { BilingualTextBlock } from './BilingualBlock';

interface GlossaryViewProps {
  mode: LanguageMode;
}

export function GlossaryView({ mode }: GlossaryViewProps) {
  const [query, setQuery] = useState('');
  const [chapterId, setChapterId] = useState('all');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return glossaryItems.filter((item) => {
      if (chapterId !== 'all' && item.chapterId !== chapterId) return false;
      if (!q) return true;
      return (
        item.termFr.toLowerCase().includes(q) ||
        item.termAr.includes(q) ||
        item.definition.fr.toLowerCase().includes(q) ||
        item.definition.ar.includes(q)
      );
    });
  }, [query, chapterId]);

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-soft-fade">
      <div className="pb-6 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-1">
          {mode === 'ar' ? 'معجم ثنائي اللغة' : 'Lexique bilingue FR ↔ AR'}
        </p>
        <BilingualTextBlock
          mode={mode}
          as="h2"
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white"
          text={{
            fr: 'Glossaire illustré par analogies',
            ar: 'معجم المصطلحات المشروحة بالتشبيهات',
          }}
        />
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              mode === 'ar'
                ? 'ابحث بالفرنسية أو العربية...'
                : 'Rechercher un terme (FR ou AR)...'
            }
            className="w-full ps-10 pe-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
          <button
            type="button"
            onClick={() => setChapterId('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
              chapterId === 'all'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {mode === 'ar' ? 'الكل' : 'Tous'}
          </button>
          {courseChapters.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setChapterId(ch.id)}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                chapterId === ch.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {ch.code.replace('Chapitre ', '')}
            </button>
          ))}
        </div>
      </div>

      {/* Glossary List */}
      {items.length === 0 ? (
        <div className="p-10 text-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-500">
          {mode === 'ar' ? 'لا توجد نتائج مطابقة.' : 'Aucun terme correspondant à cette recherche.'}
        </div>
      ) : (
        <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          {items.map((item) => (
            <div key={item.id} className="p-5 sm:p-6 space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  {item.termFr}
                </h3>
                <span
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-base font-semibold text-teal-800 dark:text-teal-300"
                >
                  {item.termAr}
                </span>
              </div>
              <BilingualTextBlock
                mode={mode}
                text={item.definition}
                className="text-xs sm:text-sm"
              />
              <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                {mode === 'ar' ? (
                  <span dir="rtl" lang="ar" className="font-arabic">
                    تشبيه: {item.analogy.ar}
                  </span>
                ) : mode === 'fr' ? (
                  <span>Analogie : {item.analogy.fr}</span>
                ) : (
                  <span>
                    Analogie : {item.analogy.fr} ·{' '}
                    <span dir="rtl" lang="ar" className="font-arabic">
                      {item.analogy.ar}
                    </span>
                  </span>
                )}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
