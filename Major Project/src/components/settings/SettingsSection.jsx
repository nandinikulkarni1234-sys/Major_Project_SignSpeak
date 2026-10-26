import React from 'react';

export default function SettingsSection({ title, description, icon: Icon, children }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 border-t-3 border-t-[var(--primary)] p-6 shadow-xs">
      <div className="flex items-start gap-3 pb-4 mb-5 border-b border-slate-100 dark:border-slate-800">
        {Icon && (
          <div className="p-2.5 rounded-xl bg-[var(--primary-soft)] text-[var(--accent-text)] border border-[var(--accent-border)]/60 shrink-0">
            <Icon className="w-5 h-5" />
          </div>
        )}
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">{title}</h3>
          {description && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{description}</p>
          )}
        </div>
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}
