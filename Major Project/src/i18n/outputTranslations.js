/**
 * SignSpeak - Mock ISL Output Translation Dictionary
 * 
 * ==============================================================================
 * NOTE FOR BACKEND INTEGRATION:
 * This dictionary translates ONLY the recognized Indian Sign Language gestures /
 * sentences on the "ISL → Text" page.
 * 
 * Supported Languages (Exactly 6):
 * - English (en)
 * - Kannada (kn - ಕನ್ನಡ)
 * - Hindi (hi - हिन्दी)
 * - Tamil (ta - தமிழ்)
 * - Telugu (te - తెలుగు)
 * - Marathi (mr - मराठी)
 * 
 * When a real translation backend is ready:
 * Replace `translateIslOutput()` with a call to your translation API
 * (e.g., Google Cloud Translation, Bhashini API, or a locally hosted IndicTrans model).
 * ==============================================================================
 */

export const mockOutputDictionary = {
  'thank you': {
    en: 'Thank you',
    kn: 'ಧನ್ಯವಾದಗಳು',
    hi: 'धन्यवाद',
    ta: 'நன்றி',
    te: 'ధన్యవాదాలు',
    mr: 'धन्यवाद'
  },
  'thank you.': {
    en: 'Thank you.',
    kn: 'ಧನ್ಯವಾದಗಳು.',
    hi: 'धन्यवाद।',
    ta: 'நன்றி.',
    te: 'ధన్యవాదాలు.',
    mr: 'धन्यवाद.'
  },
  'hello': {
    en: 'Hello',
    kn: 'ನಮಸ್ಕಾರ',
    hi: 'नमस्ते',
    ta: 'வணக்கம்',
    te: 'నమస్కారం',
    mr: 'नमस्कार'
  },
  'hello.': {
    en: 'Hello.',
    kn: 'ನಮಸ್ಕಾರ.',
    hi: 'नमस्ते।',
    ta: 'வணக்கம்.',
    te: 'నమస్కారం.',
    mr: 'नमस्कार.'
  },
  'hello thank you': {
    en: 'Hello Thank you',
    kn: 'ನಮಸ್ಕಾರ ಧನ್ಯವಾದಗಳು',
    hi: 'नमस्ते धन्यवाद',
    ta: 'வணக்கம் நன்றி',
    te: 'నమస్కారం ధన్యవాదాలు',
    mr: 'नमस्कार धन्यवाद'
  },
  'hello thank you.': {
    en: 'Hello Thank you.',
    kn: 'ನಮಸ್ಕಾರ ಧನ್ಯವಾದಗಳು.',
    hi: 'नमस्ते धन्यवाद।',
    ta: 'வணக்கம் நன்றி.',
    te: 'నమస్కారం ధన్యవాదాలు.',
    mr: 'नमस्कार धन्यवाद.'
  },
  'how are you?': {
    en: 'How are you?',
    kn: 'ನೀವು ಹೇಗಿದ್ದೀರಿ?',
    hi: 'आप कैसे हैं?',
    ta: 'நீங்கள் எப்படி இருக்கிறீர்கள்?',
    te: 'మీరు ఎలా ఉన్నారు?',
    mr: 'तुम्ही कसे आहात?'
  },
  'how are you': {
    en: 'How are you',
    kn: 'ನೀವು ಹೇಗಿದ್ದೀರಿ',
    hi: 'आप कैसे हैं',
    ta: 'நீங்கள் எப்படி இருக்கிறீர்கள்',
    te: 'మీరు ఎలా ఉన్నారు',
    mr: 'तुम्ही कसे आहात'
  },
  'good morning': {
    en: 'Good morning',
    kn: 'ಶುಭೋದಯ',
    hi: 'सुप्रभात',
    ta: 'காலை வணக்கம்',
    te: 'శుభోదయం',
    mr: 'शुभ प्रभात'
  },
  'good morning.': {
    en: 'Good morning.',
    kn: 'ಶುಭೋದಯ.',
    hi: 'सुप्रभात।',
    ta: 'காலை வணக்கம்.',
    te: 'శుభోదయం.',
    mr: 'शुभ प्रभात.'
  },
  'help': {
    en: 'Help',
    kn: 'ಸಹಾಯ',
    hi: 'मदद',
    ta: 'உதவி',
    te: 'సహాయం',
    mr: 'मदत'
  },
  'help.': {
    en: 'Help.',
    kn: 'ಸಹಾಯ.',
    hi: 'मदद।',
    ta: 'உதவி.',
    te: 'సహాయం.',
    mr: 'मदत.'
  },
  'yes.': {
    en: 'Yes.',
    kn: 'ಹೌದು.',
    hi: 'हाँ।',
    ta: 'ஆம்.',
    te: 'అవును.',
    mr: 'होय.'
  },
  'no.': {
    en: 'No.',
    kn: 'ಇಲ್ಲ.',
    hi: 'नहीं।',
    ta: 'இல்லை.',
    te: 'కాదు.',
    mr: 'नाही.'
  },
  'please.': {
    en: 'Please.',
    kn: 'ದಯವಿಟ್ಟು.',
    hi: 'कृपया।',
    ta: 'தயவுசெய்து.',
    te: 'దయచేసి.',
    mr: 'कृपया.'
  },
  'water.': {
    en: 'Water.',
    kn: 'ನೀರು.',
    hi: 'पानी।',
    ta: 'தண்ணீர்.',
    te: 'నీరు.',
    mr: 'पाणी.'
  },
  'i need assistance.': {
    en: 'I need assistance.',
    kn: 'ನನಗೆ ಸಹಾಯ ಬೇಕು.',
    hi: 'मुझे सहायता चाहिए।',
    ta: 'எனக்கு உதவி தேவை.',
    te: 'నాకు సహాయం కావాలి.',
    mr: 'मला मदतीची गरज आहे.'
  },
  'how are you feeling today?': {
    en: 'How are you feeling today?',
    kn: 'ನೀವು ಇಂದು ಹೇಗೆ ಭಾವಿಸುತ್ತಿದ್ದೀರಿ?',
    hi: 'आप आज कैसा महसूस कर रहे हैं?',
    ta: 'இன்று நீங்கள் எப்படி உணர்கிறீர்கள்?',
    te: 'ఈ రోజు మీకు ఎలా అనిపిస్తోంది?',
    mr: 'आज तुम्हाला कसे वाटत आहे?'
  },
  'help': {
    en: 'Help',
    kn: 'ಸಹಾಯ',
    hi: 'मदद',
    ta: 'உதவி',
    te: 'సహాయం',
    mr: 'मदत'
  },
  'i need assistance': {
    en: 'I need assistance',
    kn: 'ನನಗೆ ಸಹಾಯ ಬೇಕು',
    hi: 'मुझे सहायता चाहिए',
    ta: 'எனக்கு உதவி தேவை',
    te: 'నాకు సహాయం కావాలి',
    mr: 'मला मदतीची गरज आहे'
  },
  'i need help': {
    en: 'I need help',
    kn: 'ನನಗೆ ಸಹಾಯ ಬೇಕು',
    hi: 'मुझे मदद चाहिए',
    ta: 'எனக்கு உதவி தேவை',
    te: 'నాకు సహాయం కావాలి',
    mr: 'मला मदतीची गरज आहे'
  },
  'i need some help here.': {
    en: 'I need some help here.',
    kn: 'ನನಗೆ ಇಲ್ಲಿ ಸ್ವಲ್ಪ ಸಹಾಯ ಬೇಕು.',
    hi: 'मुझे यहाँ कुछ मदद चाहिए।',
    ta: 'எனக்கு இங்கே சிறிது உதவி தேவை.',
    te: 'నాకు ఇక్కడ కాస్త సహాయం కావాలి.',
    mr: 'मला इथे काही मदतीची गरज आहे.'
  },
  'good morning': {
    en: 'Good morning',
    kn: 'ಶುಭೋದಯ',
    hi: 'सुप्रभात',
    ta: 'காலை வணக்கம்',
    te: 'శుభోదయం',
    mr: 'शुभ प्रभात'
  },
  'good morning everyone.': {
    en: 'Good morning everyone.',
    kn: 'ಎಲ್ಲರಿಗೂ ಶುಭೋದಯ.',
    hi: 'सभी को सुप्रभात।',
    ta: 'அனைவருக்கும் காலை வணக்கம்.',
    te: 'అందరికీ శుభోదయం.',
    mr: 'सर्वांना शुभ सकाळ.'
  },
  'i am fine': {
    en: 'I am fine',
    kn: 'ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ',
    hi: 'मैं ठीक हूँ',
    ta: 'நான் நலமாக இருக்கிறேன்',
    te: 'నేను బాగున్నాను',
    mr: 'मी ठीक आहे'
  },
  'yes': {
    en: 'Yes',
    kn: 'ಹೌದು',
    hi: 'हाँ',
    ta: 'ஆம்',
    te: 'అవును',
    mr: 'होय'
  },
  'no': {
    en: 'No',
    kn: 'ಇಲ್ಲ',
    hi: 'नहीं',
    ta: 'இல்லை',
    te: 'కాదు',
    mr: 'नाही'
  },
  'please': {
    en: 'Please',
    kn: 'ದಯವಿಟ್ಟು',
    hi: 'कृपया',
    ta: 'தயவுசெய்து',
    te: 'దయచేసి',
    mr: 'कृपया'
  },
  'water': {
    en: 'Water',
    kn: 'ನೀರು',
    hi: 'पानी',
    ta: 'தண்ணீர்',
    te: 'నీరు',
    mr: 'पाणी'
  },
  'can i have some water please?': {
    en: 'Can I have some water please?',
    kn: 'ದಯವಿಟ್ಟು ನನಗೆ ಸ್ವಲ್ಪ ನೀರು ಕೊಡಬಹುದೇ?',
    hi: 'क्या मुझे थोड़ा पानी मिल सकता है कृपया?',
    ta: 'எனக்கு கொஞ்சம் தண்ணீர் கிடைக்குமா தயவுசெய்து?',
    te: 'దయచేసి నాకు కొంచెం నీరు ఇవ్వగలరా?',
    mr: 'मला थोडे पाणी मिळेल का कृपया?'
  },
  'thank you for helping me.': {
    en: 'Thank you for helping me.',
    kn: 'ನನಗೆ ಸಹಾಯ ಮಾಡಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದಗಳು.',
    hi: 'मेरी मदद करने के लिए धन्यवाद।',
    ta: 'எனக்கு உதவியதற்கு நன்றி.',
    te: 'నాకు సహాయం చేసినందుకు ధన్యవాదాలు.',
    mr: 'मला मदत केल्याबद्दल धन्यवाद.'
  },
  'thank you for your assistance.': {
    en: 'Thank you for your assistance.',
    kn: 'ನಿಮ್ಮ ಸಹಾಯಕ್ಕೆ ಧನ್ಯವಾದಗಳು.',
    hi: 'आपकी सहायता के लिए धन्यवाद।',
    ta: 'உங்கள் உதவிக்கு நன்றி.',
    te: 'మీ సహాయానికి ధన్యవాదాలు.',
    mr: 'तुमच्या मदतीबद्दल धन्यवाद.'
  },
  'nice to meet you': {
    en: 'Nice to meet you',
    kn: 'ನಿಮ್ಮನ್ನು ಭೇಟಿಯಾಗಿದ್ದಕ್ಕೆ ಸಂತೋಷ',
    hi: 'आपसे मिलकर अच्छा लगा',
    ta: 'உங்களை சந்தித்ததில் மகிழ்ச்சி',
    te: 'మిమ్మల్ని కలవడం ఆనందంగా ఉంది',
    mr: 'तुम्हाला भेटून आनंद झाला'
  },
  'hello, pleased to meet you.': {
    en: 'Hello, pleased to meet you.',
    kn: 'ನಮಸ್ಕಾರ, ನಿಮ್ಮನ್ನು ಭೇಟಿಯಾಗಿದ್ದಕ್ಕೆ ಸಂತೋಷ.',
    hi: 'नमस्ते, आपसे मिलकर खुशी हुई।',
    ta: 'வணக்கம், உங்களை சந்தித்ததில் மகிழ்ச்சி.',
    te: 'నమస్కారం, మిమ్మల్ని కలవడం సంతోషంగా ఉంది.',
    mr: 'नमस्कार, तुम्हाला भेटून आनंद झाला.'
  },
  'where is the hospital?': {
    en: 'Where is the hospital?',
    kn: 'ಆಸ್ಪತ್ರೆ ಎಲ್ಲಿದೆ?',
    hi: 'अस्पताल कहाँ है?',
    ta: 'மருத்துவமனை எங்கே இருக்கிறது?',
    te: 'ఆసుపత్రి ఎక్కడ ఉంది?',
    mr: 'रुग्णालय कुठे आहे?'
  },
  'what is your name?': {
    en: 'What is your name?',
    kn: 'ನಿಮ್ಮ ಹೆಸರೇನು?',
    hi: 'आपका नाम क्या है?',
    ta: 'உங்கள் பெயர் என்ன?',
    te: 'మీ పేరు ఏమిటి?',
    mr: 'तुमचे नाव काय आहे?'
  },
  'hello, how are you? thank you.': {
    en: 'Hello, how are you? Thank you.',
    kn: 'ನಮಸ್ಕಾರ, ನೀವು ಹೇಗಿದ್ದೀರಿ? ಧನ್ಯವಾದಗಳು.',
    hi: 'नमस्ते, आप कैसे हैं? धन्यवाद।',
    ta: 'வணக்கம், நீங்கள் எப்படி இருக்கிறீர்கள்? நன்றி.',
    te: 'నమస్కారం, మీరు ఎలా ఉన్నారు? ధన్యవాదాలు.',
    mr: 'नमस्कार, तुम्ही कसे आहात? धन्यवाद.'
  },
  'hello, good morning.': {
    en: 'Hello, good morning.',
    kn: 'ನಮಸ್ಕಾರ, ಶುಭೋದಯ.',
    hi: 'नमस्ते, सुप्रभात।',
    ta: 'வணக்கம், காலை வணக்கம்.',
    te: 'నమస్కారం, శుభోదయం.',
    mr: 'नमस्कार, शुभ सकाळ.'
  },
  'how are you doing?': {
    en: 'How are you doing?',
    kn: 'ನೀವು ಹೇಗೆ ಮಾಡುತ್ತಿದ್ದೀರಿ?',
    hi: 'आप कैसे हैं?',
    ta: 'நீங்கள் எப்படி இருக்கிறீர்கள்?',
    te: 'మీరు ఎలా ఉన్నారు?',
    mr: 'तुम्ही कसे आहात?'
  },
  'i need urgent help.': {
    en: 'I need urgent help.',
    kn: 'ನನಗೆ ತುರ್ತು ಸಹಾಯ ಬೇಕು.',
    hi: 'मुझे तुरंत मदद चाहिए।',
    ta: 'எனக்கு அவசர உதவி தேவை.',
    te: 'నాకు అత్యవసర సహాయం కావాలి.',
    mr: 'मला तातडीची मदत हवी आहे.'
  },
  'yes, i agree with you.': {
    en: 'Yes, I agree with you.',
    kn: 'ಹೌದು, ನಾನು ನಿಮ್ಮನ್ನು ಒಪ್ಪುತ್ತೇನೆ.',
    hi: 'हाँ, मैं आपसे सहमत हूँ।',
    ta: 'ஆம், நான் உங்களுடன் உடன்படுகிறேன்.',
    te: 'అవును, నేను మీతో ఏకీభవిస్తున్నాను.',
    mr: 'होय, मी तुमच्याशी सहमत आहे.'
  }
};

/**
 * Translates recognized ISL output text to target language ('en' | 'kn' | 'hi' | 'ta' | 'te' | 'mr').
 */
export function translateIslOutput(text, targetLanguage = 'en') {
  if (!text || typeof text !== 'string' || !text.trim()) {
    return text || '';
  }

  const lang = targetLanguage.toLowerCase();
  if (lang === 'en' || lang === 'english') {
    return text;
  }

  const normalized = text.trim().toLowerCase();

  // 1. Direct dictionary match
  if (mockOutputDictionary[normalized] && mockOutputDictionary[normalized][lang]) {
    return mockOutputDictionary[normalized][lang];
  }

  // 2. Try match without trailing punctuation
  const cleanPunct = normalized.replace(/[.?!,]+$/g, '').trim();
  if (mockOutputDictionary[cleanPunct] && mockOutputDictionary[cleanPunct][lang]) {
    const translated = mockOutputDictionary[cleanPunct][lang];
    const endsWithQuestion = text.trim().endsWith('?');
    const endsWithPeriod = text.trim().endsWith('.');
    if (endsWithQuestion) return translated.replace(/[.?!]+$/g, '') + '?';
    if (endsWithPeriod) return translated.replace(/[.?!]+$/g, '') + '.';
    return translated;
  }

  // 3. Match without any punctuation anywhere
  const stripped = normalized.replace(/[.?!,]/g, '').trim();
  if (mockOutputDictionary[stripped] && mockOutputDictionary[stripped][lang]) {
    const translated = mockOutputDictionary[stripped][lang];
    const endsWithQuestion = text.trim().endsWith('?');
    const endsWithPeriod = text.trim().endsWith('.');
    if (endsWithQuestion) return translated.replace(/[.?!]+$/g, '') + '?';
    if (endsWithPeriod) return translated.replace(/[.?!]+$/g, '') + '.';
    return translated;
  }

  // 4. Sentence phrase token translation fallback for compound sentences
  const phrases = text.split(/([.,?]+)/).filter(Boolean);
  if (phrases.length > 1) {
    let translatedSentence = '';
    for (let i = 0; i < phrases.length; i++) {
      const segment = phrases[i];
      const normSeg = segment.trim().toLowerCase().replace(/[.?!,]/g, '').trim();
      if (normSeg && mockOutputDictionary[normSeg] && mockOutputDictionary[normSeg][lang]) {
        const transSeg = mockOutputDictionary[normSeg][lang].replace(/[.?!]+$/g, '');
        translatedSentence += (translatedSentence && !translatedSentence.endsWith(' ') ? ' ' : '') + transSeg;
      } else {
        translatedSentence += segment;
      }
    }
    if (translatedSentence && translatedSentence !== text) {
      return translatedSentence;
    }
  }

  // Fallback: return original text if no match found
  return text;
}

/**
 * Architecture alias: translateRecognizedText(baseText, interfaceLanguage)
 * Directly translates recognized ISL text/sign into the active interfaceLanguage.
 */
export const translateRecognizedText = translateIslOutput;
