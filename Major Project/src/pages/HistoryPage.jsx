import React, { useState, useEffect, useCallback } from 'react';
import {
  Search,
  Filter,
  Trash2,
  Calendar,
  Download,
  Inbox
} from 'lucide-react';
import HistoryItem from '../components/history/HistoryItem';
import Button from '../components/common/Button';
import { signSpeakService } from '../services/signSpeakService';
import { useLanguage } from '../context/LanguageContext';

export default function HistoryPage() {
  const [historyItems, setHistoryItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState('All');
  const { t } = useLanguage();

  const loadHistory = useCallback(async () => {
    const res = await signSpeakService.getMockHistory();
    if (res.success) {
      setHistoryItems(res.data);
    }
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleClearHistory = async () => {
    if (window.confirm('Are you sure you want to clear the recognition session history?')) {
      await signSpeakService.clearHistory();
      setHistoryItems([]);
    }
  };

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(historyItems, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "signspeak_recognition_history.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Filter items based on search and selected filters
  const filtered = historyItems.filter((item) => {
    const matchesSearch =
      item.sign.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.recognizedText.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMode = filterMode === 'All' || item.mode.toLowerCase().includes(filterMode.toLowerCase());
    return matchesSearch && matchesMode;
  });

  // Group items by 'group' (Today, Yesterday)
  const grouped = filtered.reduce((acc, curr) => {
    const groupName = curr.group || 'Today';
    if (!acc[groupName]) acc[groupName] = [];
    acc[groupName].push(curr);
    return acc;
  }, {});

  const groupKeys = Object.keys(grouped);

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {t('histTitle', 'Recognition History')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {t('histDesc', 'Audit logs and verified predictions captured during sign recognition sessions.')}
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <Button
            onClick={handleExport}
            disabled={historyItems.length === 0}
            variant="outline"
            size="sm"
            icon={Download}
            title="Export session logs as JSON"
          >
            {t('exportJson', 'Export JSON')}
          </Button>
          <Button
            onClick={handleClearHistory}
            disabled={historyItems.length === 0}
            variant="outline"
            size="sm"
            icon={Trash2}
            className="text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 border-rose-200 dark:border-rose-900"
          >
            {t('clearHistory', 'Clear History')}
          </Button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder={t('searchHistoryPlaceholder', 'Search recognized signs or sentences...')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Filter by Model Mode */}
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="text-xs font-semibold text-slate-500">{t('filterLabel', 'Filter:')}</span>
          <select
            value={filterMode}
            onChange={(e) => setFilterMode(e.target.value)}
            className="text-xs px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
          >
            <option value="All">{t('allModes', 'All Modes')}</option>
            <option value="Static">{t('staticSign', 'Static Sign')} (MobileNetV2)</option>
            <option value="Dynamic">{t('dynamicSentence', 'Dynamic / Sentence')} (LSTM)</option>
          </select>
        </div>
      </div>

      {/* History Items Timeline */}
      {groupKeys.length > 0 ? (
        <div className="space-y-6">
          {groupKeys.map((group) => (
            <div key={group} className="space-y-3">
              {/* Group Header (Today, Yesterday) */}
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 pt-2">
                <Calendar className="w-3.5 h-3.5 text-blue-500" />
                <span>
                  {group === 'Today' ? t('today', 'Today') : group === 'Yesterday' ? t('yesterday', 'Yesterday') : group}
                </span>
                <span className="text-[11px] font-mono text-slate-400 font-normal">
                  ({grouped[group].length} {t('records', 'records')})
                </span>
              </div>

              {/* Items under this group */}
              <div className="space-y-2.5">
                {grouped[group].map((item) => (
                  <HistoryItem key={item.id} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="py-16 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <Inbox className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-2" />
          <h4 className="text-base font-bold text-slate-700 dark:text-slate-300">
            {t('noHistoryTitle', 'No recognition history found')}
          </h4>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            {searchQuery
              ? t('noSignsFoundHint', 'No records match your active search filter.')
              : t('noHistoryDesc', 'Recognize signs in the ISL → Text module to generate recognition logs.')}
          </p>
        </div>
      )}
    </div>
  );
}
