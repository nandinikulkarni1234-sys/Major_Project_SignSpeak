import React, { createContext, useContext, useState } from 'react';
import { translations } from '../i18n/translations';
import { translateIslOutput } from '../i18n/outputTranslations';

const LanguageContext = createContext(null);

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', native: 'English', bcp47: 'en-IN', displayName: 'English' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ', bcp47: 'kn-IN', displayName: 'Kannada (ಕನ್ನಡ)' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी', bcp47: 'hi-IN', displayName: 'Hindi (हिन्दी)' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்', bcp47: 'ta-IN', displayName: 'Tamil (தமிழ்)' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు', bcp47: 'te-IN', displayName: 'Telugu (తెలుగు)' },
  { code: 'mr', label: 'Marathi', native: 'मराठी', bcp47: 'mr-IN', displayName: 'Marathi (मराठी)' }
];

export function LanguageProvider({ children }) {
  // STATE 1: Website Interface & ISL Output Language (controlled by Top Header dropdown & Settings)
  const [interfaceLanguage, setInterfaceLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem('signspeak_interface_language');
      if (saved && SUPPORTED_LANGUAGES.some((l) => l.code === saved)) {
        return saved;
      }
      return 'en';
    } catch {
      return 'en';
    }
  });

  // Single unified language for both Interface UI and ISL Output Translation
  const outputLanguage = interfaceLanguage;

  // STATE 2: Speech Input Language (microphone speech recognition in Settings & Speech → ISL)
  const [speechInputLanguage, setSpeechInputLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem('signspeak_speech_input_language');
      if (saved && SUPPORTED_LANGUAGES.some((l) => l.code === saved)) {
        return saved;
      }
      return 'en';
    } catch {
      return 'en';
    }
  });

  // Persist Interface Language to localStorage and keep legacy keys aligned
  const setInterfaceLanguage = (langCode) => {
    setInterfaceLanguageState(langCode);
    try {
      localStorage.setItem('signspeak_interface_language', langCode);
      localStorage.setItem('signspeak_output_language', langCode);
    } catch (e) {
      console.warn('Could not persist language:', e);
    }
  };

  const setOutputLanguage = setInterfaceLanguage;

  // Persist Speech Input Language to localStorage
  const setSpeechInputLanguage = (langCode) => {
    setSpeechInputLanguageState(langCode);
    try {
      localStorage.setItem('signspeak_speech_input_language', langCode);
    } catch (e) {
      console.warn('Could not persist speech input language:', e);
    }
  };

  /**
   * Translates UI key according to the active `interfaceLanguage`.
   */
  const t = (key, fallback = '') => {
    const langDict = translations[interfaceLanguage] || translations.en;
    if (langDict && langDict[key] !== undefined) {
      return langDict[key];
    }
    // Fallback to English dictionary if key missing in current language
    if (translations.en && translations.en[key] !== undefined) {
      return translations.en[key];
    }
    return fallback || key;
  };

  /**
   * Translates ISL recognized output text according to specified target language,
   * the active `outputLanguage`, or `interfaceLanguage`.
   */
  const translateOutput = (text, targetLang = null) => {
    const lang = targetLang || outputLanguage || interfaceLanguage || 'en';
    return translateIslOutput(text, lang);
  };

  return (
    <LanguageContext.Provider
      value={{
        interfaceLanguage,
        setInterfaceLanguage,
        outputLanguage,
        setOutputLanguage,
        speechInputLanguage,
        setSpeechInputLanguage,
        t,
        translateOutput,
        translateRecognizedText: translateOutput,
        languages: SUPPORTED_LANGUAGES
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
