import React, { useState } from 'react';
import {
  Volume2,
  Eye,
  Sun,
  Moon,
  Laptop,
  RotateCcw,
  Globe,
  Mic,
  CheckCircle2,
  ChevronRight,
  Palette,
  X
} from 'lucide-react';
import Button from '../components/common/Button';
import SettingsSection from '../components/settings/SettingsSection';
import { useSettings } from '../context/SettingsContext';
import { useLanguage } from '../context/LanguageContext';

export default function SettingsPage({ onOpenAbout }) {
  const [isColorModalOpen, setIsColorModalOpen] = useState(false);
  const [isBgModalOpen, setIsBgModalOpen] = useState(false);

  const {
    theme,
    setTheme,
    appColor,
    setAppColor,
    appColors,
    backgroundColor,
    setBackgroundColor,
    backgroundPresets,
    highContrast,
    setHighContrast,
    largeText,
    setLargeText,
    reduceAnimation,
    setReduceAnimation,
    audioCaptions,
    setAudioCaptions,
    autoSpeak,
    setAutoSpeak,
    voiceSpeed,
    setVoiceSpeed
  } = useSettings();

  const {
    interfaceLanguage,
    setInterfaceLanguage,
    speechInputLanguage,
    setSpeechInputLanguage,
    languages,
    t
  } = useLanguage();

  const handleResetDefaults = () => {
    setTheme('light');
    setAppColor('teal');
    setBackgroundColor('default');
    setHighContrast(false);
    setLargeText(false);
    setReduceAnimation(false);
    setAudioCaptions(true);
    setAutoSpeak(false);
    setInterfaceLanguage('en');
    setSpeechInputLanguage('en');
    setVoiceSpeed(1.0);
  };

  const activeAppColorObj =
    (appColors || []).find((c) => c.id === appColor) ||
    (appColors && appColors[0]) ||
    { id: 'teal', label: 'Teal — Default', name: 'Teal', hex: '#0F766E' };

  const activeBgPresetObj =
    (backgroundPresets || []).find((p) => p.id === backgroundColor) ||
    { id: 'default', label: 'Default', hex: null };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {t('settingsTitle', 'Settings')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {t('settingsDesc', 'Customize your language, appearance, accessibility, and voice preferences.')}
          </p>
        </div>

        <button
          onClick={handleResetDefaults}
          className="min-h-[38px] text-xs font-semibold px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
          {t('resetDefaults', 'Reset Defaults')}
        </button>
      </div>

      {/* Grid of Settings Sections */}
      <div className="space-y-6">

        {/* ========================================================================= */}
        {/* FEATURE 2: GLOBAL INTERFACE LANGUAGE SECTION (ENTIRE WEBSITE)             */}
        {/* ========================================================================= */}
        <SettingsSection
          title={t('interfaceLanguageSectionTitle', 'Interface Language')}
          description={t('interfaceLanguageSectionDesc', 'Controls the language of the entire website interface, navigation, buttons, and instructions.')}
          icon={Globe}
        >
          <div className="p-4 rounded-xl bg-[var(--brand-soft)] border border-[var(--brand-border)]">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-xs font-bold text-slate-900 dark:text-white block">
                  {t('interfaceLanguageLabel', 'Website Interface Language:')}
                </span>
                <span className="text-[11px] text-[var(--brand-text)]">
                  {t('interfaceLanguageNote', 'Changes the complete website text across all pages to your preferred language.')}
                </span>
              </div>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[var(--brand-primary)] text-white font-mono shrink-0">
                {t('globalScope', 'Global Website Scope')}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setInterfaceLanguage(lang.code)}
                  className={`p-3 rounded-xl border text-center cursor-pointer transition-all flex flex-col items-center justify-center ${
                    interfaceLanguage === lang.code
                      ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)] font-bold shadow-sm'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750'
                  }`}
                >
                  <span className="text-sm font-bold">{lang.label}</span>
                  <span className="text-xs mt-0.5 opacity-80">{lang.native}</span>
                  {interfaceLanguage === lang.code && (
                    <span className="text-[10px] mt-1 flex items-center gap-1 opacity-90">
                      <CheckCircle2 className="w-3 h-3" /> {t('activeUiBadge', 'Active UI')}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </SettingsSection>

        {/* ========================================================================= */}
        {/* SPEECH INPUT LANGUAGE SECTION (MICROPHONE RECOGNITION SCOPE)              */}
        {/* ========================================================================= */}
        <SettingsSection
          title={t('speechInputLanguageSectionTitle', 'Speech Input Language')}
          description={t('speechInputLanguageSectionDesc', 'Controls the microphone language used when recognizing speech in the Speech → ISL module.')}
          icon={Mic}
        >
          <div className="p-4 rounded-xl bg-[var(--brand-soft)] border border-[var(--brand-border)]">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-xs font-bold text-slate-900 dark:text-white block">
                  {t('speechInputLanguageLabel', 'Microphone Recognition Language:')}
                </span>
                <span className="text-[11px] text-[var(--brand-text)]">
                  {t('speechInputLanguageNote', 'Sets the language in which speech input is captured and converted to ISL gestures.')}
                </span>
              </div>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[var(--brand-primary)] text-white font-mono shrink-0">
                {t('microphoneScope', 'Microphone Scope')}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setSpeechInputLanguage(lang.code)}
                  className={`p-3 rounded-xl border text-center cursor-pointer transition-all flex flex-col items-center justify-center ${
                    speechInputLanguage === lang.code
                      ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)] font-bold shadow-sm'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750'
                  }`}
                >
                  <span className="text-sm font-bold">{lang.label}</span>
                  <span className="text-xs mt-0.5 opacity-80">
                    {lang.code === 'en' ? 'English' : lang.native}
                  </span>
                  {speechInputLanguage === lang.code && (
                    <span className="text-[10px] mt-1 flex items-center gap-1 opacity-90">
                      <CheckCircle2 className="w-3 h-3" /> {t('activeMicBadge', 'Active Mic')}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </SettingsSection>

        {/* ========================================================================= */}
        {/* APPEARANCE SECTION                                                        */}
        {/* ========================================================================= */}
        <SettingsSection
          title={t('appearanceTitle', 'Appearance')}
          description={t('appearanceDesc', 'Theme mode, app accent color, and customizable canvas background presets.')}
          icon={theme === 'dark' ? Moon : Sun}
        >
          {/* Theme Mode Buttons */}
          <div className="grid grid-cols-3 gap-2 sm:gap-2.5 mb-5">
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`p-2.5 sm:p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all ${
                theme === 'light'
                  ? 'bg-[var(--brand-soft)] border-[var(--brand-primary)] text-[var(--brand-text)] shadow-xs font-bold'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750'
              }`}
            >
              <Sun className="w-5 h-5 text-amber-500 shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold text-center leading-tight">{t('lightTheme', 'Light')}</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`p-2.5 sm:p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all ${
                theme === 'dark'
                  ? 'bg-[var(--brand-soft)] border-[var(--brand-primary)] text-[var(--brand-text)] shadow-xs font-bold'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750'
              }`}
            >
              <Moon className="w-5 h-5 text-[var(--brand-accent)] shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold text-center leading-tight">{t('darkTheme', 'Dark')}</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme('system')}
              className={`p-2.5 sm:p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all ${
                theme === 'system'
                  ? 'bg-[var(--brand-soft)] border-[var(--brand-primary)] text-[var(--brand-text)] shadow-xs font-bold'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750'
              }`}
            >
              <Laptop className="w-5 h-5 text-slate-400 shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold text-center leading-tight">{t('systemTheme', 'System Default')}</span>
            </button>
          </div>

          {/* Compact App Color Selector Row */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 mb-5">
            <div
              onClick={() => setIsColorModalOpen(true)}
              className="flex items-center justify-between gap-2 cursor-pointer group"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setIsColorModalOpen(true)}
            >
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center border-2 border-white dark:border-slate-800 shadow-sm shrink-0"
                  style={{ backgroundColor: activeAppColorObj.hex }}
                >
                  <div className="w-2 h-2 rounded-full bg-white/80" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block truncate">
                    {t('appColorTitle', 'App Color')}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 sm:line-clamp-none">
                    {t('appColorDesc', 'Custom brand accent for navigation, buttons, and highlights.')}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-2xs flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block shrink-0"
                    style={{ backgroundColor: activeAppColorObj.hex }}
                  />
                  <span className="hidden sm:inline">{activeAppColorObj.label}</span>
                  <span className="sm:hidden">{activeAppColorObj.name || activeAppColorObj.label}</span>
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </div>

          {/* Mobile-Style Background Color Selector Row */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
            <div
              onClick={() => setIsBgModalOpen(true)}
              className="flex items-center justify-between gap-2 cursor-pointer group"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setIsBgModalOpen(true)}
            >
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center border-2 border-white dark:border-slate-800 shadow-sm shrink-0"
                  style={{ backgroundColor: activeBgPresetObj.hex || (theme === 'dark' ? '#0B1716' : '#FAF9F6') }}
                >
                  <Palette className="w-3.5 h-3.5 text-slate-500 dark:text-slate-300" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block truncate">
                    {t('bgColorTitle', 'Background Color')}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 sm:line-clamp-none">
                    {t('bgColorDesc', 'Customize canvas tone for eye comfort.')}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-2xs flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block shrink-0 border border-slate-300 dark:border-slate-600"
                    style={{ backgroundColor: activeBgPresetObj.hex || (theme === 'dark' ? '#0B1716' : '#FAF9F6') }}
                  />
                  {activeBgPresetObj.label}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </div>
        </SettingsSection>

        {/* ========================================================================= */}
        {/* ACCESSIBILITY SECTION                                                     */}
        {/* ========================================================================= */}
        <SettingsSection
          title={t('accessibilityTitle', 'Accessibility')}
          description={t('accessibilityDesc', 'Tailored ergonomics designed specifically for deaf, hard-of-hearing, and low-vision users.')}
          icon={Eye}
        >
          {/* Large Text Toggle */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {t('largeTextLabel', 'Large Text')}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {t('largeTextHint', 'Scale root typography for enhanced legibility across all pages.')}
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={largeText}
                onChange={(e) => setLargeText(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--brand-primary)]"></div>
            </label>
          </div>

          {/* High Contrast Toggle */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {t('highContrastLabel', 'High Contrast')}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {t('highContrastHint', 'Heighten border delineation and element contrast for vision clarity.')}
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={highContrast}
                onChange={(e) => setHighContrast(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--brand-primary)]"></div>
            </label>
          </div>

          {/* Reduce Animation Toggle */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {t('reduceAnimLabel', 'Reduce Animation')}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {t('reduceAnimHint', 'Minimize transition effects and pulse movements for motion sensitivity.')}
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={reduceAnimation}
                onChange={(e) => setReduceAnimation(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--brand-primary)]"></div>
            </label>
          </div>
        </SettingsSection>

        {/* ========================================================================= */}
        {/* VOICE SECTION                                                             */}
        {/* ========================================================================= */}
        <SettingsSection
          title={t('speechSettingsTitle', 'Voice')}
          description={t('speechSettingsDesc', 'Synthesizer output voice customization, speed, and real-time caption controls.')}
          icon={Volume2}
        >
          {/* Voice Speed Slider */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="speed-slider" className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {t('voiceSpeedLabel', 'Voice Speed:')}
              </label>
              <span className="text-xs font-mono font-bold text-[var(--brand-text)] px-2 py-0.5 rounded bg-[var(--brand-soft)] border border-[var(--brand-border)]">
                {voiceSpeed.toFixed(1)}x
              </span>
            </div>
            <input
              id="speed-slider"
              type="range"
              min="0.5"
              max="2.0"
              step="0.1"
              value={voiceSpeed}
              onChange={(e) => setVoiceSpeed(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[var(--brand-primary)]"
            />
            <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1">
              <span>0.5x (Slow)</span>
              <span>1.0x (Normal)</span>
              <span>2.0x (Fast)</span>
            </div>
          </div>

          {/* Auto Speak Toggle */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {t('autoSpeakLabel', 'Auto Speak')}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {t('autoSpeakHint', 'Automatically vocalize signs as soon as they are recognized.')}
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={autoSpeak}
                onChange={(e) => setAutoSpeak(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--brand-primary)]"></div>
            </label>
          </div>

          {/* Audio Captions Toggle */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {t('audioCaptionsLabel', 'Visual Audio Captions')}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {t('audioCaptionsHint', 'Display live subtitle toasts whenever sign phrases are vocalized.')}
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={audioCaptions}
                onChange={(e) => setAudioCaptions(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--brand-primary)]"></div>
            </label>
          </div>
        </SettingsSection>

        {/* 7. Clean About SignSpeak Section */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              {t('aboutBtn', 'About SignSpeak')}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Two-Way Indian Sign Language Communication System v1.0
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAbout}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--brand-soft)] text-[var(--brand-text)] text-xs font-bold border border-[var(--brand-border)] hover:opacity-90 cursor-pointer transition-colors flex items-center justify-center gap-1.5 self-start sm:self-auto shrink-0"
          >
            <span>{t('aboutBtn', 'About SignSpeak')}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* App Color Modal Sheet */}
      {isColorModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setIsColorModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#102321] rounded-3xl border border-slate-200 dark:border-[#1e3e3a] p-4 sm:p-6 max-w-md w-full max-h-[calc(100dvh-2rem)] overflow-y-auto shadow-2xl space-y-4 sm:space-y-5"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--brand-soft)] text-[var(--brand-text)] flex items-center justify-center shadow-xs shrink-0">
                  <Palette className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {t('chooseAppColor', 'Choose App Color')}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {t('appColorModalDesc', 'Select your preferred accent tone for the entire interface.')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsColorModalOpen(false)}
                className="w-10 h-10 flex items-center justify-center p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1" role="radiogroup" aria-label={t('appColorTitle', 'App Color')}>
              {(appColors || []).map((color) => {
                const isSelected = appColor === color.id;

                return (
                  <button
                    key={color.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setAppColor(color.id)}
                    className={`w-full p-3 rounded-2xl border text-left cursor-pointer transition-all flex items-center justify-between ${
                      isSelected
                        ? 'border-[var(--brand-primary)] bg-[var(--brand-soft)] shadow-xs ring-2 ring-[var(--brand-primary)]/20'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#142c29] hover:bg-slate-50 dark:hover:bg-[#183633]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="w-5 h-5 rounded-full shadow-xs border border-black/15 dark:border-white/25 shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">
                        {color.label}
                      </span>
                    </div>

                    {isSelected ? (
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--brand-text)] bg-white/70 dark:bg-slate-900/60 px-2 py-0.5 rounded-lg border border-[var(--brand-border)]">
                        <CheckCircle2 className="w-4 h-4 text-[var(--brand-accent)]" />
                        <span>{t('selectedCheck', '✓ Selected')}</span>
                      </div>
                    ) : (
                      <span className="w-4 h-4 rounded-full border-2 border-slate-300 dark:border-slate-600 inline-block shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <Button
                variant="primary"
                size="md"
                onClick={() => setIsColorModalOpen(false)}
                className="w-full font-bold"
              >
                {t('doneBtn', 'Done')}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Background Color Modal Sheet */}
      {isBgModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setIsBgModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#102321] rounded-3xl border border-slate-200 dark:border-[#1e3e3a] p-4 sm:p-6 max-w-md w-full max-h-[calc(100dvh-2rem)] overflow-y-auto shadow-2xl space-y-4 sm:space-y-5"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--primary-soft)] text-[var(--accent-text)] flex items-center justify-center shadow-xs shrink-0">
                  <Palette className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {t('bgColorTitle', 'Background Color Preset')}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {t('bgColorDesc', 'Customize canvas tone for eye comfort.')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsBgModalOpen(false)}
                className="w-10 h-10 flex items-center justify-center p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1" role="radiogroup" aria-label={t('bgColorTitle', 'Background Color')}>
              {(backgroundPresets || []).map((preset) => {
                const isSelected = backgroundColor === preset.id;

                return (
                  <button
                    key={preset.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setBackgroundColor(preset.id)}
                    className={`w-full p-3 rounded-2xl border text-left cursor-pointer transition-all flex items-center justify-between ${
                      isSelected
                        ? 'border-[var(--primary)] bg-[var(--primary-soft)] shadow-xs ring-2 ring-[var(--accent-ring)]'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#142c29] hover:bg-slate-50 dark:hover:bg-[#183633]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="w-5 h-5 rounded-full shadow-xs border border-slate-300 dark:border-slate-600 shrink-0"
                        style={{ backgroundColor: preset.hex || (theme === 'dark' ? '#0B1716' : '#FAF9F6') }}
                      />
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">
                        {preset.label}
                      </span>
                    </div>

                    {isSelected ? (
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-text)] bg-white/70 dark:bg-slate-900/60 px-2 py-0.5 rounded-lg border border-[var(--accent-border)]">
                        <CheckCircle2 className="w-4 h-4 text-[var(--accent)]" />
                        <span>{t('selectedCheck', '✓ Selected')}</span>
                      </div>
                    ) : (
                      <span className="w-4 h-4 rounded-full border-2 border-slate-300 dark:border-slate-600 inline-block shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <Button
                variant="primary"
                size="md"
                onClick={() => setIsBgModalOpen(false)}
                className="w-full font-bold"
              >
                {t('doneBtn', 'Done')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
