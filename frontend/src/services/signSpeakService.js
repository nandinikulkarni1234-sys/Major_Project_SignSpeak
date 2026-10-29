/**
 * SignSpeak - Service / API Layer
 * 
 * ==============================================================================
 * ARCHITECTURAL NOTICE FOR BACKEND INTEGRATION:
 * ==============================================================================
 * This service module decouples the frontend UI from the data source.
 * Currently, it returns realistic simulated asynchronous responses using mock data.
 * 
 * When you are ready to connect your real backend:
 * 1. Replace the simulated Promises below with fetch() or axios calls.
 * 2. Connect MobileNetV2 for static sign image/frames (`predictStaticSign`).
 * 3. Connect MediaPipe + LSTM for dynamic sentence sequences (`predictDynamicSequence`).
 * 4. Connect Whisper / Web Speech API / your speech backend (`transcribeSpeech`).
 * 5. Connect your TTS backend or continue using the browser's native SpeechSynthesis.
 * ==============================================================================
 */

import {
  mockSigns,
  mockRecognitionSamples,
  mockInitialHistory,
  projectMeta
} from '../data/mockData';

/**
 * Resolves the backend API URL across development and production environments:
 * 1. An absolute production URL (e.g. 'https://signspeak-backend.onrender.com')
 * 2. An absolute local development URL (e.g. 'http://127.0.0.1:8000')
 * 3. A relative proxy path (e.g. '/api' for Vite dev proxy or Vercel rewrite)
 * Trailing slashes are stripped to ensure clean URL concatenation.
 */
export const getBackendUrl = () => {
  const envUrl = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_BACKEND_URL)
    ? String(import.meta.env.VITE_BACKEND_URL).trim()
    : '';

  if (envUrl) {
    return envUrl.replace(/\/+$/, '');
  }

  return '/api';
};

export const BACKEND_URL = getBackendUrl();

// Simulated in-memory storage for interactive history operations during session
let currentHistory = [...mockInitialHistory];

export const signSpeakService = {
  /**
   * Send a single webcam frame/image to FastAPI POST /predict/static (MobileNetV2).
   * @param {Blob|File} imageBlob - Captured frame image Blob (JPEG/PNG)
   */
  predictStatic: async (imageBlob) => {
    try {
      const formData = new FormData();
      const file = imageBlob instanceof File
        ? imageBlob
        : new File([imageBlob], 'capture.jpg', { type: 'image/jpeg' });
      formData.append('file', file);

      const response = await fetch(`${BACKEND_URL}/predict/static`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Server error (${response.status}): ${errorText}`);
      }

      const data = await response.json();
      return { success: true, data };
    } catch (err) {
      console.warn('Backend /predict/static request failed:', err.message);
      return { success: false, error: err.message };
    }
  },

  /**
   * Send a 5-second video sequence to FastAPI POST /predict/sentence (MediaPipe + LSTM).
   * @param {Blob|File} videoBlob - Captured 5-second video Blob (WebM/MP4)
   */
  predictSentence: async (videoBlob) => {
    try {
      const formData = new FormData();
      const file = videoBlob instanceof File
        ? videoBlob
        : new File([videoBlob], 'sequence.webm', { type: 'video/webm' });
      formData.append('file', file);

      const response = await fetch(`${BACKEND_URL}/predict/sentence`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Server error (${response.status}): ${errorText}`);
      }

      const data = await response.json();
      return { success: true, data };
    } catch (err) {
      console.warn('Backend /predict/sentence request failed:', err.message);
      return { success: false, error: err.message };
    }
  },

  /**
   * Check FastAPI backend connectivity and model readiness.
   */
  checkBackendHealth: async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/health`);
      if (!response.ok) return { online: false, status: response.status };
      const data = await response.json();
      return { online: true, data };
    } catch (err) {
      return { online: false, error: err.message };
    }
  },

  /**
   * Return complete URL for synthesized Text-to-Speech playback.
   */
  getTtsUrl: (text, lang = 'en') => {
    return `${BACKEND_URL}/tts?text=${encodeURIComponent(text.trim())}&lang=${encodeURIComponent(lang)}`;
  },

  /**
   * Translate recognized text to target language via FastAPI POST /translate.
   * @param {string} text - The recognized ISL sign/phrase/sentence to translate
   * @param {string} targetLanguage - ISO / BCP-47 language code (e.g. 'hi', 'kn', 'mr', 'ta', 'te', 'en')
   * @param {string} sourceLanguage - Source language code (defaults to 'auto')
   */
  translateText: async (text, targetLanguage = 'hi', sourceLanguage = 'auto') => {
    if (!text || !text.trim()) {
      return { success: true, translatedText: '', originalText: text };
    }

    // Normalize target language code (supports 'kn', 'kannada', 'kn-IN', etc.)
    let cleanTarget = (targetLanguage || 'hi').toLowerCase().trim();
    if (cleanTarget.startsWith('kn') || cleanTarget === 'kannada') cleanTarget = 'kn';
    else if (cleanTarget.startsWith('te') || cleanTarget === 'telugu') cleanTarget = 'te';
    else if (cleanTarget.startsWith('mr') || cleanTarget === 'marathi') cleanTarget = 'mr';
    else if (cleanTarget.startsWith('ta') || cleanTarget === 'tamil') cleanTarget = 'ta';
    else if (cleanTarget.startsWith('hi') || cleanTarget === 'hindi') cleanTarget = 'hi';
    else if (cleanTarget.startsWith('en') || cleanTarget === 'english') cleanTarget = 'en';

    try {
      const response = await fetch(`${BACKEND_URL}/translate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: text.trim(),
          target_language: cleanTarget,
          source_language: sourceLanguage
        })
      });

      let result = null;
      try {
        result = await response.json();
      } catch {
        // Body was empty or non-JSON
      }

      if (!response.ok || !result || !result.success) {
        const errorDetail = result?.error || `Translation API error: ${response.status}`;
        throw new Error(errorDetail);
      }

      return {
        success: true,
        translatedText: result.translated_text || '',
        originalText: text,
        sourceLanguage: result.source_language,
        targetLanguage: cleanTarget,
        fallback: false,
        error: null
      };
    } catch (err) {
      console.warn('Backend /translate request failed, checking client dictionary fallback:', err.message);

      // Attempt client dictionary fallback
      try {
        const { translateIslOutput } = await import('../i18n/outputTranslations');
        const fallback = translateIslOutput(text, cleanTarget);

        // Check whether the client dictionary actually translated the phrase
        const hasDictionaryMatch = fallback && fallback.trim().toLowerCase() !== text.trim().toLowerCase();

        if (hasDictionaryMatch) {
          return {
            success: true,
            translatedText: fallback,
            originalText: text,
            targetLanguage: cleanTarget,
            fallback: true,
            error: null
          };
        }
      } catch (fallbackErr) {
        console.warn('Client dictionary lookup failed:', fallbackErr);
      }

      // If target language is English and input is already English, it's valid
      const targetIsEnglish = cleanTarget === 'en';
      if (targetIsEnglish) {
        return {
          success: true,
          translatedText: text,
          originalText: text,
          targetLanguage: cleanTarget,
          fallback: false,
          error: null
        };
      }

      // Translation failed and no dictionary fallback exists:
      // Return clean failure. Do NOT report unchanged original text as translated text.
      return {
        success: false,
        translatedText: '',
        originalText: text,
        targetLanguage: cleanTarget,
        fallback: false,
        error: err.message || 'Translation service unavailable'
      };
    }
  },
  /**
   * Simulate getting a sign recognition prediction from the AI model.
   * In future: POST /api/predict with webcam frame or MediaPipe landmark array.
   */
  getMockRecognition: async (mode = 'static', index = null) => {
    // Simulate slight network/inference latency (250ms)
    await new Promise((resolve) => setTimeout(resolve, 250));

    const filtered = mockRecognitionSamples.filter((sample) =>
      mode === 'both' ? true : sample.mode === mode
    );

    if (index !== null && index >= 0 && index < filtered.length) {
      return { success: true, data: filtered[index] };
    }

    // Return a random candidate or the primary one
    const chosen = filtered[Math.floor(Math.random() * filtered.length)] || mockRecognitionSamples[0];
    return {
      success: true,
      data: {
        ...chosen,
        // add slight realistic jitter to confidence for demo realism
        confidence: Number((chosen.confidence - (Math.random() * 0.04)).toFixed(2))
      }
    };
  },

  /**
   * Simulate Speech-to-ISL query.
   * In future: POST /api/speech-to-isl with audio blob or transcribed text.
   */
  getMockSpeechToSign: async (spokenText, language = 'en') => {
    await new Promise((resolve) => setTimeout(resolve, 350));

    const normalized = spokenText.toLowerCase();
    
    // Find matching sign in catalog or default to Thank You / Hello
    let matchedSign = mockSigns.find((s) =>
      normalized.includes(s.name.toLowerCase())
    );

    if (!matchedSign) {
      matchedSign = mockSigns[1]; // default to Thank you
    }

    return {
      success: true,
      data: {
        spokenText,
        language,
        matchedSign,
        confidence: 0.94,
        gestureDuration: '2.5s',
        tokens: spokenText.split(' ').map((word) => ({
          word,
          hasDirectSign: mockSigns.some((s) => s.name.toLowerCase().includes(word.toLowerCase())),
          fingerspellingNeeded: !mockSigns.some((s) => s.name.toLowerCase().includes(word.toLowerCase()))
        }))
      }
    };
  },

  /**
   * Retrieve catalog of ISL signs for learning.
   * In future: GET /api/signs?category=...
   */
  getMockSigns: async (category = 'All', searchQuery = '') => {
    await new Promise((resolve) => setTimeout(resolve, 150));

    let results = [...mockSigns];

    if (category && category !== 'All') {
      results = results.filter((s) => s.category.toLowerCase() === category.toLowerCase());
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter((s) =>
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      );
    }

    return { success: true, data: results };
  },

  /**
   * Retrieve recognition history records.
   * In future: GET /api/history
   */
  getMockHistory: async () => {
    await new Promise((resolve) => setTimeout(resolve, 100));
    return { success: true, data: [...currentHistory] };
  },

  /**
   * Append a new item to history when user commits a sentence or prediction.
   * In future: POST /api/history
   */
  addHistoryEntry: async (entry) => {
    const newEntry = {
      id: `hist-${Date.now()}`,
      group: 'Today',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      confidence: entry.confidence || 0.92,
      sign: entry.sign || 'Recognized Sign',
      recognizedText: entry.recognizedText || entry.sign,
      mode: entry.mode || 'Static Sign',
      model: entry.model || 'MobileNetV2',
      audioDuration: '1.8s'
    };

    currentHistory = [newEntry, ...currentHistory];
    return { success: true, data: newEntry };
  },

  /**
   * Clear history for UI testing.
   * In future: DELETE /api/history
   */
  clearHistory: async () => {
    currentHistory = [];
    return { success: true, message: 'History cleared successfully' };
  },

  /**
   * System health and metadata info.
   */
  getSystemInfo: () => {
    return projectMeta;
  }
};
