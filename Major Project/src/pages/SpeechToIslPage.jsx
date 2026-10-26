import React, { useState, useEffect, useCallback } from 'react';
import MicrophonePanel from '../components/speech-to-isl/MicrophonePanel';
import SignPreview from '../components/speech-to-isl/SignPreview';
import { signSpeakService } from '../services/signSpeakService';
import { useLanguage } from '../context/LanguageContext';

export default function SpeechToIslPage() {
  const [isListening, setIsListening] = useState(false);
  const [speechText, setSpeechText] = useState('Thank you for helping me.');
  const [signData, setSignData] = useState(null);
  const { t, speechInputLanguage, setSpeechInputLanguage, languages } = useLanguage();

  const currentLangObj = languages.find((l) => l.code === speechInputLanguage) || languages[0];
  const selectedLanguageDisplay = currentLangObj.code === 'en' ? 'English' : `${currentLangObj.label} (${currentLangObj.native})`;

  const handleSpeechTranscribed = useCallback(async (text) => {
    if (!text || !text.trim()) return;
    const res = await signSpeakService.getMockSpeechToSign(text, currentLangObj.label);
    if (res.success) {
      setSignData(res.data);
    }
  }, [currentLangObj]);

  // Trigger initial sign lookup for default phrase
  useEffect(() => {
    handleSpeechTranscribed(speechText);
  }, [handleSpeechTranscribed, speechText]);

  const handleClear = () => {
    setSpeechText('');
    setSignData(null);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="pb-2 border-b border-slate-200 dark:border-slate-800">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
          {t('speechPageTitle', 'Speech → ISL')}
        </h2>
        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-0.5">
          {t('speechPageDesc', 'Speak naturally and view the corresponding Indian Sign Language representation.')}
        </p>
      </div>

      {/* Main Grid: Left Microphone Input | Right ISL Sign Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Microphone Panel */}
        <div className="lg:col-span-6 flex flex-col">
          <MicrophonePanel
            isListening={isListening}
            setIsListening={setIsListening}
            speechText={speechText}
            setSpeechText={setSpeechText}
            onSpeechTranscribed={handleSpeechTranscribed}
            speechInputLanguage={speechInputLanguage}
            setSpeechInputLanguage={setSpeechInputLanguage}
          />
        </div>

        {/* Right Column: ISL Visual Representation & Preview */}
        <div className="lg:col-span-6 flex flex-col">
          <SignPreview
            speechText={speechText}
            signData={signData}
            onClear={handleClear}
            selectedLanguage={selectedLanguageDisplay}
          />
        </div>
      </div>
    </div>
  );
}
