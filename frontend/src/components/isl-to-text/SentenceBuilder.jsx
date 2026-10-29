import React from 'react';
import {
  FileText,
  RotateCcw,
  Trash2,
  Volume2,
  Layers,
  CheckCircle2
} from 'lucide-react';
import Button from '../common/Button';
import { useSettings } from '../../context/SettingsContext';
import { useLanguage } from '../../context/LanguageContext';

export default function SentenceBuilder({
  sentence,
  onUndo,
  onClearSentence,
  mode,
  setMode,
  wordsList = []
}) {
  const { speakText } = useSettings();
  const { t, outputLanguage, interfaceLanguage, translateOutput, translateRecognizedText: translateFn, languages } = useLanguage();

  const activeLangCode = outputLanguage || interfaceLanguage || 'en';
  const translate = translateFn || translateOutput;

  const activeLangObj = languages.find((l) => l.code === activeLangCode) || languages[0];
  const activeLangLabel = activeLangObj.code === 'en' ? 'English' : `${activeLangObj.label} (${activeLangObj.native})`;

  // Translate sentence per architecture: wordsList mapped through translateRecognizedText joined with space
  const displayedSentence = wordsList.length > 0
    ? wordsList.map((w) => translate(w, activeLangCode)).join(' ')
    : (sentence ? translate(sentence, activeLangCode) : '');

  const handleSpeakSentence = () => {
    if (displayedSentence && displayedSentence.trim()) {
      speakText(displayedSentence, activeLangCode);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 border-t-4 border-t-[var(--primary)] p-5 shadow-xs">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-[var(--brand-soft)] text-[var(--brand-text)]">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              {t('currentSentence', 'Current Sentence')}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('currentSentenceDesc', 'Assembled recognized gestures')}
            </p>
          </div>
        </div>

        {wordsList.length > 0 && (
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            {wordsList.length} token{wordsList.length > 1 ? 's' : ''}
          </span>
        )}
      </div>

      {/* Sentence Accumulator Display */}
      <div className="min-h-[90px] p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-3">
        {displayedSentence && displayedSentence.trim() ? (
          <div>
            {/* Assembled Sentence Display */}
            <div className="mb-2">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] uppercase font-bold text-[var(--brand-text)] block">
                  {t('currentSentence', 'Current Sentence')} ({activeLangLabel})
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--brand-soft)] text-[var(--brand-text)] border border-[var(--brand-border)] font-bold">
                  TTS Voice: {activeLangObj.bcp47}
                </span>
              </div>
              <p className="text-base sm:text-xl font-extrabold text-slate-900 dark:text-white leading-relaxed break-words">
                "{displayedSentence}"
              </p>
              {activeLangCode !== 'en' && sentence && (
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 break-words">
                  Base ISL Sentence: <span className="font-mono text-slate-600 dark:text-slate-400">"{sentence}"</span>
                </p>
              )}
            </div>

            {/* Word chip trail */}
            {wordsList.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-2.5 mt-2.5 border-t border-slate-200 dark:border-slate-700/60">
                {wordsList.map((w, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 shadow-2xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--brand-accent)] shrink-0" />
                    <span className="truncate">{translate(w, activeLangCode)}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="py-4 text-center text-slate-400 text-sm">
            <p>{t('sentenceEmpty', 'Sentence is currently empty.')}</p>
            <p className="text-xs text-slate-500 mt-1">
              {t('sentenceEmptyHint', 'Click Add to Sentence above to compile phrases.')}
            </p>
          </div>
        )}
      </div>

      {/* Sentence Action Buttons */}
      <div className="flex flex-wrap items-center gap-2 mt-4">
        <Button
          onClick={handleSpeakSentence}
          disabled={!sentence || !sentence.trim()}
          variant="primary"
          size="md"
          icon={Volume2}
          className="w-full sm:flex-1 font-semibold min-h-[44px]"
        >
          {t('speakSentence', 'Speak Sentence')}
        </Button>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button
            onClick={onUndo}
            disabled={wordsList.length === 0}
            variant="outline"
            size="md"
            icon={RotateCcw}
            className="flex-1 sm:flex-none min-h-[44px]"
          >
            {t('undo', 'Undo')}
          </Button>
          <Button
            onClick={onClearSentence}
            disabled={!sentence || !sentence.trim()}
            variant="outline"
            size="md"
            icon={Trash2}
            className="flex-1 sm:flex-none text-slate-500 hover:text-rose-600 min-h-[44px]"
          >
            {t('clearSentence', 'Clear Sentence')}
          </Button>
        </div>
      </div>
    </div>
  );
}
