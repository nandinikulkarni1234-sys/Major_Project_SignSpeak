import React from 'react';
import {
  CheckCircle2
} from 'lucide-react';
import Modal from './Modal';
import Button from './Button';
import { useLanguage } from '../../context/LanguageContext';

export default function AboutModal({ isOpen, onClose }) {
  const { t } = useLanguage();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t('aboutModalTitle', 'About SignSpeak')}
      subtitle={t('aboutModalSubtitle', 'Real-Time Indian Sign Language Recognition & Two-Way Communication')}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-5">
        {/* Brand Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-[#0d2a26] via-slate-900 to-[#0b1f1c] text-white flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-[var(--brand-primary)]/30 border border-[var(--brand-border)]/40 flex items-center justify-center text-3xl shrink-0">
            🤟
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-white">SignSpeak</h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--brand-soft)] text-[var(--brand-text)] border border-[var(--brand-border)]">
                v1.0.0
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              {t('aboutMission', 'Empowering seamless communication between deaf/hard-of-hearing individuals and hearing communities.')}
            </p>
          </div>
        </div>

        {/* Core Capabilities */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
            <span className="text-slate-400 font-semibold block uppercase text-[10px]">Two-Way Accessibility</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 mt-1 block">ISL Gestures ⇄ Spoken Voice</span>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              Seamlessly bridges non-signers and deaf/hard-of-hearing signers.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
            <span className="text-slate-400 font-semibold block uppercase text-[10px]">Multilingual Support</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 mt-1 block">6 Indian Languages</span>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              English, Kannada (ಕನ್ನಡ), Hindi (हिन्दी), Tamil (தமிழ்), Telugu (తెలుగు), Marathi (मराठी).
            </p>
          </div>
        </div>

        {/* System Features */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
            Key Features
          </h4>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong>Real-Time Sign Recognition:</strong> High-precision gesture landmark estimation and classification.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong>Sentence Builder & Voice Output:</strong> Dynamic multilingual sentence assembly and text-to-speech vocalization.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong>Speech to Sign Animation:</strong> Multilingual microphone speech transcription with visual gesture representations.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong>Inclusive Accessibility:</strong> Dark/light themes, color palette customization, large fonts, and live visual captions.</span>
            </li>
          </ul>
        </div>

        <div className="flex justify-end pt-2">
          <Button onClick={onClose} variant="primary" size="sm">
            {t('closeBtn', 'Close')}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
