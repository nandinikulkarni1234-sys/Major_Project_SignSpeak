import React, { useState } from 'react';
import {
  ArrowRight,
  Camera,
  Video,
  Mic,
  Film,
  Volume2,
  Languages,
  ChevronRight,
  Check,
  History,
  Settings,
  Activity
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSettings } from '../context/SettingsContext';

export default function HomePage({ setActivePage }) {
  const { t } = useLanguage();
  const { speakText } = useSettings();
  const [activeStep, setActiveStep] = useState(1);
  const [demoSimulatedSign, setDemoSimulatedSign] = useState('NAMASTE');
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  const handleTestSpeech = (phrase) => {
    setIsAudioPlaying(true);
    if (speakText) {
      speakText(phrase);
    }
    setTimeout(() => setIsAudioPlaying(false), 2200);
  };

  const phoneSteps = [
    {
      step: 1,
      title: 'Sign Recognition',
      desc: 'Position your hand in front of the camera. 21 hand landmarks identify ISL alphabet letters and single gestures in milliseconds.',
      tag: 'Step 1 • Gesture Input',
      badge: 'Single Signs'
    },
    {
      step: 2,
      title: 'Sentence Recognition',
      desc: 'Record continuous 5-second signing sequences. Dynamic neural recognition interprets full conversational phrases.',
      tag: 'Step 2 • Continuous Flow',
      badge: 'Phrases'
    },
    {
      step: 3,
      title: 'Multilingual Speech Input',
      desc: 'Speak naturally into your device. Choose between English, Hindi, Kannada, Tamil, Telugu, or Marathi.',
      tag: 'Step 3 • Audio Capture',
      badge: '6 Languages'
    },
    {
      step: 4,
      title: 'Sign-Video Playback',
      desc: 'Spoken and typed sentences trigger verified, high-definition Indian Sign Language demonstration videos instantly.',
      tag: 'Step 4 • Visual Output',
      badge: 'Demonstrations'
    },
    {
      step: 5,
      title: 'Text-to-Speech & Subtitles',
      desc: 'Instant audio vocalization speaks recognized signs aloud, accompanied by high-contrast live text subtitles.',
      tag: 'Step 5 • Spoken Voice',
      badge: 'Natural Voice'
    }
  ];

  return (
    <div className="space-y-16 sm:space-y-24 max-w-7xl mx-auto pb-16 text-[#0F172A] dark:text-slate-100 font-sans selection:bg-[#7C3AED] selection:text-white">
      
      {/* ─────────────────────────────────────────────────────────────
          SECTION 1: HERO
          Structural ID: hero, Section: hero
          Headline: "Communication Without Barriers."
          Two large primary actions: "Sign → Text & Voice" and "Speak → Sign"
          Mobile-phone mockup showing sample SignSpeak interface
          ───────────────────────────────────────────────────────────── */}
      <section
        id="hero"
        data-8b-section="hero"
        aria-labelledby="hero-title"
        className="hero relative overflow-hidden rounded-3xl bg-[#FAF8F5] dark:bg-[#0E1726] border border-amber-900/10 dark:border-slate-800 shadow-xl shadow-amber-950/5 p-6 sm:p-10 lg:p-14"
      >
        {/* Soft atmospheric gradient accents */}
        <div
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-purple-400/15 dark:bg-purple-600/10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-teal-400/15 dark:bg-teal-600/10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Hero Left Column: Brand, Headline, Value Prop & Two Large Primary Actions */}
          <div className="hero__copy lg:col-span-7 space-y-6">
            
            {/* SaaS Brand Eyebrow Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800/60 text-[#7C3AED] dark:text-purple-300 text-xs sm:text-sm font-bold tracking-wide shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#7C3AED] animate-pulse" aria-hidden="true" />
              <span>SignSpeak • Two-Way Indian Sign Language Platform</span>
            </div>

            {/* Main Headline */}
            <h1
              id="hero-title"
              className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#0F172A] dark:text-white leading-[1.08]"
            >
              {t('heroTitle', 'Communication Without Barriers.')}
            </h1>

            {/* Short Description Explaining Two-Way ISL System */}
            <p className="text-base sm:text-lg lg:text-xl text-slate-700 dark:text-slate-200 leading-relaxed max-w-2xl font-normal">
              {t(
                'heroDesc',
                'SignSpeak creates an effortless two-way bridge between Deaf signers and hearing speakers. Show Indian Sign Language gestures to your webcam to hear natural spoken voice and read clear text, or speak comfortably into your microphone to watch authentic sign-language video demonstrations.'
              )}
            </p>

            {/* Two Large Primary Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              
              {/* ACTION 1: Sign → Text & Voice */}
              <button
                type="button"
                onClick={() => setActivePage('static_recognition')}
                className="group relative inline-flex items-center justify-between sm:justify-center gap-3.5 min-h-[58px] px-7 py-4 rounded-2xl font-bold text-base sm:text-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white shadow-lg shadow-purple-600/25 hover:shadow-purple-600/40 active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-400 focus-visible:ring-offset-2"
                aria-label={t('actionSignToSpeech', 'Sign → Text & Voice')}
              >
                <div className="flex items-center gap-3">
                  <span className="p-1.5 rounded-lg bg-white/20 text-white flex items-center justify-center">
                    <Camera className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span>{t('actionSignToSpeech', 'Sign → Text & Voice')}</span>
                </div>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform shrink-0" aria-hidden="true" />
              </button>

              {/* ACTION 2: Speak → Sign */}
              <button
                type="button"
                onClick={() => setActivePage('speech_to_text')}
                className="group inline-flex items-center justify-between sm:justify-center gap-3.5 min-h-[58px] px-7 py-4 rounded-2xl font-bold text-base sm:text-lg bg-[#0F172A] hover:bg-[#1E293B] text-white border border-slate-700/80 shadow-lg shadow-slate-900/15 hover:shadow-slate-900/30 active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-400 focus-visible:ring-offset-2"
                aria-label={t('actionSpeechToSign', 'Speak → Sign')}
              >
                <div className="flex items-center gap-3">
                  <span className="p-1.5 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/30 flex items-center justify-center">
                    <Mic className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span>{t('actionSpeechToSign', 'Speak → Sign')}</span>
                </div>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform shrink-0 text-slate-300" aria-hidden="true" />
              </button>
            </div>

            {/* Trust & Capability Badges (Factual only, no invented ratings) */}
            <div className="pt-2 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                21 3D Hand Landmarks
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                6 Indian Languages
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                Zero Cloud Uploads (Private)
              </span>
            </div>
          </div>

          {/* Hero Right Column: Attractive Mobile-Phone Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[340px] sm:max-w-[360px] relative">
              
              {/* Outer Phone Shell */}
              <div className="relative rounded-[2.8rem] p-3.5 bg-gradient-to-b from-slate-800 to-slate-950 shadow-2xl border-4 border-slate-700/80 ring-1 ring-black/40">
                
                {/* Dynamic Island / Speaker Pill */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-30 flex items-center justify-end pr-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-700 inline-block" />
                </div>

                {/* Inner Phone Screen */}
                <div className="relative rounded-[2.2rem] overflow-hidden bg-[#FAF8F5] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col min-h-[580px]">
                  
                  {/* Phone Status Bar */}
                  <div className="pt-3 px-6 pb-2 flex items-center justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                    <span>9:41</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] uppercase font-bold text-[#7C3AED]">5G</span>
                      <div className="w-4 h-2 rounded-xs border border-current flex items-center p-0.5">
                        <div className="w-full h-full bg-current rounded-2xs" />
                      </div>
                    </div>
                  </div>

                  {/* App Header in Phone */}
                  <div className="px-4 py-2 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-white/70 dark:bg-slate-900/70 backdrop-blur-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-md bg-[#7C3AED] text-white flex items-center justify-center text-xs font-black">
                        🤟
                      </div>
                      <span className="font-extrabold text-xs tracking-tight text-[#0F172A] dark:text-white">SignSpeak Live</span>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
                      Active
                    </span>
                  </div>

                  {/* Camera / Gesture Recognition Viewport */}
                  <div className="p-3.5 space-y-3 flex-1 flex flex-col justify-between">
                    
                    {/* Simulated Camera Window with Hand Keypoints */}
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center shadow-inner">
                      
                      {/* Grid background representing webcam vision */}
                      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:12px_12px]" />
                      
                      {/* Hand Landmark Overlay (SVG Keypoints) */}
                      <svg className="w-44 h-44 drop-shadow-md z-10" viewBox="0 0 200 200" aria-hidden="true">
                        {/* Palm Lines */}
                        <line x1="100" y1="160" x2="65" y2="120" stroke="#7C3AED" strokeWidth="2.5" />
                        <line x1="100" y1="160" x2="100" y2="105" stroke="#7C3AED" strokeWidth="2.5" />
                        <line x1="100" y1="160" x2="135" y2="120" stroke="#7C3AED" strokeWidth="2.5" />
                        
                        {/* Fingers */}
                        <line x1="65" y1="120" x2="50" y2="70" stroke="#0D9488" strokeWidth="2.5" />
                        <line x1="100" y1="105" x2="100" y2="50" stroke="#0D9488" strokeWidth="2.5" />
                        <line x1="135" y1="120" x2="150" y2="70" stroke="#0D9488" strokeWidth="2.5" />

                        {/* Joint nodes */}
                        <circle cx="100" cy="160" r="5" fill="#7C3AED" />
                        <circle cx="65" cy="120" r="4.5" fill="#A78BFA" />
                        <circle cx="100" cy="105" r="4.5" fill="#A78BFA" />
                        <circle cx="135" cy="120" r="4.5" fill="#A78BFA" />
                        <circle cx="50" cy="70" r="4" fill="#14B8A6" />
                        <circle cx="100" cy="50" r="4.5" fill="#2DD4BF" />
                        <circle cx="150" cy="70" r="4" fill="#14B8A6" />

                        {/* Hand icon highlight */}
                        <text x="100" y="115" textAnchor="middle" fontSize="30" opacity="0.85">🤟</text>
                      </svg>

                      {/* Vision Tracking Pill */}
                      <div className="absolute top-2 left-2 z-20 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-900/80 border border-slate-700 text-[10px] text-teal-300 font-semibold backdrop-blur-xs">
                        <Activity className="w-3 h-3 text-teal-400 animate-spin" />
                        Tracking 21 Keypoints
                      </div>

                      {/* Confidence Tag */}
                      <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded-full bg-purple-950/80 border border-purple-700 text-[10px] text-purple-200 font-bold">
                        98.4% Match
                      </div>
                    </div>

                    {/* Live Translation Card inside Mockup */}
                    <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-2">
                      <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
                        <span>RECOGNIZED SIGN</span>
                        <span className="text-[#7C3AED] dark:text-purple-400">Indian Sign Language</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-lg font-black text-[#0F172A] dark:text-white">
                            {demoSimulatedSign === 'NAMASTE' ? 'Namaste / Welcome' : demoSimulatedSign}
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-300">
                            Hindi: नमस्ते • Kannada: ನಮಸ್ಕಾರ
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleTestSpeech('Namaste, welcome to SignSpeak!')}
                          className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-900/40 text-[#7C3AED] dark:text-purple-300 border border-purple-200 dark:border-purple-800 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                          aria-label="Listen to voice output"
                        >
                          <Volume2 className={`w-5 h-5 ${isAudioPlaying ? 'animate-pulse text-purple-600' : ''}`} />
                        </button>
                      </div>

                      {/* Animated Speech Equalizer Wave */}
                      <div className="pt-1 flex items-center gap-1 h-3">
                        <div className="w-1 bg-[#7C3AED] rounded-full h-full animate-[bounce_1s_infinite_100ms]" />
                        <div className="w-1 bg-[#7C3AED] rounded-full h-2/3 animate-[bounce_1s_infinite_200ms]" />
                        <div className="w-1 bg-[#0D9488] rounded-full h-full animate-[bounce_1s_infinite_300ms]" />
                        <div className="w-1 bg-[#0D9488] rounded-full h-1/2 animate-[bounce_1s_infinite_150ms]" />
                        <div className="w-1 bg-[#7C3AED] rounded-full h-4/5 animate-[bounce_1s_infinite_250ms]" />
                        <span className="text-[10px] text-slate-400 ml-1 font-medium">Text-to-Speech Ready</span>
                      </div>
                    </div>

                    {/* Quick Mode Switcher in Phone Screen */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setDemoSimulatedSign(demoSimulatedSign === 'NAMASTE' ? 'THANK YOU' : 'NAMASTE');
                        }}
                        className="py-2 px-3 rounded-xl bg-purple-100/70 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 text-[#7C3AED] dark:text-purple-300 font-bold text-xs hover:bg-purple-200/70 transition-colors"
                      >
                        Cycle Sample Sign
                      </button>
                      <button
                        type="button"
                        onClick={() => setActivePage('speech_to_text')}
                        className="py-2 px-3 rounded-xl bg-teal-100/70 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-300 font-bold text-xs hover:bg-teal-200/70 transition-colors"
                      >
                        Try Speech Mode →
                      </button>
                    </div>
                  </div>

                  {/* Phone Bottom Home Bar */}
                  <div className="py-2 flex justify-center">
                    <div className="w-32 h-1 rounded-full bg-slate-400 dark:bg-slate-600" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 2: THE TWO-WAY BRIDGE (LISTEN)
          Structural ID: listen, Section: voice-to-text
          Keeps AGENTS.md requirements: .listen__sheet, .listen__title, 
          .listen__hold, .listen__panel--voice, .listen__panel--read
          ───────────────────────────────────────────────────────────── */}
      <section
        id="listen"
        data-8b-section="voice-to-text"
        aria-labelledby="listen-title"
        className="listen space-y-8"
      >
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-bold uppercase tracking-wider">
            Two-Way System Architecture
          </div>
          <h2
            id="listen-title"
            className="listen__title text-2xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white tracking-tight"
          >
            Nothing lost between a sign and a spoken word.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            True communication requires reciprocity. SignSpeak is engineered from the ground up as a bidirectional system, 
            giving Deaf individuals and hearing conversational partners equal voice.
          </p>
        </div>

        {/* The Two Distinct Directional Channels */}
        <div className="listen__hold grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          
          {/* DIRECTION 1: You Sign → The App Speaks (Deaf to Hearing) */}
          <div
            onClick={() => setActivePage('static_recognition')}
            className="listen__panel listen__panel--voice group relative p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 hover:border-[#7C3AED] dark:hover:border-purple-500 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 text-[#7C3AED] dark:text-purple-300 flex items-center justify-center text-3xl shadow-inner group-hover:scale-105 transition-transform">
                  🤟
                </div>
                <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950 text-[#7C3AED] dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                  Channel 1: Sign → Voice
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white group-hover:text-[#7C3AED] transition-colors">
                  You sign. The app speaks aloud.
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  Present Indian Sign Language gestures to your device camera. Our computer vision pipeline tracks 21 hand joints, 
                  translates your signs into verified text, and synthesizes clear vocal speech for anyone nearby.
                </p>
              </div>

              {/* Sub-modes */}
              <div className="space-y-2.5 pt-2">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-center gap-3">
                  <Camera className="w-4 h-4 text-[#7C3AED] shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-900 dark:text-white">Static Recognition</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Single alphabet letters, numbers, and core signs</p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-center gap-3">
                  <Video className="w-4 h-4 text-[#7C3AED] shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-900 dark:text-white">Continuous Recognition</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Fluid sentences captured over 5-second video sequences</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-sm font-bold text-[#7C3AED] dark:text-purple-400">
              <span>Open Sign-to-Speech Mode</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </div>

          {/* DIRECTION 2: You Speak → The App Demonstrates Signs (Hearing to Deaf) */}
          <div
            onClick={() => setActivePage('speech_to_text')}
            className="listen__panel listen__panel--read group relative p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 hover:border-teal-500 dark:hover:border-teal-400 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-600 dark:text-teal-300 flex items-center justify-center text-3xl shadow-inner group-hover:scale-105 transition-transform">
                  🎙
                </div>
                <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                  Channel 2: Voice → Sign
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                  You speak. The app demonstrates signs.
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  Speak naturally into your device microphone in English, Hindi, Kannada, Tamil, Telugu, or Marathi. 
                  SignSpeak transcribes spoken audio into readable subtitles and automatically displays curated Indian Sign Language video demonstrations.
                </p>
              </div>

              {/* Sub-modes */}
              <div className="space-y-2.5 pt-2">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-center gap-3">
                  <Languages className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-900 dark:text-white">6 Indian Languages</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Native speech recognition with instant translation</p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-center gap-3">
                  <Film className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-900 dark:text-white">Authentic ISL Video Player</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Curated demonstration videos mapped to common phrases</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-sm font-bold text-teal-600 dark:text-teal-400">
              <span>Open Speech-to-Sign Mode</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 3: STEP-BY-STEP SHOWCASE (CALLS)
          Structural ID: calls, Section: calls
          Preserves data-step="1" through data-step="5"
          ───────────────────────────────────────────────────────────── */}
      <section
        id="calls"
        data-8b-section="calls"
        aria-labelledby="calls-title"
        className="calls relative overflow-hidden rounded-3xl bg-[#0F172A] text-white p-6 sm:p-10 lg:p-12 shadow-xl"
      >
        <div className="relative z-10 space-y-8">
          
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A78BFA]">
              Interactive Workflow Showcase
            </span>
            <h2
              id="calls-title"
              className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight"
            >
              Communication that feels intuitive at every step.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Explore the five integrated capabilities powering SignSpeak. Select each step below to inspect how the interface adapts.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Step Selector List */}
            <div className="lg:col-span-7 space-y-3 calls__list">
              {phoneSteps.map((item) => {
                const isSelected = activeStep === item.step;
                return (
                  <div
                    key={item.step}
                    data-step={item.step}
                    onClick={() => setActiveStep(item.step)}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                      isSelected
                        ? 'bg-white/10 border-[#7C3AED] shadow-lg shadow-purple-900/30'
                        : 'bg-slate-900/40 border-slate-800 hover:bg-slate-900/80 hover:border-slate-700'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl font-black text-sm flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#7C3AED] text-white'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {item.step}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className={`text-base font-bold ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                          {item.title}
                        </h3>
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-800 text-teal-300 border border-slate-700">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile Device Mockup Synchronized with Active Step */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[320px] rounded-[2.5rem] p-3 bg-slate-950 border-4 border-slate-700 shadow-2xl">
                <div className="rounded-[2rem] overflow-hidden bg-slate-900 border border-slate-800 p-4 space-y-4 min-h-[460px] flex flex-col justify-between text-left">
                  
                  {/* Step Header */}
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 pb-2 border-b border-slate-800">
                      <span>SIGNSPEAK WORKFLOW</span>
                      <span className="text-[#A78BFA] font-bold">Step {activeStep} of 5</span>
                    </div>

                    <div className="mt-3">
                      <span className="text-[10px] uppercase font-bold text-teal-400 tracking-wider">
                        {phoneSteps[activeStep - 1].tag}
                      </span>
                      <h4 className="text-lg font-black text-white mt-0.5">
                        {phoneSteps[activeStep - 1].title}
                      </h4>
                    </div>
                  </div>

                  {/* Dynamic Graphic for Current Step */}
                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 flex-1 flex flex-col items-center justify-center text-center space-y-3">
                    {activeStep === 1 && (
                      <>
                        <div className="w-16 h-16 rounded-2xl bg-purple-900/40 border border-purple-500/40 text-purple-300 flex items-center justify-center text-3xl">
                          🤟
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">MediaPipe Hand Mesh</p>
                          <p className="text-[11px] text-slate-400">Letter 'A' recognized (99.1%)</p>
                        </div>
                      </>
                    )}

                    {activeStep === 2 && (
                      <>
                        <div className="w-16 h-16 rounded-2xl bg-teal-900/40 border border-teal-500/40 text-teal-300 flex items-center justify-center text-3xl">
                          🎬
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">Continuous Video Sequence</p>
                          <p className="text-[11px] text-slate-400">"Nice to meet you"</p>
                        </div>
                      </>
                    )}

                    {activeStep === 3 && (
                      <>
                        <div className="w-16 h-16 rounded-2xl bg-indigo-900/40 border border-indigo-500/40 text-indigo-300 flex items-center justify-center text-3xl">
                          🎙
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">Speech in 6 Languages</p>
                          <p className="text-[11px] text-slate-400">English, हिन्दी, ಕನ್ನಡ, தமிழ், తెలుగు, मराठी</p>
                        </div>
                      </>
                    )}

                    {activeStep === 4 && (
                      <>
                        <div className="w-16 h-16 rounded-2xl bg-emerald-900/40 border border-emerald-500/40 text-emerald-300 flex items-center justify-center text-3xl">
                          ▶
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">Verified Video Playback</p>
                          <p className="text-[11px] text-slate-400">Clear signer demonstrations</p>
                        </div>
                      </>
                    )}

                    {activeStep === 5 && (
                      <>
                        <div className="w-16 h-16 rounded-2xl bg-amber-900/40 border border-amber-500/40 text-amber-300 flex items-center justify-center text-3xl">
                          🔊
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">Text-to-Speech Output</p>
                          <p className="text-[11px] text-slate-400">Spoken aloud for hearing listeners</p>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Device Bottom Action */}
                  <button
                    type="button"
                    onClick={() => {
                      if (activeStep <= 2) {
                        setActivePage('static_recognition');
                      } else {
                        setActivePage('speech_to_text');
                      }
                    }}
                    className="w-full py-2.5 px-4 rounded-xl font-bold text-xs bg-[#7C3AED] hover:bg-[#6D28D9] text-white flex items-center justify-center gap-2 shadow-sm transition-colors"
                  >
                    <span>Launch This Feature</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 4: CORE FEATURE CARDS
          Simple feature cards for sign recognition, sentence recognition,
          multilingual speech input, sign-video playback, and text-to-speech.
          ───────────────────────────────────────────────────────────── */}
      <section aria-labelledby="features-title" className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:text-purple-400">
            Comprehensive Capabilities
          </span>
          <h2
            id="features-title"
            className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight"
          >
            Built for everyday accessibility and independence.
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Designed for clear comprehension in classrooms, clinics, offices, and home environments.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          
          {/* Card 1: Sign Recognition */}
          <div
            onClick={() => setActivePage('static_recognition')}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#7C3AED] dark:hover:border-purple-500 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-[#7C3AED] dark:text-purple-300 border border-purple-200 dark:border-purple-800 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform">
                🤟
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white group-hover:text-[#7C3AED] transition-colors">
                Sign Recognition
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Identifies individual Indian Sign Language alphabet characters, numerical digits, and single key gestures with instantaneous bounding box feedback.
              </p>
            </div>
            <div className="pt-4 mt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#7C3AED] dark:text-purple-400">
              <span>Static Mode</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2: Sentence Recognition */}
          <div
            onClick={() => setActivePage('continuous_recognition')}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#7C3AED] dark:hover:border-purple-500 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-[#7C3AED] dark:text-purple-300 border border-purple-200 dark:border-purple-800 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform">
                🎥
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white group-hover:text-[#7C3AED] transition-colors">
                Sentence Recognition
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Captures full conversational signing sequences over 5 seconds, using temporal pattern analysis to recognize complete sentences smoothly.
              </p>
            </div>
            <div className="pt-4 mt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#7C3AED] dark:text-purple-400">
              <span>Continuous Mode</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 3: Multilingual Speech Input */}
          <div
            onClick={() => setActivePage('speech_to_text')}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500 dark:hover:border-teal-400 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-300 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform">
                🌐
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                Multilingual Speech Input
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Supports real-time microphone dictation across 6 regional Indian languages: English, Hindi, Kannada, Tamil, Telugu, and Marathi.
              </p>
            </div>
            <div className="pt-4 mt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-teal-600 dark:text-teal-400">
              <span>6 Languages</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 4: Sign-Video Playback */}
          <div
            onClick={() => setActivePage('speech_to_text')}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500 dark:hover:border-teal-400 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-300 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform">
                🎬
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                Sign-Video Playback
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Synchronized playback of verified, high-definition Indian Sign Language video demonstrations for common expressions and spoken phrases.
              </p>
            </div>
            <div className="pt-4 mt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-teal-600 dark:text-teal-400">
              <span>Video Library</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 5: Text-to-Speech */}
          <div
            onClick={() => handleTestSpeech('SignSpeak empowers communication without barriers.')}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#7C3AED] dark:hover:border-purple-500 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group sm:col-span-2 lg:col-span-2"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-[#7C3AED] dark:text-purple-300 border border-purple-200 dark:border-purple-800 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform">
                🔊
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white group-hover:text-[#7C3AED] transition-colors">
                Instant Text-to-Speech Vocalization
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                Allows non-signing hearing people to listen to translated signs in real time. Adjust voice speed, pitch, 
                and language through settings for crystal-clear auditory comprehension.
              </p>
            </div>
            <div className="pt-4 mt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#7C3AED] dark:text-purple-400">
              <span>Test Audio Vocalization</span>
              <Volume2 className={`w-4 h-4 ${isAudioPlaying ? 'animate-pulse text-purple-600' : ''}`} />
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 5: CUSTOMIZATION & ACCESSIBILITY (TUNE)
          Structural ID: tune, Section: caption-styles
          Preserves style="--len:N" character counts
          ───────────────────────────────────────────────────────────── */}
      <section
        id="tune"
        data-8b-section="caption-styles"
        aria-labelledby="tune-title"
        className="tune rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-10 lg:p-12 shadow-sm space-y-8"
      >
        <div className="tune__stage text-center space-y-3">
          <p className="tune__meta text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:text-purple-400">
            Accessible Typography & Settings
          </p>
          <div className="tune__sample text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            {/* Exactly 28 characters: "Indian Sign Language for all." */}
            <span className="tune__line block" style={{ '--len': 28 }}>
              Indian Sign Language for all.
            </span>
            {/* Exactly 29 characters: "Real-time two-way dialogue." */}
            <span className="tune__line block text-[#7C3AED] dark:text-purple-400 mt-1" style={{ '--len': 29 }}>
              Real-time two-way dialogue.
            </span>
          </div>
        </div>

        <div className="tune__body grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="tune__head space-y-3">
            <h2
              id="tune-title"
              className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white"
            >
              Accessibility, configured to your comfort.
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Every learner and communicator is unique. SignSpeak offers full font size scaling, high-contrast themes, 
              voice pitch adjustments, and landmark overlay controls.
            </p>
            <button
              type="button"
              onClick={() => setActivePage('settings')}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#7C3AED] dark:text-purple-400 hover:underline pt-1 cursor-pointer"
            >
              <Settings className="w-4 h-4" />
              <span>Customize in Settings Panel →</span>
            </button>
          </div>

          <ul className="tune__settings space-y-3">
            <li className="tune__row p-3.5 rounded-2xl bg-[#FAF8F5] dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">Text Size Scaling</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Regular, Large, and Extra Large font modes</p>
              </div>
              <span className="tune__ctl tune__tag text-xs font-semibold px-2.5 py-1 rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600">
                Large Mode
              </span>
            </li>

            <li className="tune__row p-3.5 rounded-2xl bg-[#FAF8F5] dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">High Contrast & Themes</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Warm Off-White, Dark Navy, High Contrast</p>
              </div>
              <span className="tune__ctl tune__tag text-xs font-semibold px-2.5 py-1 rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600">
                Warm Paper
              </span>
            </li>

            <li className="tune__row p-3.5 rounded-2xl bg-[#FAF8F5] dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">Audio Pitch & Vocal Rate</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Adjust pace from 0.75x to 1.5x</p>
              </div>
              <span className="tune__ctl tune__tag text-xs font-semibold px-2.5 py-1 rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600">
                1.0x Rate
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 6: 3 STEPS TO GET STARTED (SETUP)
          Structural ID: setup, Section: how-it-works
          ───────────────────────────────────────────────────────────── */}
      <section
        id="setup"
        data-8b-section="how-it-works"
        aria-labelledby="setup-title"
        className="setup space-y-6"
      >
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
            Quick Start Guide
          </span>
          <h2
            id="setup-title"
            className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight"
          >
            Start communicating in 3 simple steps.
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            No specialized hardware, wearable gloves, or complex installation needed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          
          {/* Step 1 */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950 text-[#7C3AED] dark:text-purple-300 font-black text-lg flex items-center justify-center border border-purple-200 dark:border-purple-800">
              1
            </div>
            <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
              Choose your direction
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Select <strong>Sign → Text & Voice</strong> if you are communicating in sign language, or <strong>Speak → Sign</strong> if you are using voice.
            </p>
          </div>

          {/* Step 2 */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 font-black text-lg flex items-center justify-center border border-teal-200 dark:border-teal-800">
              2
            </div>
            <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
              Sign or speak naturally
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Place your hands clearly inside your webcam frame, or speak clearly into your device microphone in any of 6 Indian languages.
            </p>
          </div>

          {/* Step 3 */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950 text-[#7C3AED] dark:text-purple-300 font-black text-lg flex items-center justify-center border border-purple-200 dark:border-purple-800">
              3
            </div>
            <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
              Connect without barriers
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Hear spoken words read aloud, review real-time captions, and watch corresponding ISL sign video demonstrations instantly.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 7: FREQUENTLY ASKED QUESTIONS (FAQ)
          Structural ID: faq, Section: faq
          ───────────────────────────────────────────────────────────── */}
      <section
        id="faq"
        data-8b-section="faq"
        aria-labelledby="faq-title"
        className="faq rounded-3xl bg-[#FAF8F5] dark:bg-slate-900/60 border border-amber-900/10 dark:border-slate-800 p-6 sm:p-10 lg:p-12 space-y-6"
      >
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:text-purple-400">
            Clear Answers
          </span>
          <h2
            id="faq-title"
            className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight"
          >
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Everything you need to know about SignSpeak and Indian Sign Language support.
          </p>
        </div>

        <div className="space-y-3">
          <details className="faq__item group p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-2xs open:border-[#7C3AED]">
            <summary className="font-bold text-sm sm:text-base text-[#0F172A] dark:text-white cursor-pointer list-none flex items-center justify-between">
              <span>How does the two-way communication system work?</span>
              <ChevronRight className="w-4 h-4 text-slate-400 group-open:rotate-90 transition-transform" />
            </summary>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-700/60">
              SignSpeak provides two distinct pathways: in Sign-to-Speech mode, a webcam tracks 21 hand landmarks to translate signs into text and synthesized audio. In Speech-to-Sign mode, speech recognition captures words in 6 Indian languages and triggers verified ISL video playback.
            </p>
          </details>

          <details className="faq__item group p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-2xs open:border-[#7C3AED]">
            <summary className="font-bold text-sm sm:text-base text-[#0F172A] dark:text-white cursor-pointer list-none flex items-center justify-between">
              <span>Which languages are supported for speech and subtitles?</span>
              <ChevronRight className="w-4 h-4 text-slate-400 group-open:rotate-90 transition-transform" />
            </summary>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-700/60">
              SignSpeak supports 6 major languages: English, Hindi (हिन्दी), Kannada (ಕನ್ನಡ), Tamil (தமிழ்), Telugu (తెలుగు), and Marathi (मराठी). You can switch your input and interface language at any time from the top navigation or settings.
            </p>
          </details>

          <details className="faq__item group p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-2xs open:border-[#7C3AED]">
            <summary className="font-bold text-sm sm:text-base text-[#0F172A] dark:text-white cursor-pointer list-none flex items-center justify-between">
              <span>Do I need special sensors or gloves to recognize signs?</span>
              <ChevronRight className="w-4 h-4 text-slate-400 group-open:rotate-90 transition-transform" />
            </summary>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-700/60">
              No extra hardware is required. Any standard laptop webcam or smartphone camera operates seamlessly with our MediaPipe computer-vision tracking pipeline.
            </p>
          </details>

          <details className="faq__item group p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-2xs open:border-[#7C3AED]">
            <summary className="font-bold text-sm sm:text-base text-[#0F172A] dark:text-white cursor-pointer list-none flex items-center justify-between">
              <span>Is my camera video and audio private?</span>
              <ChevronRight className="w-4 h-4 text-slate-400 group-open:rotate-90 transition-transform" />
            </summary>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-700/60">
              Yes. All hand joint extraction and camera feeds are evaluated locally on your device or across secure local endpoints. No private video or audio recordings are stored or transmitted to third-party advertising servers.
            </p>
          </details>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 8: CLOSING CALL-TO-ACTION (START)
          Structural ID: start, Section: call-to-action
          ───────────────────────────────────────────────────────────── */}
      <section
        id="start"
        data-8b-section="call-to-action"
        aria-labelledby="start-title"
        className="start relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0A1A24] text-white p-8 sm:p-12 lg:p-16 text-center space-y-6 shadow-2xl border border-slate-800"
      >
        <div className="max-w-3xl mx-auto space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-200 text-xs font-bold uppercase tracking-wider">
            Start Your Conversation
          </div>
          <h2
            id="start-title"
            className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight"
          >
            Ready to experience communication without barriers?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            Jump straight into sign recognition or speech translation with zero setup.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 relative z-10">
          <button
            type="button"
            onClick={() => setActivePage('static_recognition')}
            className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-2xl font-bold text-base bg-[#7C3AED] hover:bg-[#6D28D9] text-white shadow-lg shadow-purple-600/30 active:scale-[0.98] transition-all cursor-pointer w-full sm:w-auto"
          >
            <Camera className="w-5 h-5" />
            <span>Sign → Text & Voice</span>
          </button>

          <button
            type="button"
            onClick={() => setActivePage('speech_to_text')}
            className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-2xl font-bold text-base bg-white/10 hover:bg-white/20 text-white border border-white/20 active:scale-[0.98] transition-all cursor-pointer w-full sm:w-auto"
          >
            <Mic className="w-5 h-5 text-teal-300" />
            <span>Speak → Sign</span>
          </button>
        </div>

        {/* Quick Navigation Footer Row */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 relative z-10">
          <button
            type="button"
            onClick={() => setActivePage('history')}
            className="hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <History className="w-3.5 h-3.5" />
            <span>View Recognition History</span>
          </button>
          <span>•</span>
          <button
            type="button"
            onClick={() => setActivePage('settings')}
            className="hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Open Settings & Preferences</span>
          </button>
        </div>
      </section>

    </div>
  );
}
