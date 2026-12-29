import { useMemo, useState } from 'react';
import { CalendarClock, CheckCircle2, RotateCcw, ChevronLeft, ChevronRight, Lightbulb } from 'lucide-react';
import { LanguageMode, SM2Store } from '../types/course';
import { spacedCards } from '../data/glossaryAndCards';
import { courseChapters } from '../data/courseData';
import { BilingualTextBlock } from './BilingualBlock';
import { formatNextReviewAr, formatNextReviewFr, isCardDue } from '../utils/sm2';

interface SpacedRepetitionPanelProps {
  mode: LanguageMode;
  sm2Store: SM2Store;
  onRateCard: (cardId: string, rating: 'again' | 'good' | 'mastered') => void;
  onResetAll: () => void;
}

export function SpacedRepetitionPanel({
  mode,
  sm2Store,
  onRateCard,
  onResetAll,
}: SpacedRepetitionPanelProps) {
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [currentIdx, setCurrentIdx] = useState(0);

  const filtered = useMemo(() => {
    const base =
      chapterFilter === 'all'
        ? spacedCards
        : spacedCards.filter((c) => c.chapterId === chapterFilter);
    return base;
  }, [chapterFilter]);

  const safeIdx = Math.min(currentIdx, Math.max(0, filtered.length - 1));
  const card = filtered[safeIdx];
  const record = card ? sm2Store[card.id] : undefined;

  const stats = useMemo(() => {
    const now = Date.now();
    let due = 0;
    let learning = 0;
    let mastered = 0;
    for (const c of spacedCards) {
      const r = sm2Store[c.id];
      if (!r || isCardDue(r, now)) {
        due++;
      } else if (r.intervalDays >= 7) {
        mastered++;
      } else {
        learning++;
      }
    }
    return { due, learning, mastered, total: spacedCards.length };
  }, [sm2Store]);

  const handleRate = (rating: 'again' | 'good' | 'mastered') => {
    if (!card) return;
    onRateCard(card.id, rating);
    if (safeIdx < filtered.length - 1) {
      setCurrentIdx(safeIdx + 1);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-soft-fade">
      {/* Header Intro — Pure Synthesis, Zero Quizzes */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400 mb-1">
            {mode === 'ar'
              ? 'نظام المراجعة المتباعدة · بطاقات تلخيص خالية من الأسئلة'
              : 'Répétition espacée (SM-2) · Fiches de synthèse sans quiz'}
          </p>
          <BilingualTextBlock
            mode={mode}
            as="h2"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white"
            text={{
              fr: 'Ancrage progressif des notions essentielles',
              ar: 'الترسيخ التدريجي للمفاهيم الأساسية',
            }}
          />
          <BilingualTextBlock
            mode={mode}
            className="mt-2 text-sm text-slate-600 dark:text-slate-300"
            text={{
              fr: 'Aucune question ni évaluation : relisez calmement chaque fiche bilingue avec son analogie, puis indiquez simplement quand vous souhaitez la revoir. L’algorithme SM-2 calcule automatiquement la prochaine échéance.',
              ar: 'بلا أسئلة أو اختبارات: اقرأ كل بطاقة تلخيص ثنائية اللغة مع تشبيهها اليومي، ثم اختر التوقيت الأنسب لمراجعتها مجدداً؛ تتكفل خوارزمية SM-2 بجدولة المواعيد تلقائياً.',
            }}
          />
        </div>
        <button
          type="button"
          onClick={onResetAll}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{mode === 'ar' ? 'إعادة ضبط الجدول' : 'Réinitialiser le planning'}</span>
        </button>
      </div>

      {/* Overview Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {mode === 'ar' ? 'إجمالي البطاقات' : 'Total des fiches'}
          </p>
          <p className="text-2xl font-semibold tabular-nums text-slate-900 dark:text-white mt-1">
            {stats.total}
          </p>
        </div>
        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-amber-700 dark:text-amber-400">
            {mode === 'ar' ? 'للمراجعة اليوم' : 'À relire aujourd’hui'}
          </p>
          <p className="text-2xl font-semibold tabular-nums text-slate-900 dark:text-white mt-1">
            {stats.due}
          </p>
        </div>
        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-blue-700 dark:text-blue-400">
            {mode === 'ar' ? 'قيد التثبيت' : 'En cours d’ancrage'}
          </p>
          <p className="text-2xl font-semibold tabular-nums text-slate-900 dark:text-white mt-1">
            {stats.learning}
          </p>
        </div>
        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-teal-700 dark:text-teal-400">
            {mode === 'ar' ? 'متقنة (7+ أيام)' : 'Mémorisées (J+7+)'}
          </p>
          <p className="text-2xl font-semibold tabular-nums text-slate-900 dark:text-white mt-1">
            {stats.mastered}
          </p>
        </div>
      </div>

      {/* Chapter Filter Segmented Control */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-lg w-fit">
        <button
          type="button"
          onClick={() => {
            setChapterFilter('all');
            setCurrentIdx(0);
          }}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
            chapterFilter === 'all'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          {mode === 'ar' ? 'كل الفصول' : 'Tous'}
        </button>
        {courseChapters.map((ch) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => {
              setChapterFilter(ch.id);
              setCurrentIdx(0);
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              chapterFilter === ch.id
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            {ch.code.replace('Chapitre ', 'Ch. ')}
          </button>
        ))}
      </div>

      {/* Active Pure Synthesis Card */}
      {card && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {card.chapterCode}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {safeIdx + 1} / {filtered.length}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {mode === 'ar' ? card.anchorKeyword.ar : card.anchorKeyword.fr}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
              <CalendarClock className="w-3.5 h-3.5" />
              <span>
                {mode === 'ar' ? formatNextReviewAr(record) : formatNextReviewFr(record)}
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <BilingualTextBlock
              mode={mode}
              as="h3"
              className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white"
              text={card.title}
            />

            <BilingualTextBlock
              mode={mode}
              text={card.coreIdea}
              className="text-sm sm:text-base leading-relaxed"
            />

            {card.formula && (
              <div className="px-5 py-3.5 rounded-xl bg-slate-900 dark:bg-slate-950 text-blue-300 font-mono-tech text-sm sm:text-base text-center border border-slate-800 tabular-nums">
                {card.formula}
              </div>
            )}

            <div className="p-4 sm:p-5 rounded-xl bg-teal-50/60 dark:bg-teal-950/25 border border-teal-200/70 dark:border-teal-900/50">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-800 dark:text-teal-300 mb-1.5">
                <Lightbulb className="w-4 h-4 shrink-0" />
                <span>{mode === 'ar' ? 'تشبيه للترسيخ' : 'Analogie d’ancrage'}</span>
              </div>
              <BilingualTextBlock
                mode={mode}
                text={card.analogy}
                className="text-sm text-slate-700 dark:text-slate-200"
              />
            </div>
          </div>

          {/* SM-2 Scheduling Actions */}
          <div className="px-6 py-5 bg-slate-50/70 dark:bg-slate-950/50 border-t border-slate-100 dark:border-slate-800 space-y-4">
            <p className="text-xs text-center text-slate-500 dark:text-slate-400">
              {mode === 'ar'
                ? 'بعد قراءة الملخص، اختر موعد المراجعة القادمة:'
                : 'Après lecture de cette synthèse, choisissez l’intervalle de répétition :'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => handleRate('again')}
                className="px-4 py-3 rounded-xl border border-amber-300 dark:border-amber-800 bg-white dark:bg-slate-900 hover:bg-amber-50 dark:hover:bg-amber-950/40 text-amber-900 dark:text-amber-300 text-xs font-semibold transition-colors cursor-pointer"
              >
                {mode === 'ar' ? 'أعدها قريباً (بعد يوم)' : 'À revoir bientôt · J+1'}
              </button>
              <button
                type="button"
                onClick={() => handleRate('good')}
                className="px-4 py-3 rounded-xl border border-blue-300 dark:border-blue-800 bg-white dark:bg-slate-900 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-blue-900 dark:text-blue-300 text-xs font-semibold transition-colors cursor-pointer"
              >
                {mode === 'ar' ? 'قيد التثبيت (بعد 3+ أيام)' : 'En cours d’ancrage · J+3+'}
              </button>
              <button
                type="button"
                onClick={() => handleRate('mastered')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{mode === 'ar' ? 'متقنة (7+ أيام)' : 'Bien mémorisé · J+7+'}</span>
              </button>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{mode === 'ar' ? 'السابقة' : 'Précédente'}</span>
              </button>
              <button
                type="button"
                disabled={safeIdx === filtered.length - 1}
                onClick={() => setCurrentIdx((i) => Math.min(filtered.length - 1, i + 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <span>{mode === 'ar' ? 'التالية' : 'Suivante'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Compact Revision Schedule Table */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
            {mode === 'ar' ? 'جدول كل بطاقات المراجعة' : 'Vue d’ensemble du planning espacé'}
          </h3>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[380px] overflow-y-auto">
          {filtered.map((item, idx) => {
            const rec = sm2Store[item.id];
            const due = isCardDue(rec);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`w-full text-start px-5 py-3 flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors cursor-pointer ${
                  idx === safeIdx ? 'bg-blue-50/50 dark:bg-blue-950/30' : ''
                }`}
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                    {item.chapterCode} · {mode === 'ar' ? item.title.ar : item.title.fr}
                  </p>
                </div>
                <span
                  className={`text-[11px] font-medium whitespace-nowrap shrink-0 tabular-nums ${
                    due
                      ? 'text-amber-700 dark:text-amber-400'
                      : rec && rec.intervalDays >= 7
                        ? 'text-teal-700 dark:text-teal-400'
                        : 'text-blue-700 dark:text-blue-400'
                  }`}
                >
                  {mode === 'ar' ? formatNextReviewAr(rec) : formatNextReviewFr(rec)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
