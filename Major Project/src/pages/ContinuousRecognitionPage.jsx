import React, { useState, useCallback } from 'react';
import CameraPlaceholder from '../components/isl-to-text/CameraPlaceholder';
import RecognitionResult from '../components/isl-to-text/RecognitionResult';
import TranslationPanel from '../components/isl-to-text/TranslationPanel';
import { signSpeakService } from '../services/signSpeakService';
import { useSettings } from '../context/SettingsContext';
import { useLanguage } from '../context/LanguageContext';
import { Cpu, AlertCircle, Activity, Clock, CheckCircle2, Sparkles } from 'lucide-react';

export default function ContinuousRecognitionPage() {
  const [cameraActive, setCameraActive] = useState(false);
  const [currentState, setCurrentState] = useState('ready');
  const [isProcessing, setIsProcessing] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const [sequenceMeta, setSequenceMeta] = useState(null);

  const { autoSpeak, speakText } = useSettings();
  const { t, outputLanguage, interfaceLanguage, translateOutput, translateRecognizedText } = useLanguage();

  const activeLangCode = outputLanguage || interfaceLanguage || 'en';
  const translate = translateRecognizedText || translateOutput;

  // Handle 5-second video sequence and send to POST /predict/sentence (MediaPipe + LSTM)
  const handleSequenceRecorded = useCallback(async (videoBlob) => {
    if (!videoBlob) return;
    setIsProcessing(true);
    setCurrentState('processing');
    setErrorMessage(null);

    const res = await signSpeakService.predictSentence(videoBlob);

    if (res.success && res.data) {
      const data = res.data;
      const phrase = data.formatted || (data.prediction ? data.prediction.replace(/_/g, ' ') : 'No Gesture');
      const rawConf = data.confidence_score !== undefined
        ? data.confidence_score
        : (data.confidence > 1 ? data.confidence / 100 : data.confidence);

      const predObj = {
        sign: phrase,
        text: phrase,
        confidence: Number(rawConf || 0),
        model: 'MediaPipe + LSTM',
        hand_detected: Boolean(data.hand_detected),
        above_threshold: Boolean(data.above_threshold),
        total_frames: data.total_frames,
        trimmed_frames: data.trimmed_frames,
        raw: data
      };

      setPrediction(predObj);
      setSequenceMeta({
        totalFrames: data.total_frames || 150,
        trimmedFrames: data.trimmed_frames || 90,
        motionFeatures: '126 MediaPipe Landmarks'
      });

      // Update vision status state
      if (!data.hand_detected) {
        setCurrentState('no_hand_detected');
      } else if (!data.above_threshold) {
        setCurrentState('low_confidence');
      } else {
        setCurrentState('camera_active');
      }

      // Browser Text-to-Speech if auto-speak is enabled
      if (autoSpeak && phrase && phrase !== 'No Gesture') {
        const textToSpeak = translate(phrase, activeLangCode);
        speakText(textToSpeak, activeLangCode);
      }

      // Record to history log
      signSpeakService.addHistoryEntry({
        sign: phrase,
        recognizedText: (activeLangCode !== 'en') ? translate(phrase, activeLangCode) : phrase,
        confidence: Number(rawConf || 0),
        mode: 'Continuous Sequence',
        model: 'MediaPipe + LSTM'
      });
    } else {
      // Backend offline or error fallback
      setErrorMessage(res.error || 'Could not connect to FastAPI continuous sentence prediction service.');
      setCurrentState('camera_active');

      // Fallback mock prediction for UI testing when backend server is starting
      const mockRes = await signSpeakService.getMockRecognition('dynamic', null);
      if (mockRes.success) {
        setPrediction({
          ...mockRes.data,
          model: 'MediaPipe + LSTM (Offline Mock)'
        });
        setSequenceMeta({
          totalFrames: 150,
          trimmedFrames: 90,
          motionFeatures: '126 MediaPipe Landmarks'
        });
      }
    }

    setIsProcessing(false);
  }, [autoSpeak, speakText, activeLangCode, translate]);

  const handleNextSample = async () => {
    // Quick sample cycling for testing
    const mockRes = await signSpeakService.getMockRecognition('dynamic', null);
    if (mockRes.success) {
      setPrediction({
        ...mockRes.data,
        model: 'MediaPipe + LSTM'
      });
      if (autoSpeak && mockRes.data.text) {
        const textToSpeak = translate(mockRes.data.text, activeLangCode);
        speakText(textToSpeak, activeLangCode);
      }
    }
  };

  const handleClearPrediction = () => {
    setPrediction(null);
    setSequenceMeta(null);
  };

  return (
    <div className="space-y-5 sm:space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-900 dark:text-white">
              {t('continuousPageTitle', 'Continuous Sequence Recognition')}
            </h2>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 flex items-center gap-1.5 shrink-0 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              <Cpu className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
              MediaPipe + LSTM
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t('continuousPageDesc', 'Record a 5-second video sequence to recognize continuous Indian Sign Language phrases and sentences.')}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800">
            126 Landmarks
          </span>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            30-Frame Buffer
          </span>
        </div>
      </div>

      {/* Backend Notification Banner if Offline */}
      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-start gap-2.5 text-xs text-amber-800 dark:text-amber-200">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div className="min-w-0">
            <span className="font-bold">FastAPI Backend:</span> {errorMessage}
            <span className="block text-[11px] text-amber-700/80 dark:text-amber-300/80 mt-0.5">
              Make sure the FastAPI server is running on <code className="font-mono bg-black/10 px-1 rounded">http://localhost:8000</code>.
            </span>
          </div>
        </div>
      )}

      {/* Main Grid: Left Camera with 5-Second Recording | Right Prediction Card & Sequence Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        {/* Left Side: Camera Viewport with 5s Sequence Recording */}
        <div className="lg:col-span-7 flex flex-col">
          <CameraPlaceholder
            cameraActive={cameraActive}
            setCameraActive={setCameraActive}
            currentState={currentState}
            setCurrentState={setCurrentState}
            mode="continuous"
            onRecordComplete={handleSequenceRecorded}
            isProcessing={isProcessing}
          />
        </div>

        {/* Right Side: Recognition Result Card & Sequence Analysis */}
        <div className="lg:col-span-5 space-y-5 sm:space-y-6 flex flex-col">
          {/* Recognition Result Card */}
          <RecognitionResult
            prediction={prediction}
            onAddToSentence={() => {}}
            onClearPrediction={handleClearPrediction}
            onNextSample={handleNextSample}
            mode="dynamic"
          />

          {/* Translation Panel */}
          <TranslationPanel
            recognizedText={prediction?.text || ''}
          />

          {/* Sequence Details Card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 border-t-4 border-t-[var(--primary)] p-4 sm:p-5 shadow-xs">
            <div className="flex items-center gap-2 mb-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="p-2 rounded-lg bg-[var(--brand-soft)] text-[var(--brand-text)] shrink-0">
                <Activity className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-slate-900 dark:text-white text-base truncate">
                  {t('sequencePipelineTitle', 'Temporal Sequence Pipeline')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {t('sequencePipelineDesc', 'MediaPipe landmark tracking & LSTM feature extraction')}
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex flex-wrap sm:flex-nowrap items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 text-xs gap-1.5">
                <span className="font-medium text-slate-600 dark:text-slate-300 flex items-center gap-1.5 shrink-0">
                  <Clock className="w-3.5 h-3.5 text-blue-500" />
                  Recording Duration:
                </span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">5.0 Seconds</span>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 text-xs gap-1.5">
                <span className="font-medium text-slate-600 dark:text-slate-300 flex items-center gap-1.5 shrink-0">
                  <Activity className="w-3.5 h-3.5 text-emerald-500" />
                  Features per Frame:
                </span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">126 Coordinates (21x3 × 2 Hands)</span>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 text-xs gap-1.5">
                <span className="font-medium text-slate-600 dark:text-slate-300 flex items-center gap-1.5 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--brand-accent)]" />
                  Temporal Resampling:
                </span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">Fixed 30 Time Steps</span>
              </div>

              {sequenceMeta && (
                <div className="mt-3 p-3 rounded-xl bg-[var(--brand-soft)] border border-[var(--brand-border)] text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-[var(--brand-text)] mb-1">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    Last Inference Metrics:
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-700 dark:text-slate-300 pt-1">
                    <div>Raw Video Frames: <span className="font-bold">{sequenceMeta.totalFrames}</span></div>
                    <div>Active Motion Frames: <span className="font-bold">{sequenceMeta.trimmedFrames}</span></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
