import React, { useState } from 'react';
import {
  ChevronLeft,
  Camera,
  Info,
  CheckCircle2
} from 'lucide-react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { useLanguage } from '../../context/LanguageContext';

export default function LearnDetailModal({ isOpen, onClose, sign }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const { t } = useLanguage();

  if (!sign) return null;

  const steps = sign.steps || [
    { step: 1, title: 'Hand Preparation', desc: 'Raise dominant hand clearly in front of camera.' },
    { step: 2, title: 'Gesture Execution', desc: sign.movement || 'Perform the primary motion.' },
    { step: 3, title: 'Hold & Confirm', desc: 'Hold position steadily for 1.5 seconds for AI recognition.' }
  ];

  const totalSteps = steps.length;
  const currentStep = steps[currentStepIndex];

  const handleNext = () => {
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Learn: ${sign.name}`}
      subtitle={`Category: ${sign.category} • Difficulty: ${sign.difficulty}`}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-5">
        {/* Prominent Frontend Status Alert as requested */}
        <div className="p-3.5 rounded-xl bg-[var(--brand-soft)] border border-[var(--brand-border)] flex items-start gap-2.5">
          <Info className="w-5 h-5 text-[var(--brand-accent)] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-[var(--brand-text)]">
              {t('learnModalNotice', 'Interactive Learning Preview')}
            </p>
            <p className="text-xs text-[var(--brand-text)] opacity-90 mt-0.5">
              {t('learnModalNoticeText', 'Recognition module will be connected later. Practice step-by-step guidance below.')}
            </p>
          </div>
        </div>

        {/* Large Sign Placeholder & Camera Split View */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Reference ISL Sign Card */}
          <div className="p-5 rounded-xl bg-slate-900 text-white flex flex-col items-center justify-center text-center">
            <span className="text-6xl select-none mb-2 filter drop-shadow-md">
              {sign.symbol || '🤟'}
            </span>
            <span className="text-sm font-bold text-white">{sign.name}</span>
            <span className="text-xs text-[var(--brand-accent)] font-mono mt-1">
              Standard ISL Gesture
            </span>
            <div className="mt-3 text-[11px] text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded">
              Hand: {sign.handShape}
            </div>
          </div>

          {/* User Camera Practice Viewport Stub */}
          <div className="p-5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center text-center relative overflow-hidden">
            <div className="w-12 h-12 rounded-full bg-[var(--brand-soft)] text-[var(--brand-text)] flex items-center justify-center mb-2">
              <Camera className="w-6 h-6 stroke-[1.75]" />
            </div>
            <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
              {t('performSignNotice', 'Perform this sign in front of the camera.')}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              Hold steady within frame for landmark capture.
            </p>
            <span className="mt-3 text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
              Camera Stub: Standby
            </span>
          </div>
        </div>

        {/* Interactive Step-by-Step Training Instruction */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {t('gestureSteps', 'Execution Guide')}
            </span>

            {/* Step Dots */}
            <div className="flex items-center gap-1.5">
              {steps.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    idx === currentStepIndex
                      ? 'bg-[var(--brand-primary)] w-5'
                      : idx < currentStepIndex
                      ? 'bg-emerald-500'
                      : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[var(--brand-accent)]" />
            {currentStep.title}
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
            {currentStep.desc}
          </p>

          {sign.tips && (
            <div className="mt-3 pt-2 border-t border-slate-200 dark:border-slate-700 text-[11px] text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-700 dark:text-slate-200">{t('instructorTip', 'Instructor Tip:')} </span>
              {sign.tips}
            </div>
          )}
        </div>

        {/* Modal Navigation Controls */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
          <Button
            onClick={handlePrev}
            disabled={currentStepIndex === 0}
            variant="outline"
            size="sm"
            icon={ChevronLeft}
          >
            {t('prevStep', 'Previous')}
          </Button>

          <span className="text-xs font-semibold text-slate-500">
            {t('stepProgress', 'Step')} {currentStepIndex + 1} / {totalSteps}
          </span>

          <Button
            onClick={currentStepIndex === totalSteps - 1 ? onClose : handleNext}
            variant="primary"
            size="sm"
            className="font-semibold"
          >
            {currentStepIndex === totalSteps - 1 ? t('finishPractice', 'Finish Practice') : t('nextStep', 'Next Step')}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
