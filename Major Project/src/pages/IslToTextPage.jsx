import React, { useState, useEffect, useCallback } from 'react';
import CameraPlaceholder from '../components/isl-to-text/CameraPlaceholder';
import RecognitionResult from '../components/isl-to-text/RecognitionResult';
import SentenceBuilder from '../components/isl-to-text/SentenceBuilder';
import { signSpeakService } from '../services/signSpeakService';
import { useSettings } from '../context/SettingsContext';
import { useLanguage } from '../context/LanguageContext';

export default function IslToTextPage() {
  // State for camera and vision pipeline
  const [cameraActive, setCameraActive] = useState(false);
  const [currentState, setCurrentState] = useState('ready'); // ready, camera_active, processing, low_confidence, no_hand_detected, etc.
  const [mode, setMode] = useState('static'); // 'static' or 'dynamic'

  // Recognition data states
  const [prediction, setPrediction] = useState(null);
  const [sampleIndex, setSampleIndex] = useState(0);

  // Sentence Accumulator
  const [sentence, setSentence] = useState('Hello Thank you');
  const [wordsList, setWordsList] = useState(['Hello', 'Thank you']);

  const { autoSpeak, speakText } = useSettings();
  const { t, outputLanguage, interfaceLanguage, translateOutput, translateRecognizedText } = useLanguage();

  const activeLangCode = outputLanguage || interfaceLanguage || 'en';
  const translate = translateRecognizedText || translateOutput;

  const loadPrediction = useCallback(async (idx) => {
    const res = await signSpeakService.getMockRecognition(mode, idx);
    if (res.success) {
      setPrediction(res.data);
      if (autoSpeak && res.data.text) {
        const textToSpeak = translate(res.data.text || res.data.sign, activeLangCode);
        speakText(textToSpeak, activeLangCode);
      }
    }
  }, [mode, autoSpeak, speakText, activeLangCode, translate]);

  // Load initial mock prediction
  useEffect(() => {
    loadPrediction(0);
  }, [loadPrediction]);

  const handleNextSample = () => {
    const nextIdx = (sampleIndex + 1) % 6;
    setSampleIndex(nextIdx);
    loadPrediction(nextIdx);
  };

  const handleAddToSentence = (text, baseText) => {
    if (!text && !baseText) return;
    const tokenToAdd = baseText || text;
    const newWords = [...wordsList, tokenToAdd];
    setWordsList(newWords);
    setSentence(newWords.join(' '));

    // Also push to history log for realistic session flow
    if (prediction) {
      signSpeakService.addHistoryEntry({
        sign: prediction.sign,
        recognizedText: (activeLangCode !== 'en' && text) ? text : (prediction.text || prediction.sign),
        confidence: prediction.confidence,
        mode: mode === 'static' ? 'Static Sign' : 'Dynamic / Sentence',
        model: prediction.model || (mode === 'static' ? 'MobileNetV2' : 'LSTM')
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
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Description Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {t('islPageTitle', 'Indian Sign Language Recognition (ISL → Text)')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {t('islPageDesc', 'Capture vision keypoints, classify ISL gestures, and compile sentences with voice synthesis.')}
          </p>
        </div>
      </div>

      {/* Main Grid: Left Side Camera | Right Side Recognition & Sentence Builder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Large Camera / Vision Viewport (col 12 on mobile, col 7 on desktop) */}
        <div className="lg:col-span-7 flex flex-col">
          <CameraPlaceholder
            cameraActive={cameraActive}
            setCameraActive={setCameraActive}
            currentState={currentState}
            setCurrentState={setCurrentState}
            mode={mode}
          />
        </div>

        {/* Right Side: Recognition Result & Sentence Builder (col 12 on mobile, col 5 on desktop) */}
        <div className="lg:col-span-5 space-y-6 flex flex-col">
          {/* Recognition Result Card */}
          <RecognitionResult
            prediction={prediction}
            onAddToSentence={handleAddToSentence}
            onClearPrediction={handleClearPrediction}
            onNextSample={handleNextSample}
            mode={mode}
          />

          {/* Current Sentence Card */}
          <SentenceBuilder
            sentence={sentence}
            onUndo={handleUndo}
            onClearSentence={handleClearSentence}
            mode={mode}
            setMode={setMode}
            wordsList={wordsList}
          />
        </div>
      </div>
    </div>
  );
}
