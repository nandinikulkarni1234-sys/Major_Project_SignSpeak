# SignSpeak – Indian Sign Language (ISL) Recognition System

SignSpeak is an assistive communication platform bridging the gap between the deaf/hard-of-hearing community and the hearing world through bidirectional Indian Sign Language (ISL) interpretation.

The system combines a modern, interactive **React + Vite** frontend with a high-performance **FastAPI** backend powered by deep learning models for both static hand gestures and continuous sign language sentences.

---

## Key Features

1. **Static ISL Sign Recognition**:
   - Classifies 45+ static ISL alphabets (A–Z), numbers (1–9), and frequent signs (*Help*, *Fine*, *Nice*, *No*, *Yes*, *Pain*, etc.).
   - Utilizes a fine-tuned MobileNetV2 architecture with real-time hand detection and bounding-box normalization.

2. **Continuous ISL Sentence Recognition**:
   - Recognizes multi-word ISL sentences and phrases using 126-dimensional MediaPipe landmark extraction (pose, left hand, right hand).
   - Sequences of 30 frames are classified through a bidirectional LSTM model.

3. **Speech-to-ISL & Text-to-ISL**:
   - Real-time speech input captured via microphone and transcribed into corresponding ISL video demonstrations.
   - Multilingual translation support across English, Hindi, Marathi, Telugu, Tamil, and Kannada.

4. **Modern Responsive UI**:
   - Built with React, Vite, and Tailwind CSS.
   - Features real-time webcam feedback, confidence scoring, sentence history, and interactive controls.

---

## Project Structure

```text
SignSpeak_Major_Project/
├── Major Project/             # Active React + Vite Frontend
│   ├── src/
│   │   ├── components/        # Navbar, Sidebar, Camera, Panels, AudioToast
│   │   ├── pages/             # Home, StaticRecognition, ContinuousRecognition, SpeechToIsl, Settings
│   │   ├── services/          # API services & translation layer
│   │   └── i18n/              # Multilingual translations
│   ├── public/                # Static assets and ISL video clips
│   ├── package.json           # Frontend dependencies
│   ├── vite.config.js         # Vite configuration with /api backend proxy
│   └── .env.example           # Frontend environment configuration template
│
├── backend/                   # FastAPI Python Backend
│   ├── models/                # Pre-trained deep learning models & labels
│   │   ├── keras_model.h5     # Static sign recognition model (~24.5 MB)
│   │   ├── labels.txt         # Class label mappings (45 classes)
│   │   ├── sentence_lstm_model.keras  # Continuous sentence LSTM model (~2.2 MB)
│   │   └── class_names.json   # 32 sentence class names
│   ├── services/              # ML inference services (static & sentence predictors)
│   ├── config.py              # Configuration & model path resolution
│   ├── main.py                # FastAPI endpoints & CORS setup
│   ├── requirements.txt       # Python backend dependencies
│   └── .env.example           # Backend environment configuration template
│
└── HandSignDetection/         # Data collection & model training pipelines
    ├── Model/                 # Static model training resources
    ├── SentenceModel/         # Sentence LSTM training resources
    └── *.py                   # Training, landmark extraction, and evaluation scripts
```

---

## Prerequisites

- **Node.js**: v18.0.0 or higher
- **Python**: v3.10 or v3.11 recommended
- **Git**

---

## Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/nandinikulkarni1234-sys/Major_Project_SignSpeak.git
cd Major_Project_SignSpeak
```

### 2. Backend Setup (FastAPI)
```bash
# Navigate to backend directory
cd backend

# Create and activate a Python virtual environment
python -m venv .venv

# Windows:
.venv\Scripts\activate
# Linux/macOS:
# source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the FastAPI server
uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```
The backend API will be available at `http://127.0.0.1:8000` (API documentation at `http://127.0.0.1:8000/docs`).

### 3. Frontend Setup (React + Vite)
In a new terminal window:
```bash
# Navigate to frontend directory
cd "Major Project"

# Copy environment template if needed
cp .env.example .env

# Install npm packages
npm install

# Start the Vite development server
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

---

## Machine Learning Models

The trained model artifacts are included directly in `backend/models/`:
- **`keras_model.h5`** (`24.5 MB`): MobileNetV2 model for static ISL recognition.
- **`labels.txt`**: Alphabet and word class mappings for static signs.
- **`sentence_lstm_model.keras`** (`2.17 MB`): MediaPipe Holistic landmarks + LSTM model for continuous sentence recognition.
- **`class_names.json`**: Sentence class list.

Both models fit within standard GitHub file limits and are loaded automatically upon backend initialization.

---

## License

This project is developed as part of the SignSpeak Major Project.
