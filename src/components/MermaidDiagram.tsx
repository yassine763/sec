import { useEffect, useId, useState } from 'react';
import mermaid from 'mermaid';
import { Maximize2, Minimize2, X } from 'lucide-react';
import { LanguageMode, MermaidSpec } from '../types/course';
import { BilingualTextBlock } from './BilingualBlock';

interface MermaidDiagramProps {
  spec: MermaidSpec;
  mode: LanguageMode;
  darkMode: boolean;
}

export function MermaidDiagram({ spec, mode, darkMode }: MermaidDiagramProps) {
  const reactId = useId().replace(/:/g, '_');
  const [svgContent, setSvgContent] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'loose',
      theme: 'base',
      fontFamily: '"Plus Jakarta Sans", "IBM Plex Sans Arabic", system-ui, sans-serif',
      flowchart: {
        useMaxWidth: true,
        curve: 'basis',
        padding: 16,
      },
      sequence: {
        useMaxWidth: true,
        actorMargin: 45,
        messageMargin: 32,
      },
      themeVariables: darkMode
        ? {
            background: '#0F172A',
            primaryColor: '#1E293B',
            primaryTextColor: '#F1F5F9',
            primaryBorderColor: '#3B82F6',
            secondaryColor: '#112A2E',
            secondaryTextColor: '#CCFBF1',
            secondaryBorderColor: '#14B8A6',
            tertiaryColor: '#1E1B4B',
            lineColor: '#94A3B8',
            textColor: '#E2E8F0',
            noteBkgColor: '#1E293B',
            noteTextColor: '#E2E8F0',
            noteBorderColor: '#334155',
            actorBkg: '#1E293B',
            actorBorder: '#3B82F6',
            actorTextColor: '#F8FAFC',
            signalColor: '#94A3B8',
            signalTextColor: '#E2E8F0',
            clusterBkg: '#0B1120',
            clusterBorder: '#334155',
            edgeLabelBackground: '#0F172A',
          }
        : {
            background: '#FFFFFF',
            primaryColor: '#EFF6FF',
            primaryTextColor: '#0F172A',
            primaryBorderColor: '#1D4ED8',
            secondaryColor: '#F0FDFA',
            secondaryTextColor: '#134E4A',
            secondaryBorderColor: '#0F766E',
            tertiaryColor: '#F8FAFC',
            lineColor: '#475569',
            textColor: '#0F172A',
            noteBkgColor: '#FEF3C7',
            noteTextColor: '#78350F',
            noteBorderColor: '#F59E0B',
            actorBkg: '#EFF6FF',
            actorBorder: '#1D4ED8',
            actorTextColor: '#0F172A',
            signalColor: '#334155',
            signalTextColor: '#0F172A',
            clusterBkg: '#F8FAFC',
            clusterBorder: '#CBD5E1',
            edgeLabelBackground: '#FFFFFF',
          },
    });

    const render = async () => {
      try {
        const uniqueId = `mmd_${spec.id}_${reactId}_${darkMode ? 'd' : 'l'}`;
        const { svg } = await mermaid.render(uniqueId, spec.code);
        if (!cancelled) {
          setSvgContent(svg);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Erreur de rendu du schéma');
        }
      }
    };

    render();
    return () => {
      cancelled = true;
    };
  }, [spec.id, spec.code, darkMode, reactId]);

  return (
    <figure className="my-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="flex items-start justify-between gap-4 px-5 py-3.5 border-b border-slate-100 dark:border-slate-800">
        <div className="min-w-0">
          <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-1">
            {mode === 'ar' ? 'مخطط توضيحي' : mode === 'fr' ? 'Diagramme Mermaid' : 'Diagramme Mermaid · مخطط توضيحي'}
          </p>
          <BilingualTextBlock
            text={spec.title}
            mode={mode}
            as="h4"
            className="text-sm font-semibold text-slate-900 dark:text-slate-100"
          />
        </div>
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="Agrandir le diagramme"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{mode === 'ar' ? 'تكبير' : 'Agrandir'}</span>
        </button>
      </div>

      <div className="p-5 overflow-x-auto">
        {error ? (
          <pre className="text-xs font-mono-tech text-slate-600 dark:text-slate-400 whitespace-pre-wrap bg-slate-50 dark:bg-slate-950 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
            {spec.code}
          </pre>
        ) : !svgContent ? (
          <div className="h-32 flex items-center justify-center text-xs text-slate-500">
            {mode === 'ar' ? 'جارٍ رسم المخطط...' : 'Génération du schéma...'}
          </div>
        ) : (
          <div
            className="mermaid-svg-wrap min-w-[320px]"
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        )}
      </div>

      <figcaption className="px-5 py-3 bg-slate-50/70 dark:bg-slate-950/50 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
        <BilingualTextBlock text={spec.caption} mode={mode} stacked />
      </figcaption>

      {expanded && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          onClick={() => setExpanded(false)}
        >
          <div
            className="w-full max-w-6xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <BilingualTextBlock
                text={spec.title}
                mode={mode}
                as="h4"
                className="text-base font-semibold text-slate-900 dark:text-white"
              />
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
              >
                <Minimize2 className="w-3.5 h-3.5" />
                <span>{mode === 'ar' ? 'إغلاق' : 'Fermer'}</span>
                <X className="w-3.5 h-3.5 sr-only" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-6 sm:p-10 bg-white dark:bg-slate-900">
              <div
                className="mermaid-svg-wrap"
                dangerouslySetInnerHTML={{ __html: svgContent }}
              />
            </div>
          </div>
        </div>
      )}
    </figure>
  );
}
