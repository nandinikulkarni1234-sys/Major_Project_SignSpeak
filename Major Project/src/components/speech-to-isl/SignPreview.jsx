import React, { useState } from 'react';
import {
  Trash2,
  Play,
  Pause,
  CheckCircle2,
  Sparkles,
  Gauge
} from 'lucide-react';
import Button from '../common/Button';
import { useLanguage } from '../../context/LanguageContext';

export default function SignPreview({
  speechText,
  signData,
  onClear,
  selectedLanguage
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const { t } = useLanguage();

  const handleReplay = () => {
    setIsPlaying(true);
    setTimeout(() => {
      setIsPlaying(false);
    }, 2400 / speed);
  };

  const matched = signData?.matchedSign;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 border-t-4 border-t-[var(--primary)] p-6 shadow-xs flex flex-col justify-between">
      {/* Top: Recognized Speech */}
      <div>
        <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-100 dark:border-slate-800">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {t('recognizedSpeech', 'Recognized Speech')}
          </span>
          <span className="text-xs font-mono text-[var(--brand-text)] bg-[var(--brand-soft)] px-2 py-0.5 rounded border border-[var(--brand-border)]">
            {selectedLanguage}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 min-h-[56px] flex items-center">
          {speechText ? (
            <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              "{speechText}"
            </p>
          ) : (
            <p className="text-sm text-slate-400 italic">
              {t('recognizedSpeechEmpty', 'Speak or pick a sample above to generate speech transcript.')}
            </p>
          )}
        </div>
      </div>

      {/* Center: ISL Representation Viewport */}
      <div className="my-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {t('islRepresentation', 'ISL Representation')}
          </span>
          {matched && (
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Sign Match: {matched.name}
            </span>
          )}
        </div>

        <div className="relative w-full min-h-[300px] bg-slate-950 rounded-2xl border-2 border-slate-800 overflow-hidden flex flex-col items-center justify-center p-6 text-center shadow-inner">
          {/* Subtle grid pattern background */}
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

          {/* Large sign placeholder graphics */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Animated avatar / sign container */}
            <div
              className={`w-28 h-28 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center mb-3 shadow-xl transition-all ${
                isPlaying ? 'scale-110 ring-4 ring-[var(--brand-accent)]/50' : ''
              }`}
            >
              <span className={`text-6xl select-none filter drop-shadow-md ${isPlaying ? 'animate-bounce' : ''}`}>
                {matched?.symbol || '🤟'}
              </span>
            </div>

            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <span>{matched?.name ? `ISL Sign: ${matched.name}` : t('islSignPreview', 'ISL Sign Preview')}</span>
              {isPlaying && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--brand-soft)] text-[var(--brand-text)] font-mono animate-pulse border border-[var(--brand-border)]">
                  Playing ({speed}x)
                </span>
              )}
            </h4>
            <p className="text-xs text-slate-400 mt-1 max-w-xs">
              {matched?.description || t('signAnimationAppear', 'Sign animation will appear here.')}
            </p>

            {matched && (
              <div className="mt-3 flex items-center gap-2 text-[11px] text-[var(--brand-text)] bg-[var(--brand-soft)] border border-[var(--brand-border)] px-3 py-1 rounded-lg">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>Hand Shape: {matched.handShape}</span>
              </div>
            )}
          </div>

          {/* Bottom tag inside viewport */}
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-slate-500 border-t border-slate-900 pt-2 z-10">
            <span>ISL 3D Avatar Engine</span>
            <span>Synthesizer Ready</span>
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <Button
              onClick={handleReplay}
              disabled={!speechText}
              variant="primary"
              size="md"
              icon={isPlaying ? Pause : Play}
              className="font-semibold"
            >
              {isPlaying ? t('replaying', 'Replaying...') : t('replaySign', 'Replay Sign')}
            </Button>
            <Button
              onClick={onClear}
              disabled={!speechText}
              variant="outline"
              size="md"
              icon={Trash2}
              className="text-slate-500 hover:text-rose-600"
            >
              {t('clear', 'Clear')}
            </Button>
          </div>

          {/* Speed Toggle */}
          <div className="flex items-center gap-2">
            <Gauge className="w-4 h-4 text-slate-400" />
            <span className="text-xs text-slate-500 dark:text-slate-400">{t('speedLabel', 'Speed:')}</span>
            <div className="inline-flex rounded-lg p-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
              {[0.5, 1.0].map((s) => (
                <button
                  key={s}
                  onClick={() => setSpeed(s)}
                  className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${
                    speed === s
                      ? 'bg-white dark:bg-slate-700 text-[var(--brand-accent)] font-bold shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
