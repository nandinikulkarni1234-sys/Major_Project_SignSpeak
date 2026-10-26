import os
from pathlib import Path

# Base directory for backend
BACKEND_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BACKEND_DIR.parent
HAND_SIGN_DIR = PROJECT_ROOT / "HandSignDetection"

# Helper to find a file in candidate locations
def find_path(env_var: str, candidates: list[Path]) -> Path:
    if env_var in os.environ and Path(os.environ[env_var]).exists():
        return Path(os.environ[env_var])
    for p in candidates:
        if p.exists():
            return p
    # Fallback to primary candidate even if not existing yet (for clear error messages)
    return candidates[0]

# Model and resource paths
STATIC_MODEL_PATH = find_path(
    "STATIC_MODEL_PATH",
    [
        HAND_SIGN_DIR / "Model" / "keras_model.h5",
        BACKEND_DIR / "models" / "keras_model.h5",
        #HAND_SIGN_DIR / "Model1" / "keras_model.h5",
    ]
)

STATIC_LABELS_PATH = find_path(
    "STATIC_LABELS_PATH",
    [
        HAND_SIGN_DIR / "Model" / "labels.txt",
        BACKEND_DIR / "models" / "labels.txt",
        #HAND_SIGN_DIR / "Model1" / "labels.txt",
    ]
)

SENTENCE_MODEL_PATH = find_path(
    "SENTENCE_MODEL_PATH",
    [
        HAND_SIGN_DIR / "SentenceModel" / "sentence_lstm_model.keras",
        BACKEND_DIR / "models" / "sentence_lstm_model.keras",
    ]
)

SENTENCE_CLASSES_PATH = find_path(
    "SENTENCE_CLASSES_PATH",
    [
        HAND_SIGN_DIR / "SentenceModel" / "class_names.json",
        BACKEND_DIR / "models" / "class_names.json",
    ]
)

# Inference configurations matching training pipelines
STATIC_IMG_SIZE = 300
STATIC_TARGET_SIZE = (224, 224)
STATIC_CROP_OFFSET = 20
STATIC_CONFIDENCE_THRESHOLD = 0.75

SENTENCE_SEQUENCE_LENGTH = 30
SENTENCE_FEATURES = 126
SENTENCE_CONFIDENCE_THRESHOLD = 0.60
SENTENCE_MOTION_THRESHOLD = 0.02

# Labels that REQUIRE both hands, spelled exactly as in labels.txt
STATIC_TWO_HAND_LABELS = {"A", "B", "D", "E", "F", "G", "H", "J", "K", "P", "R", "S", "T", "W", "X", "Y", "Z", "Help", "Tell"}   # replace with your list
