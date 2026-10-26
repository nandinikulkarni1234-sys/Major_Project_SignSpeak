import React from 'react';
import {
  CheckCircle2,
  Camera,
  Mic,
  Loader2,
  Sparkles,
  AlertTriangle,
  HandMetal,
  MicOff,
  AlertOctagon,
  Inbox
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function StatusBadge({ state = 'ready', label, className = '' }) {
  const { t } = useLanguage();

  const configs = {
    ready: {
      defaultLabel: t('statusReady', 'Ready'),
      icon: CheckCircle2,
      dotColor: 'bg-emerald-500',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800'
    },
    camera_active: {
      defaultLabel: t('statusCameraActive', 'Camera Active'),
      icon: Camera,
      dotColor: 'bg-blue-500 animate-pulse',
      badgeClass: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-800'
    },
    listening: {
      defaultLabel: t('statusListening', 'Listening...'),
      icon: Mic,
      dotColor: 'bg-rose-500 animate-ping',
      badgeClass: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/30 dark:text-rose-400 dark:border-rose-800'
    },
    processing: {
      defaultLabel: t('statusProcessing', 'Processing Inference'),
      icon: Loader2,
      dotColor: 'bg-indigo-500',
      spin: true,
      badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/30 dark:text-indigo-400 dark:border-indigo-800'
    },
    prediction_available: {
      defaultLabel: t('statusPredictionAvailable', 'Prediction Available'),
      icon: Sparkles,
      dotColor: 'bg-teal-500',
      badgeClass: 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/30 dark:text-teal-400 dark:border-teal-800'
    },
    low_confidence: {
      defaultLabel: t('statusLowConfidence', 'Low Confidence (<75%)'),
      icon: AlertTriangle,
      dotColor: 'bg-amber-500',
      badgeClass: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-800'
    },
    no_hand_detected: {
      defaultLabel: t('statusNoHandDetected', 'No Hand Detected'),
      icon: HandMetal,
      dotColor: 'bg-rose-500',
      badgeClass: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/30 dark:text-rose-400 dark:border-rose-800'
    },
    no_speech_detected: {
      defaultLabel: t('statusNoSpeechDetected', 'No Speech Detected'),
      icon: MicOff,
      dotColor: 'bg-slate-500',
      badgeClass: 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
    },
    error: {
      defaultLabel: t('statusError', 'System Error'),
      icon: AlertOctagon,
      dotColor: 'bg-red-600',
      badgeClass: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-400 dark:border-red-800'
    },
    empty: {
      defaultLabel: t('statusEmpty', 'No Recent Activity'),
      icon: Inbox,
      dotColor: 'bg-slate-400',
      badgeClass: 'bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-800/40 dark:text-slate-400 dark:border-slate-700'
    }
  };

  const key = state.toLowerCase().replace(/[\s-]/g, '_');
  const current = configs[key] || configs.ready;
  const Icon = current.icon;
  const displayText = label || current.defaultLabel;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${current.badgeClass} ${className}`}
      role="status"
    >
      <span className={`w-2 h-2 rounded-full ${current.dotColor}`} aria-hidden="true" />
      <Icon className={`w-3.5 h-3.5 ${current.spin ? 'animate-spin' : ''}`} aria-hidden="true" />
      <span>{displayText}</span>
    </span>
  );
}
