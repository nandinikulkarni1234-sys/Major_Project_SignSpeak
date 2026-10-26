import React, { createContext, useContext, useState, useEffect } from 'react';

export const APP_COLORS = [
  {
    id: 'teal',
    label: 'Teal — Default',
    name: 'Teal',
    hex: '#0F766E',
    darkAccent: '#14B8A6',
    hoverHex: '#0D655E',
    softHex: '#DFF5F1',
    darkSoftHex: '#133431',
    borderHex: '#99F6E4',
    darkBorderHex: '#1A4A46',
    textHex: '#115E59',
    darkTextHex: '#5EEAD4'
  },
  {
    id: 'green',
    label: 'Green',
    name: 'Green',
    hex: '#2F7D5A',
    darkAccent: '#34D399',
    hoverHex: '#256649',
    softHex: '#E5F4EC',
    darkSoftHex: '#133524',
    borderHex: '#A7F3D0',
    darkBorderHex: '#1C4D37',
    textHex: '#245C43',
    darkTextHex: '#86EFAC'
  },
  {
    id: 'orange',
    label: 'Orange',
    name: 'Orange',
    hex: '#C96A24',
    darkAccent: '#FB923C',
    hoverHex: '#B25B1B',
    softHex: '#FFF0E3',
    darkSoftHex: '#3C200B',
    borderHex: '#FED7AA',
    darkBorderHex: '#5C2E12',
    textHex: '#9A4F1D',
    darkTextHex: '#FDBA74'
  },
  {
    id: 'coral',
    label: 'Coral',
    name: 'Coral',
    hex: '#C85A5A',
    darkAccent: '#F87171',
    hoverHex: '#AF4B4B',
    softHex: '#FBEAEA',
    darkSoftHex: '#381616',
    borderHex: '#FECACA',
    darkBorderHex: '#572020',
    textHex: '#994444',
    darkTextHex: '#FCA5A5'
  },
  {
    id: 'violet',
    label: 'Violet',
    name: 'Violet',
    hex: '#6D5AA8',
    darkAccent: '#A78BFA',
    hoverHex: '#5B4890',
    softHex: '#F0ECFA',
    darkSoftHex: '#251E3D',
    borderHex: '#DDD6FE',
    darkBorderHex: '#3A2D5C',
    textHex: '#554580',
    darkTextHex: '#C4B5FD'
  },
  {
    id: 'rose',
    label: 'Rose',
    name: 'Rose',
    hex: '#B55370',
    darkAccent: '#F472B6',
    hoverHex: '#9B425B',
    softHex: '#F8EAF0',
    darkSoftHex: '#3A1823',
    borderHex: '#FBCFE8',
    darkBorderHex: '#552233',
    textHex: '#8A4058',
    darkTextHex: '#F9A8D4'
  },
  {
    id: 'amber',
    label: 'Amber',
    name: 'Amber',
    hex: '#A66A00',
    darkAccent: '#FBBF24',
    hoverHex: '#8C5900',
    softHex: '#FFF3D6',
    darkSoftHex: '#352200',
    borderHex: '#FDE68A',
    darkBorderHex: '#533500',
    textHex: '#7A4D00',
    darkTextHex: '#FCD34D'
  },
  {
    id: 'blue',
    label: 'Blue',
    name: 'Blue',
    hex: '#3578A8',
    darkAccent: '#60A5FA',
    hoverHex: '#2A628A',
    softHex: '#E8F3FA',
    darkSoftHex: '#172A3A',
    borderHex: '#BFDBFE',
    darkBorderHex: '#1E3A52',
    textHex: '#285D82',
    darkTextHex: '#93C5FD'
  }
];

export const BACKGROUND_PRESETS = [
  { id: 'default', label: 'Default', hex: null, isDark: false },
  { id: 'warm-neutral', label: 'Warm Light', hex: '#FAF9F6', isDark: false },
  { id: 'white', label: 'Pure White', hex: '#ffffff', isDark: false },
  { id: 'soft-mint', label: 'Soft Mint', hex: '#F4FBF9', isDark: false },
  { id: 'soft-gray', label: 'Soft Gray', hex: '#f1f5f9', isDark: false },
  { id: 'light-green', label: 'Light Green', hex: '#f0fdf4', isDark: false },
  { id: 'warm-beige', label: 'Warm Beige', hex: '#faf7f2', isDark: false },
  { id: 'deep-teal-dark', label: 'Deep Dark Teal', hex: '#0B1716', isDark: true },
  { id: 'dark-navy', label: 'Dark Slate', hex: '#0f172a', isDark: true },
  { id: 'black', label: 'OLED Black', hex: '#09090b', isDark: true }
];

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  // Appearance (light, dark, system)
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('signspeak_theme') || 'light';
    } catch {
      return 'light';
    }
  });

  // App Color (teal, green, orange, coral, violet, rose, amber)
  const [appColor, setAppColorState] = useState(() => {
    try {
      const saved = localStorage.getItem('signspeak_app_color');
      if (saved && APP_COLORS.some((c) => c.id === saved)) {
        return saved;
      }
      return 'teal';
    } catch {
      return 'teal';
    }
  });

  const setAppColor = (colorId) => {
    setAppColorState(colorId);
    try {
      localStorage.setItem('signspeak_app_color', colorId);
    } catch {}
  };

  // Background Color Preset
  const [backgroundColor, setBackgroundColor] = useState(() => {
    try {
      return localStorage.getItem('signspeak_bg_color') || 'default';
    } catch {
      return 'default';
    }
  });
  
  // Accessibility
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [reduceAnimation, setReduceAnimation] = useState(false);
  const [audioCaptions, setAudioCaptions] = useState(true);

  // Recognition Settings
  const [confidenceThreshold, setConfidenceThreshold] = useState(75);
  const [showConfidence, setShowConfidence] = useState(true);
  const [autoSpeak, setAutoSpeak] = useState(false);

  // Speech & TTS Settings
  const [ttsLanguage, setTtsLanguage] = useState('en');
  const [voiceSpeed, setVoiceSpeed] = useState(1.0);
  const [voicePitch, setVoicePitch] = useState(1.0);

  // Active Subtitle / Audio Toast Event
  const [activeSpeechCaption, setActiveSpeechCaption] = useState(null);

  // Sync HTML root classes and styles for global styling
  useEffect(() => {
    const root = document.documentElement;

    // Theme (Light / Dark / System)
    try {
      localStorage.setItem('signspeak_theme', theme);
    } catch {}

    const applyTheme = (isDark) => {
      if (isDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }

      // Update central theme and brand CSS variables with dark mode adjustments
      const colorConfig = APP_COLORS.find((c) => c.id === appColor) || APP_COLORS[0];

      // Central theme system variables
      root.style.setProperty('--primary', colorConfig.hex);
      root.style.setProperty('--primary-dark', colorConfig.textHex);
      root.style.setProperty('--primary-light', colorConfig.softHex);
      root.style.setProperty('--primary-hover', colorConfig.hoverHex);
      root.style.setProperty('--primary-soft', isDark ? colorConfig.darkSoftHex : colorConfig.softHex);
      root.style.setProperty('--accent', isDark ? colorConfig.darkAccent : colorConfig.hex);
      root.style.setProperty('--accent-hover', isDark ? colorConfig.darkAccent : colorConfig.hoverHex);
      root.style.setProperty('--accent-border', isDark ? colorConfig.darkBorderHex : colorConfig.borderHex);
      root.style.setProperty('--accent-text', isDark ? colorConfig.darkTextHex : colorConfig.textHex);
      root.style.setProperty('--accent-ring', `${colorConfig.hex}40`);

      // Brand compatibility aliases
      root.style.setProperty('--brand-primary', colorConfig.hex);
      root.style.setProperty('--brand-hover', colorConfig.hoverHex);
      root.style.setProperty('--brand-accent', isDark ? colorConfig.darkAccent : colorConfig.hex);
      root.style.setProperty('--brand-soft', isDark ? colorConfig.darkSoftHex : colorConfig.softHex);
      root.style.setProperty('--brand-border', isDark ? colorConfig.darkBorderHex : colorConfig.borderHex);
      root.style.setProperty('--brand-text', isDark ? colorConfig.darkTextHex : colorConfig.textHex);
      root.style.setProperty('--brand-ring', `${colorConfig.hex}40`);

      // Update default background if set to 'default'
      const preset = BACKGROUND_PRESETS.find((p) => p.id === backgroundColor);
      if (preset && preset.hex) {
        root.style.backgroundColor = preset.hex;
        document.body.style.backgroundColor = preset.hex;
      } else {
        const defaultBg = isDark ? '#0B1716' : '#FAF9F6';
        root.style.backgroundColor = defaultBg;
        document.body.style.backgroundColor = defaultBg;
      }
    };

    let mediaQuery = null;
    let listener = null;

    if (theme === 'system') {
      mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      applyTheme(mediaQuery.matches);
      listener = (e) => applyTheme(e.matches);
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', listener);
      } else if (mediaQuery.addListener) {
        mediaQuery.addListener(listener);
      }
    } else {
      applyTheme(theme === 'dark');
    }

    // App Color persistence
    try {
      localStorage.setItem('signspeak_app_color', appColor);
    } catch {}

    // High Contrast
    if (highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }

    // Large Text
    if (largeText) {
      root.classList.add('text-large');
    } else {
      root.classList.remove('text-large');
    }

    // Reduce Animation
    if (reduceAnimation) {
      root.classList.add('reduce-motion');
    } else {
      root.classList.remove('reduce-motion');
    }

    // Background Color Preset persistence
    try {
      localStorage.setItem('signspeak_bg_color', backgroundColor);
    } catch {}

    return () => {
      if (mediaQuery && listener) {
        if (mediaQuery.removeEventListener) {
          mediaQuery.removeEventListener('change', listener);
        } else if (mediaQuery.removeListener) {
          mediaQuery.removeListener(listener);
        }
      }
    };
  }, [theme, appColor, backgroundColor, highContrast, largeText, reduceAnimation]);

  /**
   * Accessible Speech Dispatcher:
   * Uses SpeechSynthesis if supported, and always displays visual captions for deaf/hard-of-hearing accessibility.
   * Supports exactly 6 Indian Languages:
   * en-IN, kn-IN (Kannada), hi-IN (Hindi), ta-IN (Tamil), te-IN (Telugu), mr-IN (Marathi).
   */
  const speakText = (text, langCode = null) => {
    if (!text || !text.trim()) return;

    // Set on-screen subtitle caption
    setActiveSpeechCaption(text);
    setTimeout(() => {
      setActiveSpeechCaption(null);
    }, 3500);

    // Browser Speech Synthesis
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel(); // Stop any pending speech
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = voiceSpeed;
        utterance.pitch = voicePitch;

        // Determine target language code: fallback to stored interface language
        let savedLang = 'en';
        try {
          savedLang = localStorage.getItem('signspeak_interface_language') || 'en';
        } catch {}
        const target = (langCode || savedLang || 'en').toLowerCase();

        if (target === 'hi' || target === 'hindi') {
          utterance.lang = 'hi-IN';
        } else if (target === 'kn' || target === 'kannada') {
          utterance.lang = 'kn-IN';
        } else if (target === 'ta' || target === 'tamil') {
          utterance.lang = 'ta-IN';
        } else if (target === 'te' || target === 'telugu') {
          utterance.lang = 'te-IN';
        } else if (target === 'mr' || target === 'marathi') {
          utterance.lang = 'mr-IN';
        } else {
          utterance.lang = 'en-IN';
        }

        // Try to match an installed browser voice for the target language
        const voices = window.speechSynthesis.getVoices();
        const matchedVoice = voices.find((v) =>
          v.lang === utterance.lang ||
          v.lang.replace('_', '-').toLowerCase() === utterance.lang.toLowerCase() ||
          v.lang.toLowerCase().startsWith(target)
        );
        if (matchedVoice) {
          utterance.voice = matchedVoice;
        }

        window.speechSynthesis.speak(utterance);
      } catch (err) {
        console.warn('Speech synthesis unavailable:', err);
      }
    }
  };

  return (
    <SettingsContext.Provider
      value={{
        theme,
        setTheme,
        appColor,
        setAppColor,
        appColors: APP_COLORS,
        backgroundColor,
        setBackgroundColor,
        backgroundPresets: BACKGROUND_PRESETS,
        highContrast,
        setHighContrast,
        largeText,
        setLargeText,
        reduceAnimation,
        setReduceAnimation,
        audioCaptions,
        setAudioCaptions,
        confidenceThreshold,
        setConfidenceThreshold,
        showConfidence,
        setShowConfidence,
        autoSpeak,
        setAutoSpeak,
        ttsLanguage,
        setTtsLanguage,
        voiceSpeed,
        setVoiceSpeed,
        voicePitch,
        setVoicePitch,
        activeSpeechCaption,
        speakText
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
