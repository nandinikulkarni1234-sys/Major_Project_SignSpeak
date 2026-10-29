import React, { useState } from 'react';
import { SettingsProvider } from './context/SettingsContext';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/common/Navbar';
import AudioToast from './components/common/AudioToast';
import AboutModal from './components/common/AboutModal';

// Pages
import HomePage from './pages/HomePage';
import IslToTextPage from './pages/IslToTextPage';
import StaticRecognitionPage from './pages/StaticRecognitionPage';
import ContinuousRecognitionPage from './pages/ContinuousRecognitionPage';
import SpeechToTextPage from './pages/SpeechToTextPage';
import HistoryPage from './pages/HistoryPage';
import SettingsPage from './pages/SettingsPage';

import { useSettings } from './context/SettingsContext';

function AppContent() {
  const [activePage, setActivePage] = useState('home');
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const { backgroundColor, backgroundPresets } = useSettings();

  const activePreset = backgroundPresets?.find((p) => p.id === backgroundColor);
  const customBgStyle = activePreset?.hex ? { backgroundColor: activePreset.hex } : undefined;

  const renderActivePage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage setActivePage={setActivePage} />;
      case 'static_recognition':
        return <StaticRecognitionPage />;
      case 'continuous_recognition':
        return <ContinuousRecognitionPage />;
      case 'isl_to_text':
        return <StaticRecognitionPage />;
      case 'speech_to_text':
      case 'speech_to_isl':
        return <SpeechToTextPage />;
      case 'history':
        return <HistoryPage />;
      case 'settings':
        return <SettingsPage onOpenAbout={() => setIsAboutOpen(true)} />;
      default:
        return <HomePage setActivePage={setActivePage} />;
    }
  };

  return (
    <div
      style={customBgStyle}
      className="min-h-screen bg-[#FAF9F6] dark:bg-[#0B1716] text-[#17201F] dark:text-slate-100 flex flex-col font-sans transition-colors duration-200"
    >
      {/* Top Menu Bar (Converted from Sidebar) */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        onOpenAbout={() => setIsAboutOpen(true)}
      />

      {/* Main Content Area - Full width, clean presentation */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Page Viewport - Full width for landing hero, padded container for tool pages */}
        <main className={`flex-1 w-full min-w-0 ${activePage === 'home' ? '' : 'p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto'}`}>
          {renderActivePage()}
        </main>

        {/* Global Accessible Audio Subtitle Toast */}
        <AudioToast />

        {/* About Dialog Modal */}
        <AboutModal
          isOpen={isAboutOpen}
          onClose={() => setIsAboutOpen(false)}
        />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <SettingsProvider>
        <AppContent />
      </SettingsProvider>
    </LanguageProvider>
  );
}
