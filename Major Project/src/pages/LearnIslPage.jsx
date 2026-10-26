import React, { useState, useEffect, useCallback } from 'react';
import {
  Search,
  BookOpen,
  GraduationCap
} from 'lucide-react';
import SignCard from '../components/learn/SignCard';
import LearnDetailModal from '../components/learn/LearnDetailModal';
import { signSpeakService } from '../services/signSpeakService';
import { useLanguage } from '../context/LanguageContext';

export default function LearnIslPage() {
  const [signs, setSigns] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSignForPractice, setSelectedSignForPractice] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t } = useLanguage();

  const categories = [
    { key: 'All', label: t('categoryAll', 'All') },
    { key: 'Alphabets', label: t('categoryAlphabets', 'Alphabets') },
    { key: 'Numbers', label: t('categoryNumbers', 'Numbers') },
    { key: 'Common Words', label: t('categoryCommonWords', 'Common Words') },
    { key: 'Common Sentences', label: t('categoryCommonSentences', 'Common Sentences') }
  ];

  const fetchSigns = useCallback(async () => {
    const res = await signSpeakService.getMockSigns(selectedCategory, searchQuery);
    if (res.success) {
      setSigns(res.data);
    }
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    fetchSigns();
  }, [fetchSigns]);

  const handleOpenPractice = (sign) => {
    setSelectedSignForPractice(sign);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedSignForPractice(null);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {t('learnTitle', 'Learn Indian Sign Language')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {t('learnDesc', 'Master standard ISL hand shapes, fingerspelling, and essential everyday vocabulary.')}
          </p>
        </div>

        {/* Learning notice badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900 text-xs font-semibold">
          <GraduationCap className="w-4 h-4" />
          <span>{t('curatedCatalog', 'Curated ISL Dictionary')}</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-all shrink-0 ${
                selectedCategory === cat.key
                  ? 'bg-[var(--brand-primary)] text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder={t('searchPlaceholder', 'Search signs or shapes...')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Sign Cards Grid */}
      {signs.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {signs.map((sign) => (
            <SignCard
              key={sign.id}
              sign={sign}
              onPractice={handleOpenPractice}
            />
          ))}
        </div>
      ) : (
        <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-2" />
          <h4 className="text-base font-bold text-slate-700 dark:text-slate-300">
            {t('noSignsFound', 'No signs found matching your query')}
          </h4>
          <p className="text-xs text-slate-400 mt-1">
            {t('noSignsFoundHint', 'Try switching category tabs or clearing your search term.')}
          </p>
        </div>
      )}

      {/* Practice Detail Modal */}
      <LearnDetailModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        sign={selectedSignForPractice}
      />
    </div>
  );
}
