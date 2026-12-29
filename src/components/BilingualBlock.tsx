import { BilingualText, LanguageMode } from '../types/course';

interface BilingualTextProps {
  text: BilingualText;
  mode: LanguageMode;
  as?: 'p' | 'h2' | 'h3' | 'h4' | 'span' | 'div';
  className?: string;
  frClassName?: string;
  arClassName?: string;
  stacked?: boolean;
}

export function BilingualTextBlock({
  text,
  mode,
  as = 'p',
  className = '',
  frClassName = '',
  arClassName = '',
  stacked = false,
}: BilingualTextProps) {
  const Tag = as;

  if (mode === 'fr') {
    return <Tag className={`${className} ${frClassName}`}>{text.fr}</Tag>;
  }

  if (mode === 'ar') {
    return (
      <Tag dir="rtl" lang="ar" className={`font-arabic ${className} ${arClassName}`}>
        {text.ar}
      </Tag>
    );
  }

  if (stacked || as === 'h2' || as === 'h3' || as === 'h4' || as === 'span') {
    return (
      <div className={`flex flex-col gap-1 ${className}`}>
        <span className={frClassName}>{text.fr}</span>
        <span
          dir="rtl"
          lang="ar"
          className={`font-arabic text-slate-600 dark:text-slate-300 ${
            as === 'h2'
              ? 'text-[0.82em] font-semibold'
              : as === 'h3'
                ? 'text-[0.86em] font-semibold'
                : 'text-[0.94em]'
          } ${arClassName}`}
        >
          {text.ar}
        </span>
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-start ${className}`}>
      <p className={`text-slate-700 dark:text-slate-200 ${frClassName}`}>{text.fr}</p>
      <p
        dir="rtl"
        lang="ar"
        className={`font-arabic text-slate-700 dark:text-slate-200 md:border-s md:border-slate-200 md:dark:border-slate-800 md:ps-6 ${arClassName}`}
      >
        {text.ar}
      </p>
    </div>
  );
}
