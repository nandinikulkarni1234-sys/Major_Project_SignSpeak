import React from 'react';

export default function ConfidenceBar({ value = 0.92, threshold = 75, showLabel = true }) {
  const percentage = Math.round(value <= 1 ? value * 100 : value);

  let barColor = 'bg-emerald-500';
  let textColor = 'text-emerald-600 dark:text-emerald-400';

  if (percentage < threshold) {
    barColor = 'bg-amber-500';
    textColor = 'text-amber-600 dark:text-amber-400';
  }
  if (percentage < 55) {
    barColor = 'bg-rose-500';
    textColor = 'text-rose-600 dark:text-rose-400';
  }

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
          <span className="text-slate-600 dark:text-slate-300">Confidence Score</span>
          <span className={`font-mono text-sm font-bold ${textColor}`}>
            {percentage}%
          </span>
        </div>
      )}
      <div className="relative w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
        <div
          className={`h-full transition-all duration-500 rounded-full ${barColor}`}
          style={{ width: `${Math.min(100, Math.max(0, percentage))}%` }}
        />
        {/* Threshold indicator line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-slate-400/70"
          style={{ left: `${threshold}%` }}
          title={`Threshold: ${threshold}%`}
        />
      </div>
      <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1">
        <span>0%</span>
        <span className="font-mono">Threshold ({threshold}%)</span>
        <span>100%</span>
      </div>
    </div>
  );
}
