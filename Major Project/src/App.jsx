import React, { useState } from 'react';
import { SettingsProvider } from './context/SettingsContext';
import { LanguageProvider } from './context/LanguageContext';
import Sidebar from './components/common/Sidebar';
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
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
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
      {/* Sidebar Navigation */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onOpenAbout={() => setIsAboutOpen(true)}
      />

      {/* Main Content Area */}
      <div className="lg:pl-64 flex flex-col flex-1 min-w-0">
        {/* Top Navbar */}
        <Navbar
          activePage={activePage}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onOpenAbout={() => setIsAboutOpen(true)}
        />

        {/* Page Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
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
