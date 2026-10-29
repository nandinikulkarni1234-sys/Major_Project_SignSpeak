import React from 'react';
import { Volume2 } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

export default function AudioToast() {
  const { activeSpeechCaption, audioCaptions } = useSettings();

  if (!activeSpeechCaption || !audioCaptions) return null;

  return (
    <div
      className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-50 max-w-lg w-[calc(100%-2rem)] sm:w-[90%] bg-slate-900/95 dark:bg-[#102321]/95 text-white border border-[var(--brand-border)] shadow-2xl rounded-2xl p-3.5 sm:p-4 backdrop-blur-md transition-all animate-bounce duration-300"
      role="alert"
      aria-live="assertive"
    >
      <div className="flex items-center gap-3.5">
        <div className="p-2.5 rounded-xl bg-[var(--brand-primary)]/30 text-[var(--brand-accent)] shrink-0">
          <Volume2 className="w-5 h-5 animate-pulse" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[var(--brand-soft)] text-[var(--brand-text)] border border-[var(--brand-border)]">
              Audio Caption
            </span>
            <div className="flex items-center gap-0.5 h-3">
              <span className="w-1 bg-[var(--brand-accent)] rounded-full soundwave-bar" style={{ animationDelay: '0.1s' }} />
              <span className="w-1 bg-[var(--brand-accent)] rounded-full soundwave-bar" style={{ animationDelay: '0.3s' }} />
              <span className="w-1 bg-[var(--brand-accent)] rounded-full soundwave-bar" style={{ animationDelay: '0.2s' }} />
              <span className="w-1 bg-[var(--brand-accent)] rounded-full soundwave-bar" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
          <p className="text-sm font-semibold text-white truncate">
            "{activeSpeechCaption}"
          </p>
        </div>
      </div>
    </div>
  );
}
