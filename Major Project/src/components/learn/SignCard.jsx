import React from 'react';
import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import { useLanguage } from '../../context/LanguageContext';

export default function SignCard({ sign, onPractice }) {
  const { t } = useLanguage();

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 border-t-3 border-t-[var(--primary)] p-5 shadow-xs hover:shadow-md hover:border-[var(--accent-border)] transition-all flex flex-col justify-between group">
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            {sign.category}
          </span>
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              sign.difficulty === 'Beginner'
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                : 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200 dark:border-blue-800'
            }`}
          >
            {sign.difficulty}
          </span>
        </div>

        {/* Visual Sign Placeholder */}
        <div className="w-full h-32 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center p-3 mb-3 group-hover:bg-[var(--primary-soft)]/50 dark:group-hover:bg-slate-800 transition-colors">
          <span className="text-4xl sm:text-5xl select-none filter drop-shadow-sm group-hover:scale-110 transition-transform">
            {sign.symbol || '🤟'}
          </span>
          <span className="text-[11px] font-mono text-slate-400 mt-2">
            ISL Standard Form
          </span>
        </div>

        {/* Title and description */}
        <h4 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-[var(--primary)] transition-colors">
          {sign.name}
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
          {sign.description}
        </p>

        {/* Hand Shape Tag */}
        <div className="mt-2.5 text-[11px] text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/60 px-2 py-1 rounded-md">
          <span className="font-semibold text-slate-700 dark:text-slate-200">{t('shapeLabel', 'Shape:')} </span>
          {sign.handShape}
        </div>
      </div>

      {/* Practice Button */}
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
        <Button
          onClick={() => onPractice(sign)}
          variant="secondary"
          size="sm"
          icon={ArrowRight}
          className="w-full justify-between font-semibold group-hover:bg-[var(--brand-primary)] group-hover:text-white transition-colors"
        >
          {t('practiceSign', 'Practice Sign')}
        </Button>
      </div>
    </div>
  );
}
