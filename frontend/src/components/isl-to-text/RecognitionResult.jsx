import React from 'react';
import {
  Sparkles,
  Volume2,
  PlusCircle,
  Trash2,
  Shuffle,
  CheckCircle,
  Cpu,
  Languages
} from 'lucide-react';
import Button from '../common/Button';
import ConfidenceBar from './ConfidenceBar';
import { useSettings } from '../../context/SettingsContext';
import { useLanguage } from '../../context/LanguageContext';

export default function RecognitionResult({
  prediction,
  onAddToSentence,
  onClearPrediction,
  onNextSample,
  mode
}) {
  const { speakText, confidenceThreshold, showConfidence } = useSettings();
  const { t, outputLanguage, interfaceLanguage, translateOutput, translateRecognizedText: translateFn, languages } = useLanguage();

  // Active language code for ISL output and voice synthesis (synced with top header)
  const activeLangCode = outputLanguage || interfaceLanguage || 'en';
  const translate = translateFn || translateOutput;

  // Base model prediction labels (unmodified)
  const baseSign = prediction?.sign || '';
  const baseText = prediction?.text || prediction?.sign || '';

  // Translated output per architecture: translateRecognizedText(baseText, interfaceLanguage)
  const displayedSign = baseSign ? translate(baseSign, activeLangCode) : '';
  const displayedText = baseText ? translate(baseText, activeLangCode) : '';

  const activeLangObj = languages.find((l) => l.code === activeLangCode) || languages[0];
  const activeLangBadge = activeLangObj.code === 'en' ? 'English' : `${activeLangObj.label} (${activeLangObj.native})`;

  const handleSpeak = () => {
    // Speak the translated output text in the active language
    if (displayedText) {
      speakText(displayedText, activeLangCode);
    }
  };

  const handleAdd = () => {
    // Add translated text, passing baseText for dynamic multi-language sentence accumulator
    if (displayedText) {
      onAddToSentence(displayedText, baseText);
    }
  };

  const isAboveThreshold = (prediction?.confidence || 0) * 100 >= confidenceThreshold;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 border-t-4 border-t-[var(--primary)] p-5 shadow-xs">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-[var(--brand-soft)] text-[var(--brand-text)]">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              {t('recognitionResult', 'Recognition Result')}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('recResultDesc', 'Inference from active camera stream')}
            </p>
          </div>
        </div>

        {/* Cycle Sample Button */}
        <button
          onClick={onNextSample}
          className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center gap-1.5 cursor-pointer transition-colors"
          title={t('nextSign', 'Next Sign')}
        >
          <Shuffle className="w-3.5 h-3.5 text-[var(--brand-accent)]" />
          <span>{t('nextSign', 'Next Sign')}</span>
        </button>
      </div>

      {prediction ? (
        <div className="space-y-4">
          {/* Prediction Title & Model Tag */}
          <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-4 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">
                {t('predictedSign', 'Predicted Sign')}
              </span>
              <span className="text-[11px] font-mono text-[var(--brand-text)] bg-[var(--brand-soft)] px-2 py-0.5 rounded border border-[var(--brand-border)] flex items-center gap-1">
                <Cpu className="w-3 h-3" />
                {prediction.model || (mode === 'static' ? 'MobileNetV2' : 'LSTM')}
              </span>
            </div>
            
            <div className="flex items-baseline justify-between">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {displayedSign || displayedText || prediction.sign}
                </h2>
                {activeLangCode !== 'en' && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                    {t('islSign', 'ISL Sign')}: <span className="font-semibold text-slate-700 dark:text-slate-300">{baseSign || baseText}</span>
                  </p>
                )}
              </div>
              {isAboveThreshold ? (
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  {t('verified', 'Verified')}
                </span>
              ) : (
                <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                  {t('belowThreshold', 'Below Threshold')}
                </span>
              )}
            </div>
          </div>

          {/* Confidence Indicator */}
          {showConfidence && (
            <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800">
              <ConfidenceBar
                value={prediction.confidence}
                threshold={confidenceThreshold}
                showLabel={true}
              />
            </div>
          )}

          {/* ========================================================================= */}
          {/* OUTPUT / SPEAK LANGUAGE INDICATOR (CONTROLLED BY TOP HEADER DROPDOWN)     */}
          {/* ========================================================================= */}
          <div className="p-3 sm:p-3.5 rounded-xl bg-[var(--brand-soft)] border border-[var(--brand-border)] flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Languages className="w-4 h-4 text-[var(--brand-accent)] shrink-0" />
              <div className="truncate">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {t('outputSpeakLanguage', 'Output / Speak Language')}:
                </span>
                <span className="text-xs font-bold text-[var(--brand-text)] ml-1.5">
                  {activeLangBadge}
                </span>
              </div>
            </div>
            <span className="text-[10px] font-semibold text-[var(--brand-text)] bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-[var(--brand-border)] shrink-0">
              TTS Voice: {activeLangObj.bcp47}
            </span>
          </div>

          {/* Recognized Output Display: Translated directly into active top header language */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              <span>{t('recognitionResult', 'Recognized Output')}</span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--brand-soft)] text-[var(--brand-text)] border border-[var(--brand-border)] font-bold">
                {activeLangBadge}
              </span>
            </div>
            <div className="p-3.5 sm:p-4 rounded-xl bg-[var(--brand-soft)]/50 border-2 border-[var(--brand-border)] text-slate-900 dark:text-white font-bold text-xl sm:text-2xl break-words">
              "{displayedText}"
            </div>
            {activeLangCode !== 'en' && (
              <div className="text-[11px] text-slate-400 dark:text-slate-500 flex items-center justify-between px-1">
                <span>Model Base Label: <span className="font-medium text-slate-600 dark:text-slate-400 font-mono">"{baseText}"</span></span>
                <span className="font-mono text-[10px] text-[var(--brand-accent)] font-semibold">Translated</span>
              </div>
            )}
          </div>

          {/* Primary Result Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Button
              onClick={handleAdd}
              variant="primary"
              size="md"
              icon={PlusCircle}
              className="w-full sm:flex-1 font-semibold min-h-[44px]"
            >
              {t('addToSentence', 'Add to Sentence')}
            </Button>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button
                onClick={handleSpeak}
                variant="secondary"
                size="md"
                icon={Volume2}
                className="flex-1 sm:flex-none min-h-[44px]"
              >
                {t('speak', 'Speak')}
              </Button>
              <Button
                onClick={onClearPrediction}
                variant="outline"
                size="md"
                icon={Trash2}
                className="flex-1 sm:flex-none text-slate-500 hover:text-rose-600 min-h-[44px]"
              >
                {t('clear', 'Clear')}
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="py-10 text-center text-slate-400">
          <Sparkles className="w-10 h-10 mx-auto mb-2 text-slate-300 dark:text-slate-700" />
          <p className="text-sm font-medium">{t('sentenceEmpty', 'No sign recognized yet')}</p>
          <p className="text-xs text-slate-500 mt-1">
            {t('cameraPreviewHint', 'Start the camera or click "Next Sign" to simulate AI detection.')}
          </p>
        </div>
      )}
    </div>
  );
}
