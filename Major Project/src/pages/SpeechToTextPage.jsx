import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Mic,
  MicOff,
  Copy,
  Check,
  RotateCcw,
  Volume2,
  Languages,
  AlertCircle,
  Video,
  Sparkles,
  Info,
  CheckCircle2
} from 'lucide-react';
import Button from '../components/common/Button';
import StatusBadge from '../components/common/StatusBadge';
import { useLanguage } from '../context/LanguageContext';
import { useSettings } from '../context/SettingsContext';

// Exact ISL demonstration video mapping using actual files present in public/islvideos/
const ISL_VIDEOS = {
  'be careful': {
    title: 'Be Careful',
    filename: 'Be-Careful.mp4',
    src: '/islvideos/Be-Careful.mp4',
    description: 'Indian Sign Language demonstration for "Be Careful".'
  },
  'call me later': {
    title: 'Call Me Later',
    filename: 'Call-Me-Later.mp4',
    src: '/islvideos/Call-Me-Later.mp4',
    description: 'Indian Sign Language demonstration for "Call Me Later".'
  },
  'dont worry': {
    title: 'Dont Worry',
    filename: 'Dont-worry.mp4',
    src: '/islvideos/Dont-worry.mp4',
    description: 'Indian Sign Language demonstration for "Dont Worry".'
  },
  'go straight': {
    title: 'Go Straight',
    filename: 'Go-straight.mp4',
    src: '/islvideos/Go-straight.mp4',
    description: 'Indian Sign Language demonstration for "Go Straight".'
  },
  'good afternoon': {
    title: 'Good Afternoon',
    filename: 'Good-afternoon.mp4',
    src: '/islvideos/Good-afternoon.mp4',
    description: 'Indian Sign Language demonstration for "Good Afternoon".'
  },
  'good morning': {
    title: 'Good Morning',
    filename: 'Good-morning.mp4',
    src: '/islvideos/Good-morning.mp4',
    description: 'Indian Sign Language demonstration for "Good Morning".'
  },
  'help me please': {
    title: 'Help Me Please',
    filename: 'Help-me-please.mp4',
    src: '/islvideos/Help-me-please.mp4',
    description: 'Indian Sign Language demonstration for "Help Me Please".'
  },
  'how are you': {
    title: 'How Are You',
    filename: 'How-are-you.mp4',
    src: '/islvideos/How-are-you.mp4',
    description: 'Indian Sign Language demonstration for "How Are You".'
  },
  'i am deaf': {
    title: 'I Am Deaf',
    filename: 'I-am-deaf.mp4',
    src: '/islvideos/I-am-deaf.mp4',
    description: 'Indian Sign Language demonstration for "I Am Deaf".'
  },
  'sorry': {
    title: 'Sorry',
    filename: 'Sorry.mp4',
    src: '/islvideos/Sorry.mp4',
    description: 'Indian Sign Language demonstration for "Sorry".'
  },
  'thank you': {
    title: 'Thank You',
    filename: 'Thank-you.mp4',
    src: '/islvideos/Thank-you.mp4',
    description: 'Indian Sign Language demonstration for "Thank You".'
  },
  'what is your name': {
    title: 'What Is Your Name',
    filename: 'What-is-your-name.mp4',
    src: '/islvideos/What-is-your-name.mp4',
    description: 'Indian Sign Language demonstration for "What Is Your Name".'
  }
};

// Normalized safe aliases mapping to canonical phrases
const SAFE_ALIASES = {
  // English safe variants
  'im deaf': 'i am deaf',
  "i'm deaf": 'i am deaf',
  'im happy': 'i am happy',
  "i'm happy": 'i am happy',
  'im fine': 'i am fine',
  "i'm fine": 'i am fine',
  "don't worry": 'dont worry',
  'dont worry': 'dont worry',
  'please help me': 'help me please',
  'help me': 'help me please',
  "what's your name": 'what is your name',
  'whats your name': 'what is your name',
  'what is ur name': 'what is your name',
  'go straight ahead': 'go straight',
  'thanks': 'thank you',
  'thank u': 'thank you',
  'thanks a lot': 'thank you',
  'i am sorry': 'sorry',
  "i'm sorry": 'sorry',
  'im sorry': 'sorry',
  'so sorry': 'sorry',

  // Hindi (hi)
  'सुप्रभात': 'good morning',
  'शुभ दोपहर': 'good afternoon',
  'आप कैसे हैं': 'how are you',
  'तुम कैसे हो': 'how are you',
  'कृपया मेरी मदद करें': 'help me please',
  'मेरी मदद करें': 'help me please',
  'सावधान रहें': 'be careful',
  'चिंता मत करो': 'dont worry',
  'चिंता न करें': 'dont worry',
  'मुझे बाद में कॉल करें': 'call me later',
  'सीधे जाओ': 'go straight',
  'मैं बधिर हूँ': 'i am deaf',
  'आपका नाम क्या है': 'what is your name',
  'तुम्हारा नाम क्या है': 'what is your name',
  'धन्यवाद': 'thank you',
  'शुक्रिया': 'thank you',
  'माफ़ कीजिए': 'sorry',
  'माफ कीजिए': 'sorry',
  'क्षमा करें': 'sorry',

  // Kannada (kn)
  'ಶುಭೋದಯ': 'good morning',
  'ಶುಭ ಮಧ್ಯಾಹ್ನ': 'good afternoon',
  'ಹೇಗಿದ್ದೀರಾ': 'how are you',
  'ನೀವು ಹೇಗಿದ್ದೀರಿ': 'how are you',
  'ದಯವಿಟ್ಟು ನನಗೆ ಸಹಾಯ ಮಾಡಿ': 'help me please',
  'ನನಗೆ ಸಹಾಯ ಮಾಡಿ': 'help me please',
  'ಜಾಗರೂಕರಾಗಿರಿ': 'be careful',
  'ಚಿಂತಿಸಬೇಡಿ': 'dont worry',
  'ಚಿಂತೆ ಮಾಡಬೇಡಿ': 'dont worry',
  'ನಂತರ ನನಗೆ ಕರೆ ಮಾಡಿ': 'call me later',
  'ನೇರವಾಗಿ ಹೋಗಿ': 'go straight',
  'ನಾನು ಕಿವುಡ': 'i am deaf',
  'ನಿಮ್ಮ ಹೆಸರೇನು': 'what is your name',
  'ನಿನ್ನ ಹೆಸರೇನು': 'what is your name',
  'ಧನ್ಯವಾದಗಳು': 'thank you',
  'ಧನ್ಯವಾದ': 'thank you',
  'ಕ್ಷಮಿಸಿ': 'sorry',

  // Marathi (mr)
  'शुभ सकाळ': 'good morning',
  'शुभ प्रभात': 'good morning',
  'शुभ दुपार': 'good afternoon',
  'कसे आहात': 'how are you',
  'तुम्ही कसे आहात': 'how are you',
  'कृपया मला मदत करा': 'help me please',
  'मला मदत करा': 'help me please',
  'काळजी घ्या': 'be careful',
  'काळजी करू नका': 'dont worry',
  'चिंता करू नका': 'dont worry',
  'मला नंतर फोन करा': 'call me later',
  'सरळ जा': 'go straight',
  'मी बहिरा आहे': 'i am deaf',
  'तुमचे नाव काय आहे': 'what is your name',
  'तुझे नाव काय आहे': 'what is your name',
  'धन्यवाद': 'thank you',
  'माफ करा': 'sorry',
  'क्षमस्व': 'sorry',

  // Tamil (ta)
  'காலை வணக்கம்': 'good morning',
  'மதிய வணக்கம்': 'good afternoon',
  'எப்படி இருக்கிறீர்கள்': 'how are you',
  'தயவுசெய்து எனக்கு உதவுங்கள்': 'help me please',
  'கவனமாக இருங்கள்': 'be careful',
  'கவலைப்படாதீர்கள்': 'dont worry',
  'பிறகு என்னை அழைக்கவும்': 'call me later',
  'நேராக செல்லுங்கள்': 'go straight',
  'நான் காது கேளாதவன்': 'i am deaf',
  'உங்கள் பெயர் என்ன': 'what is your name',
  'நன்றி': 'thank you',
  'மன்னிக்கவும்': 'sorry',

  // Telugu (te)
  'శుభోదయం': 'good morning',
  'శుభ మధ్యాహ్నం': 'good afternoon',
  'ఎలా ఉన్నారు': 'how are you',
  'మీరు ఎలా ఉన్నారు': 'how are you',
  'దయచేసి నాకు సహాయం చేయండి': 'help me please',
  'జಾಗ్రత్తగా ఉండండి': 'be careful',
  'చింతించకండి': 'dont worry',
  'తరువాత నాకు కాల్ చేయండి': 'call me later',
  'నేరుగా వెళ్ళండి': 'go straight',
  'నేను బధిరుడను': 'i am deaf',
  'మీ పేరు ఏమిటి': 'what is your name',
  'ధన్యవాదాలు': 'thank you',
  'క్షమించండి': 'sorry'
};

export const normalizeSpeech = (text) => {
  if (!text || typeof text !== 'string') return '';
  let str = text
    .toLowerCase()
    .replace(/[\u2018\u2019\u2032`ʼ]/g, "'")
    .replace(/[\u201C\u201D"«»]/g, ' ')
    .replace(/\bi[']?m\b/g, 'i am')
    .replace(/\bdon[']?t\b/g, 'dont')
    .replace(/\bwhat[']?s\b/g, 'what is')
    .replace(/\bwhat[']?re\b/g, 'what are')
    .replace(/\bhow[']?re\b/g, 'how are')
    .replace(/\bhow[']?s\b/g, 'how is')
    .replace(/\bwhere[']?s\b/g, 'where is')
    .replace(/\bpls\b/g, 'please')
    .replace(/\bur\b/g, 'your');

  // Strip all Unicode punctuation (including Devanagari danda ।, double danda ॥, symbols, full stops, quotes, etc.)
  str = str.replace(/[\p{P}\p{S}]/gu, ' ');

  return str.replace(/\s+/g, ' ').trim();
};

// Strict phrase matcher for a single phrase
const matchSinglePhrase = (phrase) => {
  if (!phrase) return null;
  const rawClean = phrase.trim();
  const normalized = normalizeSpeech(rawClean);
  if (!normalized) return null;

  // 1. Direct ISL_VIDEOS exact key match
  if (ISL_VIDEOS[normalized]) {
    return ISL_VIDEOS[normalized];
  }

  // 2. Exact match in SAFE_ALIASES (lookup by normalized or cleaned string)
  const canonical = SAFE_ALIASES[normalized] || SAFE_ALIASES[rawClean] || SAFE_ALIASES[rawClean.toLowerCase()];
  if (canonical && ISL_VIDEOS[canonical]) {
    return ISL_VIDEOS[canonical];
  }

  return null;
};

export const findMatchingIslVideo = (rawText) => {
  if (!rawText || typeof rawText !== 'string') return null;

  // 1. First attempt: match the entire input text strictly
  const directMatch = matchSinglePhrase(rawText);
  if (directMatch) return directMatch;

  // 2. If the user spoke multiple sentences / clauses (continuous speech recognition),
  // split by sentence/phrase delimiters and strictly match the most recent recognized phrase
  const segments = rawText
    .split(/[\n\r.?!;,\u0964\u0965]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  // Check segments from last (newest spoken phrase) to first
  for (let i = segments.length - 1; i >= 0; i--) {
    const matched = matchSinglePhrase(segments[i]);
    if (matched) return matched;
  }

  return null;
};

const SAMPLE_INPUTS = {
  en: ['Good morning', 'How are you', 'Help me please', 'Dont worry', 'What is your name', 'Sorry', 'Thank you', 'I am deaf', 'Be careful', 'Call me later', 'Go straight', 'Good afternoon'],
  hi: ['सुप्रभात', 'आप कैसे हैं', 'कृपया मेरी मदद करें', 'चिंता मत करो', 'आपका नाम क्या है', 'धन्यवाद', 'माफ़ कीजिए', 'मैं बधिर हूँ', 'सावधान रहें'],
  kn: ['ಶುಭೋದಯ', 'ಹೇಗಿದ್ದೀರಾ', 'ದಯವಿಟ್ಟು ನನಗೆ ಸಹಾಯ ಮಾಡಿ', 'ಚಿಂತಿಸಬೇಡಿ', 'ನಿಮ್ಮ ಹೆಸರೇನು', 'ಧನ್ಯವಾದಗಳು', 'ಕ್ಷಮಿಸಿ', 'ನಾನು ಕಿವುಡ', 'ಜಾಗರೂಕರಾಗಿರಿ'],
  mr: ['शुभ सकाळ', 'कसे आहात', 'कृपया मला मदत करा', 'काळजी करू नका', 'तुमचे नाव काय आहे', 'धन्यवाद', 'माफ करा', 'मी बहिरा आहे', 'काळजी घ्या'],
  ta: ['காலை வணக்கம்', 'எப்படி இருக்கிறீர்கள்', 'தயவுசெய்து எனக்கு உதவுங்கள்', 'உங்கள் பெயர் என்ன', 'நன்றி', 'மன்னிக்கவும்'],
  te: ['శుభోదయం', 'ఎలా ఉన్నారు', 'దయచేసి నాకు సహాయం చేయండి', 'మీ పేరు ఏమిటి', 'ధన్యవాదాలు', 'క్షమించండి']
};

export default function SpeechToTextPage() {
  const { t, speechInputLanguage, setSpeechInputLanguage, languages } = useLanguage();
  const { speakText } = useSettings();

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const [permissionError, setPermissionError] = useState(null);

  const recognitionRef = useRef(null);
  const timerRef = useRef(null);
  const videoRef = useRef(null);
  const [videoLoadError, setVideoLoadError] = useState(false);

  // Map app language code to BCP-47 for SpeechRecognition
  const getBcp47Locale = (code) => {
    if (!code) return 'en-IN';
    const base = code.split('-')[0].toLowerCase();
    switch (base) {
      case 'hi': return 'hi-IN';
      case 'kn': return 'kn-IN';
      case 'mr': return 'mr-IN';
      case 'ta': return 'ta-IN';
      case 'te': return 'te-IN';
      case 'en': return 'en-IN';
      default: return 'en-IN';
    }
  };

  // Initialize SpeechRecognition instance
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = getBcp47Locale(speechInputLanguage);

      recognition.onstart = () => {
        setIsListening(true);
        setPermissionError(null);
      };

      recognition.onresult = (event) => {
        let interim = '';
        let final = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const item = event.results[i];
          if (item.isFinal) {
            final += item[0].transcript + ' ';
          } else {
            interim += item[0].transcript;
          }
        }

        if (final) {
          setTranscript((prev) => (prev ? prev.trim() + ' ' + final.trim() : final.trim()));
        }
        setInterimTranscript(interim);
      };

      recognition.onerror = (event) => {
        console.warn('SpeechRecognition error:', event.error);
        if (event.error === 'not-allowed') {
          setPermissionError('Microphone permission was denied. Please allow microphone access in your browser settings.');
        } else if (event.error === 'no-speech') {
          // Normal timeout when quiet, ignore
        } else {
          setPermissionError(`Voice recognition error: ${event.error}`);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        setInterimTranscript('');
      };

      recognitionRef.current = recognition;
    } catch (err) {
      console.warn('Could not initialize SpeechRecognition:', err);
      setIsSupported(false);
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {}
      }
    };
  }, [speechInputLanguage]);

  // Update recognition language dynamically
  useEffect(() => {
    if (recognitionRef.current && !isListening) {
      recognitionRef.current.lang = getBcp47Locale(speechInputLanguage);
    }
  }, [speechInputLanguage, isListening]);

  // Recording seconds timer
  useEffect(() => {
    if (isListening) {
      setRecordingSeconds(0);
      timerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isListening]);

  const handleStartListening = () => {
    if (!recognitionRef.current) return;
    setPermissionError(null);
    try {
      recognitionRef.current.lang = getBcp47Locale(speechInputLanguage);
      recognitionRef.current.start();
    } catch (err) {
      console.warn('Error starting speech recognition:', err);
    }
  };

  const handleStopListening = () => {
    if (!recognitionRef.current) return;
    try {
      recognitionRef.current.stop();
    } catch (err) {
      console.warn('Error stopping speech recognition:', err);
    }
    setIsListening(false);
  };

  const handleClear = () => {
    setTranscript('');
    setInterimTranscript('');
  };

  const handleCopy = () => {
    const text = (transcript + ' ' + interimTranscript).trim();
    if (text) {
      navigator.clipboard?.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSpeakTranscript = () => {
    const text = transcript.trim();
    if (text) {
      speakText(text, speechInputLanguage);
    }
  };

  // Find matching ISL demonstration video (normalized speech, exact phrase match, safe aliases)
  const currentSpokenText = (transcript || interimTranscript || '').trim();
  const matchedVideo = findMatchingIslVideo(currentSpokenText);

  // Reset video load error when matched video changes
  useEffect(() => {
    setVideoLoadError(false);
  }, [matchedVideo?.src]);

  const handleReplayVideo = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch((err) => console.warn('Could not replay video:', err));
    }
  };

  const currentLangObj = languages.find((l) => l.code === speechInputLanguage) || languages[0];

  const wordCount = transcript.trim() ? transcript.trim().split(/\s+/).length : 0;
  const charCount = transcript.length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header */}
      <div className="pb-2 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {t('pageSpeechToTextTitle', 'Speech-to-Text')}
            </h2>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[var(--primary-soft)] text-[var(--accent-text)] border border-[var(--accent-border)] font-bold">
              Web Speech API
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {t('pageSpeechToTextSubtitle', 'Speak naturally into your microphone to transcribe speech into live text in real time.')}
          </p>
        </div>

        {/* Feature Clarification Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
          <Info className="w-3.5 h-3.5 text-blue-500 shrink-0" />
          <span>Speech-to-Text (Voice → Text)</span>
        </div>
      </div>

      {/* Browser Support Warning Banner */}
      {!isSupported && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Browser Compatibility Notice:</span> The Web Speech Recognition API is not enabled by default in this browser.
            <span className="block mt-1 text-[11px] text-amber-700 dark:text-amber-300">
              For native voice-to-text recognition, please use <strong>Google Chrome</strong>, <strong>Microsoft Edge</strong>, or <strong>Safari</strong>. You can also manually type text into the transcription box below.
            </span>
          </div>
        </div>
      )}

      {/* Permission Error Banner */}
      {permissionError && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Microphone Error:</span> {permissionError}
          </div>
        </div>
      )}

      {/* Main Grid: Left Microphone Controls & Transcript | Right Demonstration Video */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Voice Recording Controls & Live Transcript Card */}
        <div className="lg:col-span-7 space-y-6 flex flex-col">
          {/* Controls Card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 border-t-4 border-t-[var(--primary)] p-4 sm:p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
              {/* Status Badge */}
              <div className="flex items-center gap-2">
                <StatusBadge state={isListening ? 'listening' : transcript ? 'ready' : 'ready'} />
                {isListening && (
                  <span className="text-xs font-mono text-rose-500 font-bold animate-pulse">
                    Recording {String(Math.floor(recordingSeconds / 60)).padStart(2, '0')}:
                    {String(recordingSeconds % 60).padStart(2, '0')}
                  </span>
                )}
              </div>

              {/* Speech Input Language Selector */}
              <div className="flex items-center gap-2">
                <Languages className="w-4 h-4 text-[var(--brand-accent)]" />
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Spoken Language:
                </span>
                <select
                  value={speechInputLanguage}
                  onChange={(e) => {
                    const newLang = e.target.value;
                    setSpeechInputLanguage(newLang);
                    if (recognitionRef.current && !isListening) {
                      recognitionRef.current.lang = getBcp47Locale(newLang);
                    }
                  }}
                  disabled={isListening}
                  className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/40"
                  aria-label="Speech Recognition Language"
                >
                  {languages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.code === 'en' ? 'English (India)' : `${lang.label} (${lang.native})`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Microphone Action Area */}
            <div className="flex flex-col items-center justify-center py-5 sm:py-6">
              <button
                onClick={isListening ? handleStopListening : handleStartListening}
                className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl cursor-pointer ${
                  isListening
                    ? 'bg-rose-500 hover:bg-rose-600 text-white scale-105 ring-8 ring-rose-500/20 animate-pulse'
                    : 'bg-[var(--primary)] hover:scale-105 text-white ring-4 ring-[var(--accent-ring)]'
                }`}
                aria-label={isListening ? 'Stop listening' : 'Start listening'}
              >
                {isListening ? (
                  <MicOff className="w-8 h-8 sm:w-10 sm:h-10" />
                ) : (
                  <Mic className="w-8 h-8 sm:w-10 sm:h-10" />
                )}
              </button>

              <div className="mt-4 text-center">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {isListening ? 'Listening... Speak into your microphone' : 'Click microphone to start speaking'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Locale: <code className="font-mono text-[var(--brand-text)]">{getBcp47Locale(speechInputLanguage)}</code>
                </p>
              </div>
            </div>

            {/* Quick Demo Voice Phrases */}
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Or Try Sample Voice Inputs:
              </span>
              <div className="flex flex-wrap gap-2">
                {(SAMPLE_INPUTS[speechInputLanguage] || SAMPLE_INPUTS.en).map((phrase) => (
                  <button
                    key={phrase}
                    onClick={() => setTranscript(phrase)}
                    className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-[var(--brand-soft)] hover:text-[var(--brand-text)] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                  >
                    "{phrase}"
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Transcript Display Card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 border-t-4 border-t-[var(--primary)] p-4 sm:p-6 shadow-xs flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Live Spoken Transcript
                </span>
                <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                  <span>{wordCount} words</span>
                  <span>•</span>
                  <span>{charCount} chars</span>
                </div>
              </div>

              {/* Transcript Text Area (editable) */}
              <div className="relative">
                <textarea
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                  placeholder="Spoken words will appear here in real time as you speak..."
                  rows={5}
                  className="w-full p-3 sm:p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-sm sm:text-base leading-relaxed focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/40 resize-none font-sans"
                />

                {/* Interim Live Stream text overlay if actively speaking */}
                {interimTranscript && (
                  <div className="mt-1 text-xs text-[var(--brand-accent)] italic px-2">
                    Speaking: "{interimTranscript}"
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
              <Button
                onClick={handleClear}
                disabled={!transcript && !interimTranscript}
                variant="ghost"
                size="sm"
                icon={RotateCcw}
                className="min-h-[40px]"
              >
                Clear
              </Button>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  onClick={handleCopy}
                  disabled={!transcript}
                  variant="outline"
                  size="sm"
                  icon={copied ? Check : Copy}
                  className={`min-h-[40px] ${copied ? 'text-emerald-500' : ''}`}
                >
                  {copied ? 'Copied!' : 'Copy Text'}
                </Button>

                {/* Distinct Text-to-Speech button clearly labeled */}
                <Button
                  onClick={handleSpeakTranscript}
                  disabled={!transcript}
                  variant="primary"
                  size="sm"
                  icon={Volume2}
                  className="min-h-[40px]"
                  title="Read transcript aloud using device speakers (Text-to-Speech)"
                >
                  Read Aloud (TTS)
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Matched Sign Demonstration Video */}
        <div className="lg:col-span-5 space-y-6 flex flex-col">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 border-t-4 border-t-[var(--primary)] p-4 sm:p-6 shadow-xs flex-1 flex flex-col">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-[var(--brand-soft)] text-[var(--brand-text)]">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">
                    ISL Sign Demonstration
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Educational gesture preview for recognized speech
                  </p>
                </div>
              </div>

              {matchedVideo && !videoLoadError && (
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Matched
                </span>
              )}
            </div>

            {/* Video Viewport */}
            <div className="relative flex-1 min-h-[220px] sm:min-h-[280px] bg-slate-950 rounded-2xl border-2 border-slate-800 overflow-hidden flex flex-col items-center justify-center p-3 sm:p-4">
              {matchedVideo && !videoLoadError ? (
                <div className="w-full h-full flex flex-col items-center justify-center">
                  <video
                    ref={videoRef}
                    key={matchedVideo.src}
                    src={matchedVideo.src}
                    controls
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    onError={() => setVideoLoadError(true)}
                    className="w-full max-h-[280px] object-contain rounded-xl bg-black"
                  />
                  <div className="mt-3 text-center flex flex-col items-center">
                    <span className="text-sm font-bold text-white block">
                      "{matchedVideo.title}"
                    </span>
                    <span className="text-xs text-slate-400 max-w-xs block mt-0.5">
                      {matchedVideo.description}
                    </span>
                    <button
                      onClick={handleReplayVideo}
                      className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 font-medium transition-colors cursor-pointer border border-slate-700"
                      aria-label="Replay ISL demonstration video"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-blue-400" />
                      Replay Video
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center p-6 flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-3 text-3xl">
                    🤟
                  </div>
                  <h4 className="text-sm font-bold text-slate-300">
                    {matchedVideo && videoLoadError
                      ? 'Video Demonstration Unavailable'
                      : currentSpokenText
                      ? 'No Sign Video Matched'
                      : 'Awaiting Spoken Phrase'}
                  </h4>
                  <p className="text-xs text-slate-400 max-w-xs mt-1">
                    {matchedVideo && videoLoadError
                      ? 'Could not load video demonstration for this sign.'
                      : currentSpokenText
                      ? 'No ISL demonstration video is available for this phrase yet.'
                      : 'Speak into your microphone or pick a sample voice input below to view its Indian Sign Language demonstration.'}
                  </p>
                </div>
              )}
            </div>

            {/* Educational Note */}
            <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400">
              <span className="font-bold text-slate-800 dark:text-slate-200">How it connects:</span>
              <p className="mt-0.5">
                Speech-to-Text listens to your spoken voice, transcribes it, and visually maps standard phrases to their Indian Sign Language demonstrations for two-way communication.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
