/**
 * SignSpeak - Mock Data Layer
 * 
 * NOTE FOR BACKEND INTEGRATION:
 * This file contains mock data representing responses from:
 * 1. MobileNetV2 (Static sign recognition)
 * 2. MediaPipe Holistic & LSTM (Dynamic sign sequence recognition)
 * 3. Speech-to-Text & ISL mapping dictionary
 * 4. User recognition history records
 * 
 * Replace these structures with real API payloads when the backend is connected.
 */

export const mockSigns = [
  // Common Words
  {
    id: 'word-hello',
    name: 'Hello',
    category: 'Common Words',
    difficulty: 'Beginner',
    description: 'Open hand with palm facing outward, moving gently side to side near temple or shoulder.',
    handShape: 'Open Palm (Flat-B)',
    movement: 'Gentle wave motion outward from temple',
    tips: 'Maintain pleasant eye contact and neutral facial posture.',
    steps: [
      { step: 1, title: 'Hand Preparation', desc: 'Raise dominant hand to shoulder or temple height with fingers together.' },
      { step: 2, title: 'Orientation', desc: 'Palm faces outward toward the viewer.' },
      { step: 3, title: 'Execution', desc: 'Move the hand slightly outward to the right in a smooth welcoming gesture.' }
    ],
    symbol: '👋',
    illustrationType: 'wave'
  },
  {
    id: 'word-thankyou',
    name: 'Thank You',
    category: 'Common Words',
    difficulty: 'Beginner',
    description: 'Fingertips of dominant flat hand touch the chin or lips, then move forward and slightly down toward the recipient.',
    handShape: 'Flat hand, closed fingers',
    movement: 'Chin/lips forward toward person',
    tips: 'Nod slightly with a polite smile to express genuine gratitude.',
    steps: [
      { step: 1, title: 'Starting Position', desc: 'Place flat dominant hand fingertips gently against lower lip or chin.' },
      { step: 2, title: 'Forward Motion', desc: 'Move hand gracefully forward toward the other person.' },
      { step: 3, title: 'Completion', desc: 'Open palm facing slightly upward as a sign of respect.' }
    ],
    symbol: '🙏',
    illustrationType: 'chin-forward'
  },
  {
    id: 'word-help',
    name: 'Help',
    category: 'Common Words',
    difficulty: 'Intermediate',
    description: 'Closed fist with thumb up (A-hand) placed on top of flat non-dominant palm, both moving upward together.',
    handShape: 'Thumbs-up fist over flat palm',
    movement: 'Upward lifting motion together',
    tips: 'Upward lift symbolizes lifting or assisting someone.',
    steps: [
      { step: 1, title: 'Base Hand', desc: 'Extend non-dominant hand flat, palm facing upward.' },
      { step: 2, title: 'Support Hand', desc: 'Rest dominant fist (thumbs up) firmly upon base palm.' },
      { step: 3, title: 'Lifting Motion', desc: 'Lift both hands together upward toward recipient.' }
    ],
    symbol: '🤝',
    illustrationType: 'lift'
  },
  {
    id: 'word-yes',
    name: 'Yes',
    category: 'Common Words',
    difficulty: 'Beginner',
    description: 'Fist nodding up and down from the wrist, mimicking a head nod.',
    handShape: 'Closed fist (S-hand)',
    movement: 'Wrist flexion up and down',
    tips: 'A single firm downward bend is standard in Indian Sign Language.',
    steps: [
      { step: 1, title: 'Hand Form', desc: 'Form a closed fist at chest level, knuckles forward.' },
      { step: 2, title: 'Wrist Flex', desc: 'Bend wrist downward twice rhythmically like nodding.' },
      { step: 3, title: 'Affirmation', desc: 'Coordinate with a subtle head nod.' }
    ],
    symbol: '✅',
    illustrationType: 'fist-nod'
  },
  {
    id: 'word-no',
    name: 'No',
    category: 'Common Words',
    difficulty: 'Beginner',
    description: 'Index and middle finger snap down onto the thumb repeatedly, or side-to-side index shake.',
    handShape: 'Index, middle, and thumb',
    movement: 'Quick snapping closure',
    tips: 'Keep facial expression firm or shake head slightly.',
    steps: [
      { step: 1, title: 'Initial Stance', desc: 'Extend thumb, index, and middle fingers outward.' },
      { step: 2, title: 'Closure', desc: 'Snap index and middle finger down onto the thumb tip.' },
      { step: 3, title: 'Repetition', desc: 'Perform twice for clear communication.' }
    ],
    symbol: '❌',
    illustrationType: 'pinch-snap'
  },
  {
    id: 'word-goodmorning',
    name: 'Good Morning',
    category: 'Common Words',
    difficulty: 'Intermediate',
    description: 'Two-part compound sign: "Good" (chin to flat palm) followed by "Morning" (sun rising gesture).',
    handShape: 'Flat hand transitioning to rising arc',
    movement: 'Compound sign: Chin contact + rising sun movement',
    tips: 'Ensure smooth transition between the good sign and rising sun arc.',
    steps: [
      { step: 1, title: 'Sign GOOD', desc: 'Fingertips touch chin and move down onto non-dominant palm.' },
      { step: 2, title: 'Sign MORNING', desc: 'Dominant hand rises up under non-dominant arm simulating sunrise.' },
      { step: 3, title: 'Finish', desc: 'Hold open palm high with bright expression.' }
    ],
    symbol: '🌅',
    illustrationType: 'compound-morning'
  },
  {
    id: 'word-please',
    name: 'Please',
    category: 'Common Words',
    difficulty: 'Beginner',
    description: 'Flat open palm rubbing clockwise in circles over the center of the chest.',
    handShape: 'Flat open palm (B-hand)',
    movement: 'Circular rubbing over heart/chest',
    tips: 'Signifies heartfelt sincerity and politeness.',
    steps: [
      { step: 1, title: 'Placement', desc: 'Place flat right palm over the center of your chest.' },
      { step: 2, title: 'Motion', desc: 'Rub in 2-3 gentle clockwise circles.' },
      { step: 3, title: 'Expression', desc: 'Accompany with an earnest facial expression.' }
    ],
    symbol: '🤲',
    illustrationType: 'chest-circle'
  },
  {
    id: 'word-water',
    name: 'Water',
    category: 'Common Words',
    difficulty: 'Beginner',
    description: 'W-hand shape (three middle fingers extended) tapping index finger against lower lip twice.',
    handShape: 'W-hand (three middle fingers upright)',
    movement: 'Double tap at corner of lips',
    tips: 'Essential daily sign in both ISL and international variants.',
    steps: [
      { step: 1, title: 'Hand Shape', desc: 'Form the letter W with index, middle, and ring fingers up.' },
      { step: 2, title: 'Positioning', desc: 'Bring index finger side toward lower lip.' },
      { step: 3, title: 'Tap', desc: 'Tap chin or lip softly two times.' }
    ],
    symbol: '💧',
    illustrationType: 'w-tap'
  },

  // Alphabets
  {
    id: 'alpha-a',
    name: 'Letter A',
    category: 'Alphabets',
    difficulty: 'Beginner',
    description: 'Closed fist with the thumb resting alongside the curled index finger pointing upward.',
    handShape: 'Fist with upright resting thumb',
    movement: 'Stationary hold at shoulder level',
    tips: 'Ensure thumb stays on the outside of fingers, not tucked inside.',
    steps: [
      { step: 1, title: 'Curl Fingers', desc: 'Curl all four fingers into a tight palm fist.' },
      { step: 2, title: 'Position Thumb', desc: 'Rest straight thumb against the side of index finger.' },
      { step: 3, title: 'Display', desc: 'Face knuckles forward at mid-chest height.' }
    ],
    symbol: '🅰️',
    illustrationType: 'fist'
  },
  {
    id: 'alpha-b',
    name: 'Letter B',
    category: 'Alphabets',
    difficulty: 'Beginner',
    description: 'Four upright fingers held together with thumb folded across the inner palm.',
    handShape: 'Flat 4 fingers upright, thumb folded',
    movement: 'Stationary display',
    tips: 'Keep four fingers firmly pressed together and straight.',
    steps: [
      { step: 1, title: 'Straight Fingers', desc: 'Extend four fingers straight upward.' },
      { step: 2, title: 'Fold Thumb', desc: 'Cross thumb inward over the lower palm.' },
      { step: 3, title: 'Face Front', desc: 'Palm faces directly toward viewer.' }
    ],
    symbol: '🅱️',
    illustrationType: 'flat-open'
  },
  {
    id: 'alpha-c',
    name: 'Letter C',
    category: 'Alphabets',
    difficulty: 'Beginner',
    description: 'Curved fingers and thumb forming a half-circle resembling the letter C.',
    handShape: 'Cupped half circle (C-shape)',
    movement: 'Stationary side view',
    tips: 'Rotate slightly so the silhouette of "C" is visible.',
    steps: [
      { step: 1, title: 'Curve Hand', desc: 'Curve all fingers together in a smooth arc.' },
      { step: 2, title: 'Oppose Thumb', desc: 'Curve thumb below fingers to complete the arch.' },
      { step: 3, title: 'Align', desc: 'Present sideways to camera.' }
    ],
    symbol: '©️',
    illustrationType: 'c-shape'
  },
  {
    id: 'alpha-d',
    name: 'Letter D',
    category: 'Alphabets',
    difficulty: 'Beginner',
    description: 'Index finger pointing straight up, while thumb and remaining three fingers touch tips to form a circle.',
    handShape: 'Index straight up, 3 fingers on thumb',
    movement: 'Stationary upright',
    tips: 'Keep index finger perfectly straight.',
    steps: [
      { step: 1, title: 'Raise Index', desc: 'Point index finger straight up toward ceiling.' },
      { step: 2, title: 'Form Circle', desc: 'Touch tips of thumb, middle, ring, and pinky together.' },
      { step: 3, title: 'Hold Steady', desc: 'Hold at chest height facing forward.' }
    ],
    symbol: '🅳',
    illustrationType: 'd-shape'
  },
  {
    id: 'alpha-e',
    name: 'Letter E',
    category: 'Alphabets',
    difficulty: 'Beginner',
    description: 'All four fingertips curled tightly inward touching the top edge of the tucked thumb.',
    handShape: 'Clawed curled fingertips on tucked thumb',
    movement: 'Stationary',
    tips: 'Thumb should rest underneath curled fingernails.',
    steps: [
      { step: 1, title: 'Tuck Thumb', desc: 'Fold thumb across the middle palm.' },
      { step: 2, title: 'Curl Tips', desc: 'Bend all 4 fingertips down onto top of thumb.' },
      { step: 3, title: 'Face Front', desc: 'Show curled knuckles clearly to the camera.' }
    ],
    symbol: '🅴',
    illustrationType: 'e-shape'
  },

  // Numbers
  {
    id: 'num-1',
    name: 'Number 1',
    category: 'Numbers',
    difficulty: 'Beginner',
    description: 'Index finger extended upright, other fingers closed by thumb.',
    handShape: 'Single index upright',
    movement: 'Stationary hold',
    tips: 'Back of hand or palm can face front depending on regional ISL dialect.',
    steps: [
      { step: 1, title: 'Form Fist', desc: 'Hold hand in gentle fist.' },
      { step: 2, title: 'Extend 1', desc: 'Raise index finger vertical.' },
      { step: 3, title: 'Present', desc: 'Keep steady at chest level.' }
    ],
    symbol: '1️⃣',
    illustrationType: 'one'
  },
  {
    id: 'num-2',
    name: 'Number 2',
    category: 'Numbers',
    difficulty: 'Beginner',
    description: 'Index and middle fingers extended upward in a V-shape, thumb holding ring and pinky.',
    handShape: 'V-sign upright',
    movement: 'Stationary hold',
    tips: 'Separate index and middle slightly.',
    steps: [
      { step: 1, title: 'Raise Two', desc: 'Extend index and middle fingers together.' },
      { step: 2, title: 'Secure Rest', desc: 'Lock ring finger and pinky with thumb.' },
      { step: 3, title: 'Present', desc: 'Face palm outward.' }
    ],
    symbol: '2️⃣',
    illustrationType: 'two'
  },
  {
    id: 'num-5',
    name: 'Number 5',
    category: 'Numbers',
    difficulty: 'Beginner',
    description: 'All five fingers spread wide apart, palm facing front.',
    handShape: 'Open 5 spread hand',
    movement: 'Stationary or slight flutter',
    tips: 'Keep fingers evenly spaced for landmark detection clarity.',
    steps: [
      { step: 1, title: 'Open Hand', desc: 'Open full hand facing viewer.' },
      { step: 2, title: 'Spread', desc: 'Spread all 5 digits wide.' },
      { step: 3, title: 'Hold Steady', desc: 'Hold at chest level.' }
    ],
    symbol: '5️⃣',
    illustrationType: 'five'
  },

  // Common Sentences
  {
    id: 'sent-howareyou',
    name: 'How are you?',
    category: 'Common Sentences',
    difficulty: 'Intermediate',
    description: 'Two curved hands knuckle-to-knuckle rolling outward to open palms, followed by pointing toward person.',
    handShape: 'Curved hands rolling outward to you-point',
    movement: 'Chest arc outward + forward index point',
    tips: 'Raise eyebrows slightly for question intonation.',
    steps: [
      { step: 1, title: 'Sign HOW', desc: 'Roll back of curved fingers outward from chest.' },
      { step: 2, title: 'Sign YOU', desc: 'Point index finger clearly toward the conversational partner.' },
      { step: 3, title: 'Expression', desc: 'Tilting head forward with inquisitive gaze.' }
    ],
    symbol: '❓',
    illustrationType: 'question'
  },
  {
    id: 'sent-nice-to-meet',
    name: 'Nice to meet you',
    category: 'Common Sentences',
    difficulty: 'Intermediate',
    description: 'Non-dominant flat palm swiped smoothly by dominant flat palm ("Nice"), then two index fingers meeting ("Meet").',
    handShape: 'Flat swipe followed by meeting index fingers',
    movement: 'Horizontal slide + meeting fingers',
    tips: 'Two index fingers meeting represent two people coming together.',
    steps: [
      { step: 1, title: 'Sign NICE', desc: 'Slide dominant right palm smoothly over left palm.' },
      { step: 2, title: 'Sign MEET', desc: 'Bring both upright index fingers toward each other until knuckles touch.' },
      { step: 3, title: 'Point YOU', desc: 'Point forward politely.' }
    ],
    symbol: '🤝',
    illustrationType: 'meet'
  },
  {
    id: 'sent-need-help',
    name: 'I need help',
    category: 'Common Sentences',
    difficulty: 'Intermediate',
    description: 'Point to self (I), followed by bent index fingers pulling down (Need), finished with fist lifted on palm (Help).',
    handShape: 'Self-point + hooked need + lift help',
    movement: 'Multi-part dynamic gesture sequence',
    tips: 'Conveys urgency when performed quickly.',
    steps: [
      { step: 1, title: 'Self Reference', desc: 'Touch center of chest with index finger.' },
      { step: 2, title: 'Need Gesture', desc: 'Bend index fingers downward sharply.' },
      { step: 3, title: 'Help Sign', desc: 'Place fist on flat palm and lift upward.' }
    ],
    symbol: '🆘',
    illustrationType: 'need-help'
  }
];

export const mockRecognitionSamples = [
  {
    sign: 'Hello',
    text: 'Hello',
    confidence: 0.96,
    mode: 'static',
    model: 'MobileNetV2 (ISL-Custom Weights)',
    timestamp: 'Just now',
    featuresDetected: ['Shoulder-level elevation', 'Open B-Hand', 'Lateral Oscillations']
  },
  {
    sign: 'Thank you',
    text: 'Thank you',
    confidence: 0.94,
    mode: 'static',
    model: 'MobileNetV2 (ISL-Custom Weights)',
    timestamp: '1 min ago',
    featuresDetected: ['Hand Palm Facing Inward', 'Chin Contact Point', 'Smooth Forward Vector']
  },
  {
    sign: 'How are you?',
    text: 'How are you?',
    confidence: 0.89,
    mode: 'dynamic',
    model: 'LSTM (60-Frame MediaPipe Sequence)',
    timestamp: '2 mins ago',
    featuresDetected: ['Rolling Arc Keypoints', 'Forward Point Transition', 'Head Tilt Landmark']
  },
  {
    sign: 'Help',
    text: 'Help',
    confidence: 0.91,
    mode: 'static',
    model: 'MobileNetV2 (ISL-Custom Weights)',
    timestamp: '5 mins ago',
    featuresDetected: ['Dual Hand Base', 'Vertical Lift Momentum']
  },
  {
    sign: 'Good morning',
    text: 'Good morning',
    confidence: 0.88,
    mode: 'dynamic',
    model: 'LSTM (60-Frame MediaPipe Sequence)',
    timestamp: '10 mins ago',
    featuresDetected: ['Compound Two-Stage Gesture', 'Sunrise Arc Elevation']
  },
  {
    sign: 'Yes',
    text: 'Yes',
    confidence: 0.95,
    mode: 'static',
    model: 'MobileNetV2',
    timestamp: '15 mins ago',
    featuresDetected: ['S-Hand Shape', 'Rhythmic Vertical Wrist Motion']
  }
];

export const mockInitialHistory = [
  {
    id: 'hist-1',
    group: 'Today',
    time: '09:42 AM',
    sign: 'Thank You',
    recognizedText: 'Thank you for your assistance.',
    confidence: 0.92,
    mode: 'Static Sign',
    model: 'MobileNetV2',
    audioDuration: '1.8s'
  },
  {
    id: 'hist-2',
    group: 'Today',
    time: '09:35 AM',
    sign: 'How are you?',
    recognizedText: 'How are you feeling today?',
    confidence: 0.87,
    mode: 'Dynamic / Sentence',
    model: 'LSTM + MediaPipe',
    audioDuration: '2.1s'
  },
  {
    id: 'hist-3',
    group: 'Today',
    time: '09:15 AM',
    sign: 'Good Morning',
    recognizedText: 'Good morning everyone.',
    confidence: 0.91,
    mode: 'Dynamic / Sentence',
    model: 'LSTM + MediaPipe',
    audioDuration: '2.0s'
  },
  {
    id: 'hist-4',
    group: 'Yesterday',
    time: '05:20 PM',
    sign: 'Hello',
    recognizedText: 'Hello, pleased to meet you.',
    confidence: 0.95,
    mode: 'Static Sign',
    model: 'MobileNetV2',
    audioDuration: '1.5s'
  },
  {
    id: 'hist-5',
    group: 'Yesterday',
    time: '04:45 PM',
    sign: 'Water',
    recognizedText: 'Can I have some water please?',
    confidence: 0.89,
    mode: 'Static Sign',
    model: 'MobileNetV2',
    audioDuration: '2.2s'
  },
  {
    id: 'hist-6',
    group: 'Yesterday',
    time: '02:10 PM',
    sign: 'Help',
    recognizedText: 'I need some help here.',
    confidence: 0.93,
    mode: 'Static Sign',
    model: 'MobileNetV2',
    audioDuration: '1.9s'
  }
];

export const mockSpeechSuggestions = [
  { text: 'Thank you for helping me.', signName: 'Thank You', duration: '2.4s' },
  { text: 'Hello, good morning.', signName: 'Good Morning', duration: '1.9s' },
  { text: 'How are you doing?', signName: 'How are you?', duration: '2.1s' },
  { text: 'I need urgent help.', signName: 'Help', duration: '1.7s' },
  { text: 'Yes, I agree with you.', signName: 'Yes', duration: '1.5s' }
];

export const projectMeta = {
  name: 'SignSpeak',
  fullName: 'Real-Time Indian Sign Language Recognition and Two-Way Communication System',
  version: '1.0.0 (Release Candidate UI)',
  department: 'Accessibility & Assistive Technology',
  purpose: 'Accessible Two-Way Indian Sign Language Communication Application',
  backendHooks: {
    mobileNetV2Url: 'http://localhost:8000/api/predict-static',
    lstmSequenceUrl: 'http://localhost:8000/api/predict-dynamic',
    speechToTextUrl: 'http://localhost:8000/api/speech-to-text',
    textToSpeechUrl: 'http://localhost:8000/api/text-to-speech',
    islDictionaryUrl: 'http://localhost:8000/api/isl-catalog'
  }
};
