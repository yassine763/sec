import { useState } from 'react';
import { BookOpen, Check, CheckCircle2, Lightbulb, AlertTriangle, Bookmark } from 'lucide-react';
import { CourseSection, LanguageMode } from '../types/course';
import { BilingualTextBlock } from './BilingualBlock';
import { MermaidDiagram } from './MermaidDiagram';
import { InteractiveVisualizer } from './InteractiveVisualizers';

interface CourseSectionRendererProps {
  section: CourseSection;
  mode: LanguageMode;
  darkMode: boolean;
  isRead: boolean;
  onToggleRead: (sectionId: string) => void;
}

export function CourseSectionRenderer({
  section,
  mode,
  darkMode,
  isRead,
  onToggleRead,
}: CourseSectionRendererProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      id={section.id}
      data-section-id={section.id}
      className="scroll-mt-32 pb-12 mb-12 border-b border-slate-200 dark:border-slate-800 last:border-b-0 last:mb-0"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-blue-700 dark:text-blue-400 tabular-nums mb-1.5">
            {mode === 'ar' ? `القسم ${section.number}` : `Section ${section.number}`}
          </p>
          <BilingualTextBlock
            text={section.title}
            mode={mode}
            as="h3"
            className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 dark:text-white text-balance"
          />
          <BilingualTextBlock
            text={section.summary}
            mode={mode}
            as="p"
            className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300"
          />
        </div>

        <button
          type="button"
          onClick={() => onToggleRead(section.id)}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isRead
              ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-300 border-teal-300 dark:border-teal-800'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          {isRead ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{mode === 'ar' ? 'تمت القراءة' : 'Notion assimilée'}</span>
            </>
          ) : (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>{mode === 'ar' ? 'تحديد كمقروء' : 'Marquer comme lu'}</span>
            </>
          )}
        </button>
      </div>

      {/* Explanatory Paragraphs */}
      {section.paragraphs && section.paragraphs.length > 0 && (
        <div className="space-y-4 my-5">
          {section.paragraphs.map((p, idx) => (
            <BilingualTextBlock key={idx} text={p} mode={mode} />
          ))}
        </div>
      )}

      {/* Everyday Analogy Box (no thick left border!) */}
      {section.analogy && (
        <div className="my-6 p-5 sm:p-6 rounded-xl bg-teal-50/60 dark:bg-teal-950/25 border border-teal-200/80 dark:border-teal-900/60">
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-800 dark:text-teal-300 mb-2">
            <Lightbulb className="w-4 h-4 shrink-0" />
            <span>
              {mode === 'ar'
                ? `تشبيه لتسهيل الفهم — ${section.analogy.title.ar}`
                : mode === 'fr'
                  ? `Analogie du quotidien — ${section.analogy.title.fr}`
                  : `Analogie du quotidien · ${section.analogy.title.fr} — ${section.analogy.title.ar}`}
            </span>
          </div>
          <BilingualTextBlock
            text={section.analogy.explanation}
            mode={mode}
            className="text-sm leading-relaxed"
          />
        </div>
      )}

      {/* Key Structured Points */}
      {section.points && section.points.length > 0 && (
        <div className="my-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {section.points.map((pt, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
            >
              <BilingualTextBlock
                text={pt.label}
                mode={mode}
                as="h4"
                className="text-sm font-semibold text-slate-900 dark:text-white mb-2"
              />
              <BilingualTextBlock
                text={pt.detail}
                mode={mode}
                stacked
                className="text-xs sm:text-[13.5px] text-slate-600 dark:text-slate-300"
              />
            </div>
          ))}
        </div>
      )}

      {/* Formula Block */}
      {section.formula && (
        <div className="my-6 p-5 sm:p-6 rounded-xl bg-slate-900 dark:bg-slate-950 text-slate-50 border border-slate-800">
          <p className="font-mono-tech text-sm sm:text-base font-medium text-blue-300 text-center py-2 overflow-x-auto tabular-nums">
            {section.formula.expression}
          </p>
          <div className="mt-3 pt-3 border-t border-slate-800 text-xs text-slate-300">
            <BilingualTextBlock
              text={section.formula.caption}
              mode={mode}
              stacked
              frClassName="text-slate-200"
              arClassName="text-slate-300"
            />
          </div>
          {section.formula.breakdown && section.formula.breakdown.length > 0 && (
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-300">
              {section.formula.breakdown.map((item, i) => (
                <li
                  key={i}
                  className="p-2.5 rounded-lg bg-slate-800/70 border border-slate-700/70"
                >
                  <BilingualTextBlock
                    text={item}
                    mode={mode}
                    stacked
                    frClassName="text-slate-200"
                    arClassName="text-slate-300"
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Concrete Worked Example */}
      {section.example && (
        <div className="my-6 p-5 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200/70 dark:border-blue-900/50">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-800 dark:text-blue-300 mb-3">
            <BookOpen className="w-4 h-4 shrink-0" />
            <BilingualTextBlock text={section.example.title} mode={mode} as="span" />
          </div>
          <ol className="space-y-2.5">
            {section.example.steps.map((st, idx) => (
              <li key={idx} className="text-sm">
                <BilingualTextBlock text={st} mode={mode} />
              </li>
            ))}
          </ol>
          {section.example.result && (
            <div className="mt-4 px-4 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-800 font-mono-tech text-xs sm:text-sm font-semibold text-blue-800 dark:text-blue-300 text-center">
              {section.example.result}
            </div>
          )}
        </div>
      )}

      {/* Image Illustration */}
      {section.image && (
        <figure className="my-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          {!imgError ? (
            <div
              className={`w-full overflow-hidden bg-slate-100 dark:bg-slate-950 ${
                section.image.aspect === '4/3' ? 'aspect-[4/3] max-w-2xl mx-auto' : 'aspect-[16/9]'
              }`}
            >
              <img
                src={section.image.src}
                alt={section.image.alt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="h-52 flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-950 text-slate-500 gap-2">
              <BookOpen className="w-8 h-8" />
              <span className="text-xs">{section.image.alt}</span>
            </div>
          )}
          <figcaption className="px-5 py-3 bg-slate-50/70 dark:bg-slate-950/50 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
            <BilingualTextBlock text={section.image.caption} mode={mode} stacked />
          </figcaption>
        </figure>
      )}

      {/* Structured Data Table */}
      {section.table && (
        <div className="my-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40">
            <BilingualTextBlock
              text={section.table.caption}
              mode={mode}
              as="span"
              className="text-xs font-semibold text-slate-700 dark:text-slate-300"
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900">
                  {section.table.headers.map((h, i) => (
                    <th
                      key={i}
                      className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap"
                    >
                      <BilingualTextBlock text={h} mode={mode} as="span" />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {section.table.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3.5 align-top tabular-nums ${
                          cIdx === 0
                            ? 'font-semibold text-slate-900 dark:text-white min-w-[140px]'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <BilingualTextBlock text={cell} mode={mode} stacked />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Mermaid Diagram */}
      {section.diagram && (
        <MermaidDiagram spec={section.diagram} mode={mode} darkMode={darkMode} />
      )}

      {/* Purely Explanatory Interactive Visualizer */}
      {section.visualizer && (
        <InteractiveVisualizer id={section.visualizer} mode={mode} />
      )}

      {/* Insight / Warning Callout */}
      {section.callout && (
        <div
          className={`my-6 p-5 rounded-xl border ${
            section.callout.tone === 'warning'
              ? 'bg-amber-50/60 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/60'
              : 'bg-slate-100/70 dark:bg-slate-900 border-slate-200 dark:border-slate-800'
          }`}
        >
          <div
            className={`flex items-center gap-2 text-xs font-semibold mb-2 ${
              section.callout.tone === 'warning'
                ? 'text-amber-800 dark:text-amber-400'
                : 'text-slate-800 dark:text-slate-200'
            }`}
          >
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <BilingualTextBlock text={section.callout.title} mode={mode} as="span" />
          </div>
          <BilingualTextBlock
            text={section.callout.body}
            mode={mode}
            className="text-xs sm:text-sm"
          />
        </div>
      )}

      {/* Memorization Tip */}
      {section.memorizationTip && (
        <div className="mt-6 flex items-start gap-3 px-4 py-3.5 rounded-lg bg-slate-100/80 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800">
          <Bookmark className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1">
            <span className="text-[11px] font-semibold text-blue-800 dark:text-blue-400 block mb-0.5">
              {mode === 'ar'
                ? 'خلاصة للحفظ السريع'
                : mode === 'fr'
                  ? 'Repère de mémorisation'
                  : 'Repère de mémorisation · خلاصة للحفظ السريع'}
            </span>
            <BilingualTextBlock
              text={section.memorizationTip}
              mode={mode}
              stacked
              className="text-xs sm:text-[13px] font-medium text-slate-800 dark:text-slate-200"
            />
          </div>
        </div>
      )}
    </article>
  );
}
