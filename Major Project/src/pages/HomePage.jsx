import React, { useState } from 'react';
import {
  ArrowRight,
  Camera,
  Video,
  Mic,
  Languages,
  ShieldCheck,
  Cpu,
  Volume2,
  Plus,
  Minus,
  Sparkles,
  Layers,
  ChevronRight,
  Globe,
  ChevronDown,
  CheckCircle2,
  Zap,
  Activity,
  Award
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function HomePage({ setActivePage }) {
  const { t, interfaceLanguage, setInterfaceLanguage, languages } = useLanguage();
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? -1 : index);
  };

  const howItWorksSteps = [
    {
      step: '1',
      title: '1. Frame & Position',
      tag: 'Vision Capture',
      desc: 'Position your hand in front of your camera. Real-time vision identifies 21 skeletal landmarks per hand in milliseconds.',
      icon: Camera,
      gradient: 'from-teal-500 to-emerald-600',
      shadow: 'shadow-teal-500/30',
      badgeColor: 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/70 dark:text-teal-300 dark:border-teal-800',
      hoverBorder: 'hover:border-teal-400',
      glowColor: 'group-hover:shadow-teal-500/15'
    },
    {
      step: '2',
      title: '2. Dual-Model AI',
      tag: 'Neural Inference',
      desc: 'Single frames classify with MobileNetV2, while 5-second video sequences are interpreted by MediaPipe + LSTM.',
      icon: Cpu,
      gradient: 'from-blue-600 to-indigo-600',
      shadow: 'shadow-indigo-500/30',
      badgeColor: 'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/70 dark:text-indigo-300 dark:border-indigo-800',
      hoverBorder: 'hover:border-indigo-400',
      glowColor: 'group-hover:shadow-indigo-500/15'
    },
    {
      step: '3',
      title: '3. Translate in Real Time',
      tag: 'Multilingual NLP',
      desc: 'Instantly convert recognized gestures into English, Hindi, Marathi, Telugu, Tamil, or Kannada.',
      icon: Languages,
      gradient: 'from-purple-600 to-violet-600',
      shadow: 'shadow-purple-500/30',
      badgeColor: 'bg-purple-50 text-purple-800 border-purple-200 dark:bg-purple-950/70 dark:text-purple-300 dark:border-purple-800',
      hoverBorder: 'hover:border-purple-400',
      glowColor: 'group-hover:shadow-purple-500/15'
    },
    {
      step: '4',
      title: '4. Speak & Replay',
      tag: 'Voice & Video Sync',
      desc: 'Vocalize recognized sentences through speech synthesis or trigger verified ISL demonstration videos.',
      icon: Volume2,
      gradient: 'from-amber-500 to-rose-500',
      shadow: 'shadow-rose-500/30',
      badgeColor: 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800',
      hoverBorder: 'hover:border-rose-400',
      glowColor: 'group-hover:shadow-rose-500/15'
    }
  ];

  const coreFeatures = [
    {
      id: 'static_recognition',
      title: 'Static Sign Recognition',
      badge: 'Single Gestures • MobileNetV2',
      desc: 'High-accuracy single-frame classification covering 45 Indian Sign Language classes, including alphabets (A–Z), numbers (1–9), and everyday signs.',
      highlights: ['45 ISL Gesture Classes', '<50ms Fast Inference', 'Alphabets A–Z & Numbers 1–9'],
      icon: Camera,
      actionText: 'Launch Camera',
      gradient: 'from-teal-500 to-emerald-600',
      btnGradient: 'from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700',
      badgeColor: 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/70 dark:text-teal-300 dark:border-teal-800',
      dotColor: 'bg-teal-500',
      borderGradient: 'from-teal-400 via-emerald-500 to-teal-600',
      hoverBorder: 'hover:border-teal-400',
      hoverShadow: 'hover:shadow-teal-900/15'
    },
    {
      id: 'continuous_recognition',
      title: 'Continuous Sentence Recognition',
      badge: '5-Sec Sequences • MediaPipe + LSTM',
      desc: 'Record dynamic, multi-gesture phrases. 126 skeletal landmarks capture temporal motion across 30-frame sequence windows.',
      highlights: ['126 Skeletal Landmarks', '30-Frame Sequence Buffer', 'Temporal Motion Synthesis'],
      icon: Video,
      actionText: 'Record Sequence',
      gradient: 'from-blue-600 to-indigo-600',
      btnGradient: 'from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700',
      badgeColor: 'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/70 dark:text-indigo-300 dark:border-indigo-800',
      dotColor: 'bg-indigo-500',
      borderGradient: 'from-blue-400 via-indigo-500 to-cyan-500',
      hoverBorder: 'hover:border-indigo-400',
      hoverShadow: 'hover:shadow-indigo-900/15'
    },
    {
      id: 'speech_to_text',
      title: 'Speech-to-Text & ISL Videos',
      badge: 'Voice Input • Web Speech API',
      desc: 'Speak naturally in any of 6 Indian languages. The platform transcribes spoken words and triggers matching verified ISL video clips.',
      highlights: ['6 Indian Regional Languages', 'Synchronized ISL Videos', 'Bidirectional Dialogue Flow'],
      icon: Mic,
      actionText: 'Open Microphone',
      gradient: 'from-purple-600 to-violet-600',
      btnGradient: 'from-purple-600 to-violet-700 hover:from-purple-700 hover:to-violet-800',
      badgeColor: 'bg-purple-50 text-purple-800 border-purple-200 dark:bg-purple-950/70 dark:text-purple-300 dark:border-purple-800',
      dotColor: 'bg-purple-500',
      borderGradient: 'from-purple-400 via-violet-500 to-pink-500',
      hoverBorder: 'hover:border-purple-400',
      hoverShadow: 'hover:shadow-purple-900/15'
    }
  ];

  const faqs = [
    {
      category: 'Neural Architecture',
      categoryColor: 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/70 dark:text-teal-300 dark:border-teal-800',
      borderColor: 'border-l-teal-600 dark:border-l-teal-400',
      accentColor: 'text-teal-700 dark:text-teal-400',
      icon: Cpu,
      question: 'What deep learning models power SignSpeak?',
      answer:
        'SignSpeak employs a dual-model architecture: a fine-tuned MobileNetV2 convolutional neural network for single-frame static hand gestures (alphabets A–Z, numbers 1–9, and common phrases) and a MediaPipe Hands + LSTM network for continuous 30-frame temporal sentence sequences.'
    },
    {
      category: 'Languages',
      categoryColor: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/70 dark:text-purple-300 dark:border-purple-800',
      borderColor: 'border-l-purple-600 dark:border-l-purple-400',
      accentColor: 'text-purple-700 dark:text-purple-400',
      icon: Globe,
      question: 'Which languages are supported for translation?',
      answer:
        'The platform supports bidirectional communication in English, Hindi (हिन्दी), Marathi (मराठी), Telugu (తెలుగు), Tamil (தமிழ்), and Kannada (ಕನ್ನಡ).'
    },
    {
      category: 'Hardware Compatibility',
      categoryColor: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800',
      borderColor: 'border-l-emerald-600 dark:border-l-emerald-400',
      accentColor: 'text-emerald-700 dark:text-emerald-400',
      icon: Camera,
      question: 'Do I need special hardware to use SignSpeak?',
      answer:
        'No specialized hardware or depth sensors are required. SignSpeak is optimized to run with standard webcams and built-in laptop cameras in modern web browsers.'
    },
    {
      category: 'Temporal Pipeline',
      categoryColor: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/70 dark:text-blue-300 dark:border-blue-800',
      borderColor: 'border-l-blue-600 dark:border-l-blue-400',
      accentColor: 'text-blue-700 dark:text-blue-400',
      icon: Video,
      question: 'How are continuous sentences recognized?',
      answer:
        'When you click record, SignSpeak captures a 5-second sequence, extracts 126 skeletal landmarks per frame with MediaPipe Hands, and processes the temporal movement using an LSTM recurrent neural network.'
    },
    {
      category: 'Privacy & Security',
      categoryColor: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800',
      borderColor: 'border-l-rose-600 dark:border-l-rose-400',
      accentColor: 'text-rose-700 dark:text-rose-400',
      icon: ShieldCheck,
      question: 'Is recognition processed securely?',
      answer:
        'Yes. Camera feeds and microphone audio streams are processed in real time between your browser and the FastAPI backend service without storing personal media.'
    }
  ];

  return (
    <div className="w-full font-sans text-slate-900 dark:text-slate-100">
      {/* ─────────────────────────────────────────────────────────────
          HERO SECTION - Whole Screen Edge-to-Edge
          ───────────────────────────────────────────────────────────── */}
      <section
        id="hero"
        aria-labelledby="hero-title"
        className="relative overflow-hidden w-full min-h-[calc(100vh-65px)] flex items-center justify-center text-white bg-slate-900"
      >
        {/* Background photo of two people communicating using sign language - 100% visible, sharp, no blur */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-[center_35%] bg-no-repeat"
          style={{ backgroundImage: "url('/images/signspeak-hero.jpg')" }}
          aria-hidden="true"
        />

        {/* Crisp neutral darkening gradient (no green tint, no blur) for text readability */}
        <div
          className="absolute inset-0 z-0 bg-gradient-to-b from-black/55 via-black/25 to-black/65 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center justify-center text-center space-y-6 sm:space-y-8 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 w-full">
          {/* Floating Pill Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/75 border border-teal-400/50 text-xs font-bold text-teal-300 tracking-wide shadow-md">
            <ShieldCheck className="w-4 h-4 text-teal-400" />
            <span>Indian Sign Language AI Platform</span>
          </div>

          {/* Primary Bold Main Headline: SignSpeak */}
          <h1
            id="hero-title"
            className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-none text-white drop-shadow-[0_4px_28px_rgba(0,0,0,0.95)] font-heading"
          >
            SignSpeak
          </h1>

          {/* Sub-headline Tagline */}
          <p className="text-lg sm:text-2xl lg:text-3xl font-extrabold uppercase tracking-wide text-slate-100 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] font-heading max-w-3xl">
            Breaking Barriers. Connecting Worlds.
          </p>

          {/* Secondary Explore Features Button */}
          <div>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-black/50 hover:bg-black/70 border border-white/25 text-xs sm:text-sm font-semibold text-slate-100 hover:text-white transition-all cursor-pointer shadow-md group"
            >
              <span>Explore Features</span>
              <ChevronDown className="w-4 h-4 text-teal-400 group-hover:translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Exactly Three Action Buttons - Minimized Size & All Matching Same Teal Color */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full max-w-4xl pt-2">
            {/* Button 1: Static Sign Recognition */}
            <button
              type="button"
              onClick={() => setActivePage('static_recognition')}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#0F766E] hover:bg-[#115E59] active:scale-[0.98] text-white font-bold text-xs sm:text-sm shadow-xl shadow-black/50 border border-teal-300/40 transition-all cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              <Camera className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
              <span>Static Sign Recognition</span>
              <ArrowRight className="w-4 h-4 text-teal-200 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Button 2: Continuous Sign Recognition - Matching Same Teal Color */}
            <button
              type="button"
              onClick={() => setActivePage('continuous_recognition')}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#0F766E] hover:bg-[#115E59] active:scale-[0.98] text-white font-bold text-xs sm:text-sm shadow-xl shadow-black/50 border border-teal-300/40 transition-all cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              <Video className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
              <span>Continuous Sign Recognition</span>
              <ArrowRight className="w-4 h-4 text-teal-200 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Button 3: Speech to Sign - Matching Same Teal Color */}
            <button
              type="button"
              onClick={() => setActivePage('speech_to_text')}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#0F766E] hover:bg-[#115E59] active:scale-[0.98] text-white font-bold text-xs sm:text-sm shadow-xl shadow-black/50 border border-teal-300/40 transition-all cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              <Mic className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
              <span>Speech to Sign</span>
              <ArrowRight className="w-4 h-4 text-teal-200 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          LOWER CONTENT CONTAINER (How It Works, Features, FAQ, Footer)
          Vibrant modern canvas with rich ambient lighting & layered depth
          ───────────────────────────────────────────────────────────── */}
      <div className="relative w-full overflow-hidden bg-gradient-to-b from-slate-50 via-slate-100/60 to-slate-50 dark:from-[#0B1716] dark:via-[#102321] dark:to-[#0B1716] py-20 sm:py-28 border-t border-slate-200 dark:border-slate-800">
        {/* Soft Ambient Colorful Background Glows */}
        <div
          className="absolute top-10 left-1/4 w-96 h-96 bg-teal-400/10 dark:bg-teal-500/10 rounded-full blur-3xl pointer-events-none -translate-x-1/2"
          aria-hidden="true"
        />
        <div
          className="absolute top-1/3 right-10 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-1/4 left-10 w-96 h-96 bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 sm:space-y-32">

          {/* ─────────────────────────────────────────────────────────────
              HOW IT WORKS SECTION
              ───────────────────────────────────────────────────────────── */}
          <section id="how-it-works" aria-labelledby="how-it-works-title" className="space-y-12 sm:space-y-14">
            <div className="text-center space-y-3.5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/70 border border-teal-300 dark:border-teal-800 text-xs font-bold text-teal-800 dark:text-teal-300 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                <span>End-to-End Pipeline</span>
              </div>
              <h2
                id="how-it-works-title"
                className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase font-heading tracking-tight text-slate-900 dark:text-white"
              >
                HOW IT WORKS
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Four intuitive steps bridging visual gestures, multilingual text, and spoken voice.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {howItWorksSteps.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className={`bg-white dark:bg-slate-900 rounded-3xl p-7 sm:p-9 border border-slate-200/90 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-black/40 flex flex-col justify-between group relative overflow-hidden transition-all duration-300 hover:-translate-y-1.5 ${item.hoverBorder} ${item.glowColor}`}
                  >
                    {/* Top Accent Gradient Line */}
                    <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${item.gradient}`} />

                    {/* Watermark Step Number */}
                    <span className="absolute top-4 right-6 text-6xl sm:text-7xl font-black text-slate-100 dark:text-slate-800/80 select-none group-hover:scale-110 transition-transform duration-300 font-heading pointer-events-none">
                      0{item.step}
                    </span>

                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-6">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} text-white flex items-center justify-center shadow-lg ${item.shadow} group-hover:scale-110 group-hover:rotate-2 transition-transform duration-300`}>
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <span className={`text-[11px] font-bold px-3 py-1 rounded-full border shadow-xs ${item.badgeColor}`}>
                          {item.tag}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-900 dark:text-white mb-2.5 tracking-tight group-hover:text-slate-800 dark:group-hover:text-slate-100 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-400 dark:text-slate-500 relative z-10">
                      <span className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${item.gradient}`} />
                        Pipeline Phase {item.step} of 4
                      </span>
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                        Real-Time
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ─────────────────────────────────────────────────────────────
              CORE CAPABILITIES SECTION (Interactive Feature Cards)
              ───────────────────────────────────────────────────────────── */}
          <section id="features" aria-labelledby="features-title" className="space-y-12 sm:space-y-14">
            <div className="text-center space-y-3.5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/70 border border-teal-300 dark:border-teal-800 text-xs font-bold text-teal-800 dark:text-teal-300 shadow-xs">
                <Layers className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                <span>Intelligent Modules</span>
              </div>
              <h2
                id="features-title"
                className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase font-heading tracking-tight text-slate-900 dark:text-white"
              >
                CORE CAPABILITIES
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Purpose-built assistive modules designed for seamless two-way dialogue.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
              {coreFeatures.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.id}
                    className={`bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/90 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-black/40 flex flex-col justify-between space-y-8 group relative overflow-hidden transition-all duration-300 hover:-translate-y-2 ${feat.hoverBorder} ${feat.hoverShadow}`}
                  >
                    {/* Top Accent Gradient Line */}
                    <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${feat.borderGradient}`} />

                    <div className="space-y-6">
                      <div className="flex items-center justify-between gap-3">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feat.gradient} text-white flex items-center justify-center shadow-lg shadow-black/10 group-hover:scale-110 group-hover:rotate-2 transition-transform duration-300`}>
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <span className={`text-[11px] font-bold px-3 py-1.5 rounded-full border shadow-xs flex items-center gap-1.5 ${feat.badgeColor}`}>
                          <span className={`w-2 h-2 rounded-full ${feat.dotColor} animate-pulse`} />
                          {feat.badge}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold font-heading text-slate-900 dark:text-white tracking-tight group-hover:text-slate-800 dark:group-hover:text-slate-100 transition-colors">
                          {feat.title}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-2.5">
                          {feat.desc}
                        </p>
                      </div>

                      {/* Feature Highlights Pills */}
                      <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                        {feat.highlights.map((h, i) => (
                          <div key={i} className="flex items-center gap-2.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => setActivePage(feat.id)}
                      className={`w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r ${feat.btnGradient} active:scale-[0.98] text-white font-bold text-sm shadow-lg flex items-center justify-between cursor-pointer transition-all duration-200 group/btn`}
                    >
                      <span>{feat.actionText}</span>
                      <ArrowRight className="w-4 h-4 text-white/90 group-hover/btn:translate-x-1.5 transition-transform" />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ─────────────────────────────────────────────────────────────
              FREQUENTLY ASKED SECTION (Interactive Accordion)
              ───────────────────────────────────────────────────────────── */}
          <section id="faq" aria-labelledby="faq-title" className="space-y-12 sm:space-y-14">
            <div className="text-center space-y-3.5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/70 border border-teal-300 dark:border-teal-800 text-xs font-bold text-teal-800 dark:text-teal-300 shadow-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                <span>Frequently Asked Questions</span>
              </div>
              <h2
                id="faq-title"
                className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase font-heading tracking-tight text-slate-900 dark:text-white"
              >
                FREQUENTLY ASKED
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Common questions regarding SignSpeak, Indian Sign Language, and model inference.
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                const FaqIcon = faq.icon;
                return (
                  <div
                    key={faq.question}
                    className={`rounded-2xl transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? `bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-xl p-6 sm:p-7 border-l-4 ${faq.borderColor}`
                        : 'bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800/90 shadow-md shadow-slate-200/40 dark:shadow-black/30 hover:border-slate-300 hover:shadow-lg p-5 sm:p-6'
                    }`}
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${faq.categoryColor}`}>
                          <FaqIcon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <span className={`text-[10px] font-bold uppercase tracking-wider block mb-0.5 ${faq.accentColor}`}>
                            {faq.category}
                          </span>
                          <span className={`text-base sm:text-lg font-bold font-heading transition-colors ${isOpen ? faq.accentColor : 'text-slate-900 dark:text-white group-hover:text-slate-700 dark:group-hover:text-slate-200'}`}>
                            {faq.question}
                          </span>
                        </div>
                      </div>
                      <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        isOpen
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-md'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-slate-200 dark:group-hover:bg-slate-700'
                      }`}>
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 animate-fadeIn pl-11">
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Quick Interactive Benchmark & CTA Banner */}
            <div className="max-w-3xl mx-auto rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-teal-900 via-slate-900 to-indigo-950 text-white shadow-2xl border border-teal-500/30 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-1.5 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-400 tracking-wide uppercase">
                  <Sparkles className="w-3.5 h-3.5 text-teal-300" />
                  <span>Real-Time Assistive AI</span>
                </div>
                <h4 className="text-xl font-bold font-heading text-white">
                  Ready to test Indian Sign Language recognition?
                </h4>
                <p className="text-xs sm:text-sm text-slate-300">
                  Experience seamless gesture classification and multi-lingual translation today.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setActivePage('static_recognition')}
                  className="px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-lg shadow-teal-500/30 cursor-pointer"
                >
                  Start Static
                </button>
                <button
                  type="button"
                  onClick={() => setActivePage('continuous_recognition')}
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 transition-all cursor-pointer"
                >
                  Start Sequence
                </button>
              </div>
            </div>
          </section>

          {/* ─────────────────────────────────────────────────────────────
              MINIMAL FOOTER
              ───────────────────────────────────────────────────────────── */}
          <footer className="pt-12 border-t border-slate-200/90 dark:border-slate-800/90 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
            <div>
              <span>© 2026 SignSpeak — Indian Sign Language AI Platform.</span>
            </div>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setActivePage('static_recognition')}
                className="hover:text-teal-600 dark:hover:text-teal-300 transition-colors cursor-pointer"
              >
                Static Signs
              </button>
              <button
                type="button"
                onClick={() => setActivePage('continuous_recognition')}
                className="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors cursor-pointer"
              >
                Sentences
              </button>
              <button
                type="button"
                onClick={() => setActivePage('speech_to_text')}
                className="hover:text-purple-600 dark:hover:text-purple-300 transition-colors cursor-pointer"
              >
                Speech-to-Text
              </button>
              <button
                type="button"
                onClick={() => setActivePage('settings')}
                className="hover:text-teal-600 dark:hover:text-teal-300 transition-colors cursor-pointer"
              >
                Settings
              </button>
            </div>
          </footer>
        </div>
      </div>
  </div>
);
}
