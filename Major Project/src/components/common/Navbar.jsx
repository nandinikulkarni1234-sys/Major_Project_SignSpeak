import React from 'react';
import {
  Menu,
  Info,
  Languages
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function Navbar({ activePage, onToggleSidebar, onOpenAbout }) {
  const { t, interfaceLanguage, setInterfaceLanguage, languages } = useLanguage();

  const pageTitles = {
    home: { title: t('pageHomeTitle', 'SignSpeak'), subtitle: t('pageHomeSubtitle', 'Communicate. Understand. Connect.') },
    static_recognition: { title: t('pageStaticTitle', 'Static Sign Recognition'), subtitle: t('pageStaticSubtitle', 'Single-Frame Classification (MobileNetV2)') },
    continuous_recognition: { title: t('pageContinuousTitle', 'Continuous Recognition'), subtitle: t('pageContinuousSubtitle', '5-Second Video Sequence Recognition (MediaPipe + LSTM)') },
    isl_to_text: { title: t('pageStaticTitle', 'Static Sign Recognition'), subtitle: t('pageStaticSubtitle', 'Single-Frame Classification (MobileNetV2)') },
    speech_to_text: { title: t('pageSpeechToTextTitle', 'Speech-to-Text'), subtitle: t('pageSpeechToTextSubtitle', 'Spoken Voice to Text Transcription (Web Speech API)') },
    speech_to_isl: { title: t('pageSpeechToTextTitle', 'Speech-to-Text'), subtitle: t('pageSpeechToTextSubtitle', 'Spoken Voice to Text Transcription (Web Speech API)') },
    history: { title: t('pageHistoryTitle', 'Recognition History'), subtitle: t('pageHistorySubtitle', 'Timestamped Verification Logs') },
    settings: { title: t('pageSettingsTitle', 'Settings'), subtitle: t('pageSettingsSubtitle', 'Preferences & Accessibility Controls') }
  };

  const current = pageTitles[activePage] || pageTitles.home;

  const currentLangObj = languages.find((l) => l.code === interfaceLanguage) || languages[0];

  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-3 sm:px-6 py-2.5 sm:py-3 transition-colors">
      <div className="flex items-center justify-between gap-2 sm:gap-4 min-w-0">
        {/* Left: Mobile hamburger & Page Title */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors"
            aria-label="Toggle navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-lg font-bold text-slate-900 dark:text-white leading-tight truncate">
              {current.title}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 hidden sm:block truncate">
              {current.subtitle}
            </p>
          </div>
        </div>

        {/* Right: Language Selector & About */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Interface / ISL Output Language Selector (6 Languages) */}
          <div className="relative flex items-center rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus-within:border-[var(--primary)] focus-within:ring-2 focus-within:ring-[var(--accent-ring)] px-2 sm:px-2.5 py-1 shadow-2xs transition-all min-h-[38px]">
            <Languages className="w-3.5 h-3.5 text-[var(--accent)] mr-1.5 shrink-0" />
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase font-mono sm:hidden">
              {interfaceLanguage}
            </span>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 hidden sm:inline whitespace-nowrap">
              {currentLangObj ? (currentLangObj.code === 'en' ? 'English' : `${currentLangObj.label} (${currentLangObj.native})`) : 'English'}
            </span>
            <select
              value={interfaceLanguage}
              onChange={(e) => setInterfaceLanguage(e.target.value)}
              title="Interface & Output Language"
              aria-label="Interface & Output Language"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer text-xs"
            >
              {languages.map((lang) => (
                <option
                  key={lang.code}
                  value={lang.code}
                  className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                >
                  {lang.code === 'en' ? 'English' : `${lang.label} (${lang.native})`}
                </option>
              ))}
            </select>
          </div>

          {/* About button */}
          <button
            onClick={onOpenAbout}
            title={t('aboutBtn', 'About')}
            aria-label={t('aboutBtn', 'About')}
            className="p-2 sm:px-2.5 rounded-lg bg-[var(--primary-soft)] text-[var(--accent-text)] border border-[var(--accent-border)] hover:bg-[var(--primary)] hover:text-white cursor-pointer transition-colors flex items-center gap-1.5 min-h-[38px] min-w-[38px] justify-center"
          >
            <Info className="w-4 h-4 shrink-0" />
            <span className="text-xs font-semibold hidden sm:inline">{t('aboutBtn', 'About')}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
