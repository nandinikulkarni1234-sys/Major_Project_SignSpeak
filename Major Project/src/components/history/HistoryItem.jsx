import React from 'react';
import {
  Volume2,
  Clock,
  CheckCircle2,
  Cpu
} from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

export default function HistoryItem({ item }) {
  const { speakText } = useSettings();

  const handlePlayAudio = () => {
    speakText(item.recognizedText || item.sign);
  };

  const confidencePct = Math.round((item.confidence || 0.9) * 100);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 border-l-4 border-l-[var(--primary)] p-3.5 sm:p-4 shadow-xs hover:border-[var(--accent-border)] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      {/* Left side: Time, Sign, Text, and Model details */}
      <div className="flex items-start sm:items-center gap-3 sm:gap-3.5 flex-1 min-w-0">
        {/* Time badge */}
        <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0 w-16 sm:w-20 text-center">
          <Clock className="w-3.5 h-3.5 text-slate-400 mb-0.5" />
          <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
            {item.time}
          </span>
        </div>

        {/* Details */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <h4 className="text-base font-bold text-slate-900 dark:text-white truncate">
              {item.sign}
            </h4>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900 flex items-center gap-1 shrink-0">
              <Cpu className="w-3 h-3" />
              {item.model}
            </span>
            <span className="text-[10px] text-slate-400 shrink-0">
              ({item.mode})
            </span>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 truncate">
            "{item.recognizedText}"
          </p>
        </div>
      </div>

      {/* Right side: Confidence Pill & Audio Play Button */}
      <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800">
        {/* Confidence badge */}
        <div className="text-left sm:text-right">
          <div className="text-[10px] uppercase font-bold text-slate-400">
            Confidence
          </div>
          <span
            className={`inline-flex items-center gap-1 text-xs font-mono font-bold px-2 py-0.5 rounded-full ${
              confidencePct >= 85
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800'
                : 'bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800'
            }`}
          >
            <CheckCircle2 className="w-3 h-3" />
            {confidencePct}%
          </span>
        </div>

        {/* Speaker / Play Audio Button */}
        <button
          onClick={handlePlayAudio}
          title="Play recognized text"
          aria-label={`Play audio for ${item.sign}`}
          className="p-2.5 rounded-xl bg-slate-100 hover:bg-[var(--primary-soft)] text-slate-700 hover:text-[var(--primary)] dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 hover:border-[var(--accent-border)] cursor-pointer transition-all active:scale-95 shadow-2xs min-w-[44px] min-h-[44px] flex items-center justify-center"
        >
          <Volume2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
