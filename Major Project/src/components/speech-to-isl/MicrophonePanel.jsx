import React, { useState, useEffect } from 'react';
import {
  Mic,
  Languages,
  Sparkles,
  Send
} from 'lucide-react';
import Button from '../common/Button';
import StatusBadge from '../common/StatusBadge';
import { mockSpeechSuggestions } from '../../data/mockData';
import { useLanguage } from '../../context/LanguageContext';

export default function MicrophonePanel({
  isListening,
  setIsListening,
  speechText,
  setSpeechText,
  onSpeechTranscribed,
  speechInputLanguage,
  setSpeechInputLanguage
}) {
  const [listeningTimer, setListeningTimer] = useState(0);
  const [customInput, setCustomInput] = useState('');
  const { t, languages } = useLanguage();

  // Simulated listening timer
  useEffect(() => {
    let interval = null;
    if (isListening) {
      interval = setInterval(() => {
        setListeningTimer((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isListening]);

  const handleToggleListening = () => {
    if (!isListening) {
      setListeningTimer(0);
      setIsListening(true);
      // Simulate automatic speech detection after 2.5 seconds
      setTimeout(() => {
        const sample = mockSpeechSuggestions[Math.floor(Math.random() * mockSpeechSuggestions.length)];
        setIsListening(false);
        setSpeechText(sample.text);
        onSpeechTranscribed(sample.text);
      }, 2500);
    } else {
      setIsListening(false);
    }
  };

  const handleSelectPreset = (preset) => {
    setIsListening(false);
    setSpeechText(preset.text);
    onSpeechTranscribed(preset.text);
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (customInput.trim()) {
      setSpeechText(customInput.trim());
      onSpeechTranscribed(customInput.trim());
      setCustomInput('');
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 border-t-4 border-t-[var(--primary)] p-6 shadow-xs">
      {/* Top Bar: Language Selector & Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <StatusBadge state={isListening ? 'listening' : speechText ? 'ready' : 'ready'} />
          {isListening && (
            <span className="text-xs font-mono text-rose-500 font-semibold">
              {t('recording', 'Recording')} 00:{listeningTimer < 10 ? `0${listeningTimer}` : listeningTimer}
            </span>
          )}
        </div>

        {/* Language selector: All 6 supported Indian languages */}
        <div className="flex items-center gap-2">
          <Languages className="w-4 h-4 text-[var(--brand-accent)]" />
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            {t('speechLanguage', 'Input Language:')}
          </span>
          <select
            value={speechInputLanguage}
            onChange={(e) => setSpeechInputLanguage(e.target.value)}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/40"
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.code === 'en' ? 'English' : `${lang.label} (${lang.native})`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Large Microphone Section */}
      <div className="flex flex-col items-center justify-center py-6 text-center">
        {/* Pulsing Mic Circle */}
        <div className="relative mb-6">
          <button
            onClick={handleToggleListening}
            aria-label={isListening ? 'Stop listening' : 'Start listening'}
            className={`w-28 h-28 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-lg ${
              isListening
                ? 'bg-rose-500 text-white mic-pulse-active ring-4 ring-rose-300 dark:ring-rose-900'
                : 'bg-[var(--brand-primary)] hover:bg-[var(--brand-hover)] text-white hover:scale-105 active:scale-95 shadow-md shadow-[var(--brand-primary)]/25'
            }`}
          >
            {isListening ? (
              <Mic className="w-12 h-12 animate-pulse" />
            ) : (
              <Mic className="w-12 h-12 stroke-[1.75]" />
            )}
          </button>
        </div>

        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          {isListening ? t('listeningToSpeech', 'Listening to speech...') : t('tapMicAndSpeak', 'Tap the microphone and speak')}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
          {isListening
            ? t('listeningHint', 'Speak clearly in English, Kannada (ಕನ್ನಡ), Hindi (हिन्दी), Tamil (தமிழ்), Telugu (తెలుగు), or Marathi (मराठी).')
            : t('speechPageDesc', 'Convert voice into real-time Indian Sign Language representation.')}
        </p>

        {/* Audio Waveform Graphic when listening */}
        {isListening ? (
          <div className="flex items-center justify-center gap-1.5 h-10 mt-5">
            {[4, 8, 14, 22, 28, 18, 12, 24, 20, 10, 6].map((h, i) => (
              <span
                key={i}
                className="w-1.5 bg-rose-500 rounded-full soundwave-bar"
                style={{
                  height: `${h}px`,
                  animationDelay: `${i * 0.08}s`
                }}
              />
            ))}
          </div>
        ) : (
          <div className="mt-5">
            <Button
              onClick={handleToggleListening}
              variant="primary"
              size="md"
              icon={Mic}
              className="px-6 font-semibold"
            >
              {t('startListening', 'Start Listening')}
            </Button>
          </div>
        )}
      </div>

      {/* Preset Phrases */}
      <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            {t('demoPhrasesTitle', 'Sample Speech Phrases')}
          </span>
          <span className="text-[11px] text-slate-400">
            {t('demoPhrasesHint', 'Click to test instant translation')}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {mockSpeechSuggestions.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleSelectPreset(item)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-[var(--brand-border)] hover:text-[var(--brand-accent)] cursor-pointer transition-colors"
            >
              "{item.text}"
            </button>
          ))}
        </div>

        {/* Custom text simulator */}
        <form onSubmit={handleCustomSubmit} className="mt-4 flex items-center gap-2">
          <input
            type="text"
            placeholder={t('typeSentencePlaceholder', 'Or type any sentence to simulate spoken input...')}
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/40"
          />
          <Button
            type="submit"
            variant="secondary"
            size="sm"
            icon={Send}
            disabled={!customInput.trim()}
          >
            {t('translateBtn', 'Translate')}
          </Button>
        </form>
      </div>
    </div>
  );
}
