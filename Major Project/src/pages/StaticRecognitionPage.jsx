import React, { useState, useEffect, useCallback } from 'react';
import CameraPlaceholder from '../components/isl-to-text/CameraPlaceholder';
import RecognitionResult from '../components/isl-to-text/RecognitionResult';
import SentenceBuilder from '../components/isl-to-text/SentenceBuilder';
import TranslationPanel from '../components/isl-to-text/TranslationPanel';
import { signSpeakService } from '../services/signSpeakService';
import { useSettings } from '../context/SettingsContext';
import { useLanguage } from '../context/LanguageContext';
import { Cpu, AlertCircle } from 'lucide-react';

export default function StaticRecognitionPage() {
  const [cameraActive, setCameraActive] = useState(false);
  const [currentState, setCurrentState] = useState('ready');
  const [isProcessing, setIsProcessing] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  // Sentence Accumulator
  const [sentence, setSentence] = useState('');
  const [wordsList, setWordsList] = useState([]);

  const { autoSpeak, speakText } = useSettings();
  const { t, outputLanguage, interfaceLanguage, translateOutput, translateRecognizedText } = useLanguage();

  const activeLangCode = outputLanguage || interfaceLanguage || 'en';
  const translate = translateRecognizedText || translateOutput;

  // Handle single frame capture and send to POST /predict/static (MobileNetV2)
  const handleFrameCapture = useCallback(async (imageBlob) => {
    if (!imageBlob) return;
    setIsProcessing(true);
    setCurrentState('processing');
    setErrorMessage(null);

    const res = await signSpeakService.predictStatic(imageBlob);

    if (res.success && res.data) {
      const data = res.data;
      const label = data.label || data.prediction || 'Unknown';
      const rawConf = data.confidence_score !== undefined ? data.confidence_score : (data.confidence > 1 ? data.confidence / 100 : data.confidence);

      const predObj = {
        sign: label,
        text: label,
        confidence: Number(rawConf || 0),
        model: 'MobileNetV2',
        is_letter: Boolean(data.is_letter),
        hand_detected: Boolean(data.hand_detected),
        above_threshold: Boolean(data.above_threshold),
        raw: data
      };

      setPrediction(predObj);

      // Update vision status state
      if (!data.hand_detected) {
        setCurrentState('no_hand_detected');
      } else if (!data.above_threshold) {
        setCurrentState('low_confidence');
      } else {
        setCurrentState('camera_active');
      }

      // Browser Text-to-Speech if auto-speak is enabled
      if (autoSpeak && label && label !== 'No Hand') {
        const textToSpeak = translate(label, activeLangCode);
        speakText(textToSpeak, activeLangCode);
      }
    } else {
      // Backend offline or error fallback
      setErrorMessage(res.error || 'Could not connect to FastAPI static prediction service.');
      setCurrentState('camera_active');

      // Fallback mock prediction for UI testing when backend server is starting
      const mockRes = await signSpeakService.getMockRecognition('static', null);
      if (mockRes.success) {
        setPrediction({
          ...mockRes.data,
          model: 'MobileNetV2 (Offline Mock)'
        });
      }
    }

    setIsProcessing(false);
  }, [autoSpeak, speakText, activeLangCode, translate]);

  const handleNextSample = async () => {
    // Quick sample cycling for testing
    const mockRes = await signSpeakService.getMockRecognition('static', null);
    if (mockRes.success) {
      setPrediction({
        ...mockRes.data,
        model: 'MobileNetV2'
      });
      if (autoSpeak && mockRes.data.text) {
        const textToSpeak = translate(mockRes.data.text, activeLangCode);
        speakText(textToSpeak, activeLangCode);
      }
    }
  };

  const handleAddToSentence = (text, baseText) => {
    if (!text && !baseText) return;
    const tokenToAdd = baseText || text;
    const newWords = [...wordsList, tokenToAdd];
    setWordsList(newWords);
    setSentence(newWords.join(' '));

    if (prediction) {
      signSpeakService.addHistoryEntry({
        sign: prediction.sign,
        recognizedText: (activeLangCode !== 'en' && text) ? text : (prediction.text || prediction.sign),
        confidence: prediction.confidence,
        mode: 'Static Sign',
        model: 'MobileNetV2'
      });
    }
  };

  const handleUndo = () => {
    if (wordsList.length > 0) {
      const updated = wordsList.slice(0, -1);
      setWordsList(updated);
      setSentence(updated.length > 0 ? updated.join(' ') : '');
    }
  };

  const handleClearSentence = () => {
    setWordsList([]);
    setSentence('');
  };

  const handleClearPrediction = () => {
    setPrediction(null);
  };

  return (
    <div className="space-y-5 sm:space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-900 dark:text-white">
              {t('staticPageTitle', 'Static Sign Recognition')}
            </h2>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-800 flex items-center gap-1.5 shrink-0 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
              <Cpu className="w-3 h-3 text-teal-600 dark:text-teal-400" />
              MobileNetV2 CNN
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t('staticPageDesc', 'Capture a single webcam frame to classify Indian Sign Language signs using the MobileNetV2 static model.')}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-teal-50/70 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border border-teal-200/80 dark:border-teal-800">
            45 ISL Classes
          </span>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            &lt;50ms Latency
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

      {/* Main Grid: Left Camera | Right Prediction & Accumulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        {/* Left Side: Camera Viewport with Single-Frame Capture */}
        <div className="lg:col-span-7 flex flex-col">
          <CameraPlaceholder
            cameraActive={cameraActive}
            setCameraActive={setCameraActive}
            currentState={currentState}
            setCurrentState={setCurrentState}
            mode="static"
            onCapture={handleFrameCapture}
            isProcessing={isProcessing}
          />
        </div>

        {/* Right Side: Recognition Result & Sentence Builder */}
        <div className="lg:col-span-5 space-y-5 sm:space-y-6 flex flex-col">
          {/* Recognition Result Card */}
          <RecognitionResult
            prediction={prediction}
            onAddToSentence={handleAddToSentence}
            onClearPrediction={handleClearPrediction}
            onNextSample={handleNextSample}
            mode="static"
          />

          {/* Current Sentence Card */}
          <SentenceBuilder
            sentence={sentence}
            onUndo={handleUndo}
            onClearSentence={handleClearSentence}
            mode="static"
            setMode={() => {}}
            wordsList={wordsList}
          />

          {/* Translation Panel */}
          <TranslationPanel
            recognizedText={sentence || prediction?.text || ''}
          />
        </div>
      </div>
    </div>
  );
}
