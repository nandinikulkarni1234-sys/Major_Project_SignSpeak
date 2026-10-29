import React, { useState } from 'react';
import {
  Home,
  Camera,
  Video,
  Mic,
  History,
  Settings,
  Menu,
  X,
  Info,
  Globe,
  ChevronDown
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function Navbar({ activePage, setActivePage, onOpenAbout }) {
  const { t, interfaceLanguage, setInterfaceLanguage, languages } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: t('navHome', 'Home'), icon: Home },
    { id: 'static_recognition', label: t('navStaticRecognition', 'Static Recognition'), icon: Camera },
    { id: 'continuous_recognition', label: t('navContinuousRecognition', 'Continuous Recognition'), icon: Video },
    { id: 'speech_to_text', label: t('navSpeechToText', 'Speech-to-Text'), icon: Mic },
    { id: 'history', label: t('navHistory', 'History'), icon: History },
    { id: 'settings', label: t('navSettings', 'Settings'), icon: Settings }
  ];

  const currentLangObj = languages.find((l) => l.code === interfaceLanguage) || languages[0];

  const handleNavClick = (id) => {
    if (setActivePage) setActivePage(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 px-4 sm:px-6 py-2.5 transition-colors shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 sm:gap-4">
        {/* Navigation Menu Bar Items (Desktop & Tablet) */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main menu">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs xl:text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[var(--primary)] text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mobile active page indicator (when screen < lg) */}
        <div className="lg:hidden flex items-center">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {navItems.find((n) => n.id === activePage)?.label || 'Navigation'}
          </span>
        </div>

        {/* Right: Language Selector, About Button & Mobile Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Language Selector */}
          <div className="relative flex items-center rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer min-h-[38px] hover:border-slate-300 dark:hover:border-slate-600 transition-colors">
            <Globe className="w-3.5 h-3.5 text-[var(--accent)] mr-1.5 shrink-0" />
            <span className="whitespace-nowrap hidden sm:inline">
              {currentLangObj ? (currentLangObj.code === 'en' ? 'English' : `${currentLangObj.label} (${currentLangObj.native})`) : 'English'}
            </span>
            <span className="sm:hidden font-mono uppercase text-xs">
              {interfaceLanguage}
            </span>
            <ChevronDown className="w-3.5 h-3.5 ml-1 text-slate-400" />
            <select
              value={interfaceLanguage}
              onChange={(e) => setInterfaceLanguage(e.target.value)}
              title="Interface & Output Language"
              aria-label="Interface & Output Language"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer text-xs"
            >
              {languages.map((lang) => (
                <option
                  key={lang.code}
                  value={lang.code}
                  className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                >
                  {lang.code === 'en' ? 'English' : `${lang.label} (${lang.native})`}
                </option>
              ))}
            </select>
          </div>

          {/* About Button */}
          <button
            type="button"
            onClick={onOpenAbout}
            title={t('aboutBtn', 'About')}
            aria-label={t('aboutBtn', 'About')}
            className="p-2 sm:px-3 rounded-xl bg-[var(--primary-soft)] text-[var(--accent-text)] border border-[var(--accent-border)] hover:bg-[var(--primary)] hover:text-white cursor-pointer transition-colors flex items-center gap-1.5 min-h-[38px] min-w-[38px] justify-center text-xs font-semibold"
          >
            <Info className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">{t('aboutBtn', 'About')}</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer min-h-[38px] min-w-[38px] flex items-center justify-center transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown Bar */}
      {isMobileMenuOpen && (
        <nav className="lg:hidden mt-2.5 pt-2.5 border-t border-slate-200 dark:border-slate-800 space-y-1 animate-fadeIn" aria-label="Mobile navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[var(--primary)] text-white'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
