import React from 'react';
import {
  Home,
  Camera,
  Video,
  Mic,
  BookOpen,
  History,
  Settings,
  ChevronRight,
  X
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function Sidebar({
  activePage,
  setActivePage,
  isOpen,
  onClose,
  onOpenAbout
}) {
  const { t } = useLanguage();

  const navItems = [
    { id: 'home', label: t('navHome', 'Home'), icon: Home },
    { id: 'static_recognition', label: t('navStaticRecognition', 'Static Recognition'), icon: Camera },
    { id: 'continuous_recognition', label: t('navContinuousRecognition', 'Continuous Recognition'), icon: Video },
    { id: 'speech_to_text', label: t('navSpeechToText', 'Speech-to-Text'), icon: Mic },
    { id: 'history', label: t('navHistory', 'History'), icon: History },
    { id: 'settings', label: t('navSettings', 'Settings'), icon: Settings }
  ];

  const handleNavClick = (id) => {
    setActivePage(id);
    if (onClose) onClose();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-slate-900 text-white flex flex-col transition-transform duration-300 ease-in-out border-r border-slate-800 lg:z-30 ${
          isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 pt-[max(1.25rem,env(safe-area-inset-top))] border-b border-slate-800/80 flex items-center justify-between">
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-[var(--primary)] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <span className="text-2xl select-none" role="img" aria-label="Sign Language Gesture">
                🤟
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-bold tracking-tight text-white font-sans">
                  {t('brandName', 'SignSpeak')}
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-400 leading-none mt-1">
                {t('brandTagline', 'Indian Sign Language')}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-1.5 overflow-y-auto" aria-label="Main Navigation">
          <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {t('navSection', 'Navigation')}
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 min-h-[44px] rounded-xl text-sm font-medium transition-all group cursor-pointer ${
                  isActive
                    ? 'bg-[var(--primary)] text-white shadow-sm shadow-[var(--accent-ring)]'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-colors shrink-0 ${
                      isActive ? 'text-white' : 'text-slate-400 group-hover:text-[var(--accent)]'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {item.badge && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-md font-semibold ${
                        isActive
                          ? 'bg-black/25 text-white border border-white/20'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-white/80" />}
                </div>
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
