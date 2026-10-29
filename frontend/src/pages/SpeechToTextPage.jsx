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
  CheckCircle2,
  Loader2,
  Layers
} from 'lucide-react';
import Button from '../components/common/Button';
import StatusBadge from '../components/common/StatusBadge';
import { useLanguage } from '../context/LanguageContext';
import { useSettings } from '../context/SettingsContext';

import {
  findMatchingIslVideo,
  normalizeSpeech
} from '../data/signVideoMap';

const SAMPLE_INPUTS = {
  en: [
    'Are you hungry',
    'Please clean the room',
    'What is your mobile number',
    'Where is the bathroom',
    'Sit down and stand up',
    'Did you book tickets',
    'All the best',
    'Flower is beautiful',
    'Good morning',
    'How are you',
    'Dont worry',
    'Help me please',
    'I am deaf'
  ],
  hi: [
    'आप कैसे हैं',
    'क्या आपको भूख लगी है',
    'दरवाजा खोलो',
    'कृपया कमरा साफ करें',
    'शौचालय कहाँ है',
    'सुप्रभात',
    'चिंता मत करो',
    'सावधान रहें'
  ],
  kn: [
    'ಹೇಗಿದ್ದೀರಾ',
    'ನಿಮಗೆ ಹಸಿವಾಗಿದೆಯೇ',
    'ಬಾಗಿಲು ತೆರೆಯಿರಿ',
    'ದಯವಿಟ್ಟು ಕೊಠಡಿಯನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ',
    'ಶುಭೋದಯ',
    'ಚಿಂತಿಸಬೇಡಿ'
  ],
  mr: [
    'कसे आहात',
    'तुम्हाला भूक लागली आहे का',
    'दार उघडा',
    'कृपया खोली स्वच्छ करा',
    'शुभ सकाळ',
    'काळजी करू नका'
  ],
  ta: [
    'எப்படி இருக்கிறீர்கள்',
    'உங்களுக்கு பசிக்கிறதா',
    'கதவைத் திறங்கள்',
    'காலை வணக்கம்',
    'கவலைப்படாதீர்கள்'
  ],
  te: [
    'ఎలా ఉన్నారు',
    'మీకు ఆకలిగా ఉందా',
    'తలుపు తెరవండి',
    'దయచేసి గదిని శుభ్రం చేయండి',
    'శుభోదయం',
    'చింతించకండి'
  ]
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
  const [isVideoLoading, setIsVideoLoading] = useState(false);
  const [currentSequenceIndex, setCurrentSequenceIndex] = useState(0);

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

  // Find matching ISL demonstration video (exact, normalized, sequential word playback, or null)
  const currentSpokenText = (transcript || interimTranscript || '').trim();
  const matchResult = findMatchingIslVideo(currentSpokenText);
  const isSequential = Boolean(matchResult?.isSequential);
  const activeVideo = isSequential
    ? (matchResult?.sequence[currentSequenceIndex] || matchResult?.sequence[0] || null)
    : (matchResult?.video || null);

  // Reset sequence index and error when spoken text changes
  useEffect(() => {
    setCurrentSequenceIndex(0);
    setVideoLoadError(false);
    setIsVideoLoading(false);
  }, [currentSpokenText]);

  // Auto-play when advancing in a sequence
  useEffect(() => {
    if (isSequential && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [currentSequenceIndex, isSequential]);

  const handleVideoEnded = () => {
    if (isSequential && matchResult?.sequence) {
      if (currentSequenceIndex < matchResult.sequence.length - 1) {
        setCurrentSequenceIndex((prev) => prev + 1);
      }
    }
  };

  const handleReplayVideo = () => {
    if (isSequential) {
      setCurrentSequenceIndex(0);
    }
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
      <div className="pb-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-900 dark:text-white">
              {t('pageSpeechToTextTitle', 'Speech-to-Text & ISL Videos')}
            </h2>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950/70 text-purple-800 dark:text-purple-300 border border-purple-200 dark:border-purple-800 flex items-center gap-1.5 shrink-0 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
              <Mic className="w-3 h-3 text-purple-600 dark:text-purple-400" />
              Web Speech API
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t('pageSpeechToTextSubtitle', 'Speak naturally into your microphone to transcribe speech into live text and trigger synchronized ISL video demonstrations.')}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-purple-50/70 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-200/80 dark:border-purple-800">
            6 Indian Languages
          </span>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            ISL Video Sync
          </span>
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

              {activeVideo && !videoLoadError && (
                isSequential ? (
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 font-bold flex items-center gap-1.5 shadow-xs">
                    <Layers className="w-3 h-3 text-blue-500" />
                    Sequential Signs ({currentSequenceIndex + 1}/{matchResult?.totalSigns})
                  </span>
                ) : (
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 font-bold flex items-center gap-1.5 shadow-xs">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    {matchResult?.matchType === 'exact' ? 'Exact Match' : 'Sentence Match'}
                  </span>
                )
              )}
            </div>

            {/* Video Viewport */}
            <div className="relative flex-1 min-h-[220px] sm:min-h-[280px] bg-slate-950 rounded-2xl border-2 border-slate-800 overflow-hidden flex flex-col items-center justify-center p-3 sm:p-4">
              {activeVideo && !videoLoadError ? (
                <div className="w-full h-full flex flex-col items-center justify-center relative">
                  {/* Video Loading Overlay */}
                  {isVideoLoading && (
                    <div className="absolute inset-0 z-10 bg-black/60 backdrop-blur-xs flex flex-col items-center justify-center gap-2 rounded-xl text-slate-200 text-xs">
                      <Loader2 className="w-6 h-6 animate-spin text-[var(--brand-accent)]" />
                      <span>Loading sign demonstration...</span>
                    </div>
                  )}

                  <video
                    ref={videoRef}
                    key={activeVideo.src}
                    src={activeVideo.src}
                    controls
                    autoPlay
                    loop={!isSequential}
                    muted
                    playsInline
                    preload="auto"
                    onLoadStart={() => setIsVideoLoading(true)}
                    onLoadedData={() => setIsVideoLoading(false)}
                    onWaiting={() => setIsVideoLoading(true)}
                    onPlaying={() => setIsVideoLoading(false)}
                    onEnded={handleVideoEnded}
                    onError={() => {
                      setIsVideoLoading(false);
                      setVideoLoadError(true);
                    }}
                    className="w-full max-h-[280px] object-contain rounded-xl bg-black"
                  />

                  {/* Video Details & Controls */}
                  <div className="mt-3 text-center flex flex-col items-center w-full">
                    <span className="text-sm font-bold text-white block">
                      "{activeVideo.title}"
                    </span>
                    <span className="text-xs text-slate-400 max-w-sm block mt-0.5">
                      {activeVideo.description}
                    </span>

                    {/* Sequential Step Chips & Progression */}
                    {isSequential && matchResult?.sequence && (
                      <div className="w-full mt-3 pt-3 border-t border-slate-800/80">
                        <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5 px-1">
                          <span className="font-semibold text-slate-300 flex items-center gap-1">
                            <Layers className="w-3.5 h-3.5 text-blue-400" />
                            Sign Sequence:
                          </span>
                          <span className="font-mono text-blue-400">
                            Step {currentSequenceIndex + 1} of {matchResult.totalSigns}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5 justify-center">
                          {matchResult.sequence.map((step, idx) => (
                            <button
                              key={step.id + idx}
                              onClick={() => setCurrentSequenceIndex(idx)}
                              className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                                idx === currentSequenceIndex
                                  ? 'bg-[var(--primary)] text-white shadow-xs ring-1 ring-white/20'
                                  : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700/60'
                              }`}
                              title={`Jump to sign: ${step.title}`}
                            >
                              <span className="w-3.5 h-3.5 rounded-full bg-black/40 flex items-center justify-center text-[10px] font-mono">
                                {idx + 1}
                              </span>
                              <span>{step.title}</span>
                            </button>
                          ))}
                        </div>
                        <p className="text-[10px] text-amber-300/90 italic mt-2 text-center bg-amber-950/30 border border-amber-800/40 px-2 py-1 rounded-md">
                          Notice: Sequential word playback. Individual word signs are displayed sequentially, not as a single continuous ISL grammatical sentence.
                        </p>
                      </div>
                    )}

                    {/* Replay Button */}
                    <button
                      onClick={handleReplayVideo}
                      className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 font-medium transition-colors cursor-pointer border border-slate-700 shadow-xs"
                      aria-label="Replay ISL demonstration video"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-blue-400" />
                      {isSequential ? 'Replay Sign Sequence' : 'Replay Video'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center p-6 flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-3 text-3xl">
                    🤟
                  </div>
                  <h4 className="text-sm font-bold text-slate-300">
                    {activeVideo && videoLoadError
                      ? 'Video Demonstration Unavailable'
                      : currentSpokenText
                      ? 'Sign Video Not Available'
                      : 'Awaiting Spoken Phrase'}
                  </h4>
                  <p className="text-xs text-slate-400 max-w-xs mt-1">
                    {activeVideo && videoLoadError
                      ? 'Could not load video demonstration for this sign.'
                      : currentSpokenText
                      ? `No matching Indian Sign Language video or known sign sequence was found for "${currentSpokenText}".`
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
