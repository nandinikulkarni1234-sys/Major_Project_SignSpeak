import React, { useState, useEffect, useCallback } from 'react';
import {
  Languages,
  Volume2,
  Copy,
  Check,
  Loader2,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import Button from '../common/Button';
import { signSpeakService } from '../../services/signSpeakService';
import { useSettings } from '../../context/SettingsContext';
import { useLanguage } from '../../context/LanguageContext';

export default function TranslationPanel({ recognizedText = '' }) {
  const { speakText } = useSettings();
  const { t, interfaceLanguage, languages } = useLanguage();

  const [targetLang, setTargetLang] = useState(() => {
    return interfaceLanguage && interfaceLanguage !== 'en' ? interfaceLanguage : 'hi';
  });
  const [translatedText, setTranslatedText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(null);

  // Sync default target language when global interface language changes (if not English)
  useEffect(() => {
    if (interfaceLanguage && interfaceLanguage !== 'en') {
      setTargetLang(interfaceLanguage);
    }
  }, [interfaceLanguage]);

  // Execute real translation
  const handleTranslate = useCallback(async (text, lang) => {
    if (!text || !text.trim() || text === 'No Gesture' || text === 'No Hand') {
      setTranslatedText('');
      setError(null);
      return;
    }

    setIsTranslating(true);
    setError(null);

    try {
      const res = await signSpeakService.translateText(text, lang);
      if (res && res.success && res.translatedText) {
        setTranslatedText(res.translatedText);
        setError(res.fallback ? 'Offline dictionary translation' : null);
      } else {
        setTranslatedText('');
        setError(res?.error || 'Translation service unavailable');
      }
    } catch (err) {
      console.warn('Translation error:', err);
      setTranslatedText('');
      setError(err?.message || 'Translation failed');
    } finally {
      setIsTranslating(false);
    }
  }, []);

  // Trigger translation when recognized text or target language changes
  useEffect(() => {
    handleTranslate(recognizedText, targetLang);
  }, [recognizedText, targetLang, handleTranslate]);

  const handleSpeak = () => {
    if (translatedText && translatedText.trim()) {
      speakText(translatedText, targetLang);
    } else if (recognizedText && recognizedText.trim()) {
      speakText(recognizedText, 'en');
    }
  };

  const handleCopy = () => {
    const textToCopy = translatedText || recognizedText;
    if (textToCopy && textToCopy.trim()) {
      navigator.clipboard?.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const activeLangObj = languages.find((l) => l.code === targetLang) || languages[0];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 border-t-4 border-t-[var(--primary)] p-4 sm:p-5 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2 min-w-0">
          <div className="p-2 rounded-lg bg-[var(--brand-soft)] text-[var(--brand-text)] shrink-0">
            <Languages className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-slate-900 dark:text-white text-base truncate">
              {t('translationPanelTitle', 'Live Translation')}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {t('translationPanelDesc', 'Real-time multi-language translation of recognized sign')}
            </p>
          </div>
        </div>

        {/* Target Language Dropdown */}
        <div className="flex items-center gap-1.5 shrink-0">
          <select
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value)}
            className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/40 min-h-[36px]"
            aria-label="Target Translation Language"
          >
            {languages.map((l) => (
              <option key={l.code} value={l.code}>
                {l.code === 'en' ? 'English' : `${l.label} (${l.native})`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Content Area */}
      <div className="space-y-3">
        {/* Source Text Tag */}
        <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between gap-2">
          <span className="truncate">Source (Recognized): <strong className="text-slate-800 dark:text-slate-200">{recognizedText || '—'}</strong></span>
          <span className="font-mono text-[10px] text-[var(--brand-text)] uppercase shrink-0">{activeLangObj.label}</span>
        </div>

        {/* Translation Output Card */}
        <div className="min-h-[72px] p-3.5 sm:p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 flex items-center justify-between gap-3">
          {isTranslating ? (
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Loader2 className="w-4 h-4 animate-spin text-[var(--brand-accent)] shrink-0" />
              <span>Translating to {activeLangObj.label}...</span>
            </div>
          ) : error && !translatedText ? (
            <div className="flex items-start gap-2.5 text-xs text-rose-600 dark:text-rose-400 py-1">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
              <div className="min-w-0">
                <span className="font-semibold block">Translation Unavailable</span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block break-words">
                  {error.includes('Failed to resolve') || error.includes('NameResolutionError') || error.includes('11001')
                    ? 'Network / DNS resolution error reaching translation service. Original text preserved.'
                    : error}
                </span>
              </div>
            </div>
          ) : translatedText ? (
            <div className="min-w-0">
              <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-wide break-words">
                {translatedText}
              </p>
              {error && (
                <span className="text-[10px] text-amber-500 italic block mt-0.5">
                  ({error})
                </span>
              )}
            </div>
          ) : (
            <p className="text-xs text-slate-400 italic">
              {recognizedText ? 'Awaiting translation...' : 'Awaiting sign recognition to display translation.'}
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-2 pt-1">
          <Button
            onClick={handleCopy}
            disabled={!translatedText && !recognizedText}
            variant="ghost"
            size="sm"
            icon={copied ? Check : Copy}
            className={`min-h-[38px] ${copied ? 'text-emerald-500' : ''}`}
          >
            {copied ? 'Copied' : 'Copy'}
          </Button>

          <Button
            onClick={handleSpeak}
            disabled={!translatedText && !recognizedText}
            variant="outline"
            size="sm"
            icon={Volume2}
            className="min-h-[38px]"
          >
            {translatedText ? t('speakTranslation', 'Speak') : t('speakSource', 'Speak Original')}
          </Button>
        </div>
      </div>
    </div>
  );
}
