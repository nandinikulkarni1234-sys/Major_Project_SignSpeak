import json
import logging
import os
import tempfile
import time
from pathlib import Path
import cv2
import numpy as np
import mediapipe as mp
import tensorflow as tf

from config import (
    SENTENCE_MODEL_PATH,
    SENTENCE_CLASSES_PATH,
    SENTENCE_SEQUENCE_LENGTH,
    SENTENCE_FEATURES,
    SENTENCE_CONFIDENCE_THRESHOLD,
    SENTENCE_MOTION_THRESHOLD,
)

logger = logging.getLogger(__name__)


def normalize_hand(landmarks_21x3: np.ndarray) -> np.ndarray:
    """
    Make landmarks relative to the wrist (landmark 0) and scale-invariant.
    Identical to Extractlandmarks.py and test_sentence_webcam.py.
    """
    if np.all(landmarks_21x3 == 0):
        return landmarks_21x3

    wrist = landmarks_21x3[0].copy()
    relative = landmarks_21x3 - wrist

    scale = np.max(np.linalg.norm(relative, axis=1))
    if scale > 1e-6:
        relative = relative / scale

    return relative


def trim_static_frames(frames_landmarks: list | np.ndarray, motion_threshold: float = SENTENCE_MOTION_THRESHOLD) -> np.ndarray:
    """
    Drop leading/trailing frames with near-zero movement between them.
    Identical to Extractlandmarks.py and test_sentence_webcam.py.
    """
    frames_landmarks = np.array(frames_landmarks)
    if len(frames_landmarks) < 3:
        return frames_landmarks

    diffs = np.linalg.norm(np.diff(frames_landmarks, axis=0), axis=1)
    active = np.where(diffs > motion_threshold)[0]

    if len(active) == 0:
        return frames_landmarks

    start, end = active[0], active[-1] + 2
    return frames_landmarks[start:end]


def resample_sequence(frames_landmarks: list | np.ndarray, sequence_length: int = SENTENCE_SEQUENCE_LENGTH) -> np.ndarray:
    """
    Evenly resample variable-length landmarks to fixed sequence length.
    Identical to Extractlandmarks.py and test_sentence_webcam.py.
    """
    frames_landmarks = np.array(frames_landmarks)

    if len(frames_landmarks) == 0:
        return np.zeros((sequence_length, SENTENCE_FEATURES), dtype=np.float32)

    if len(frames_landmarks) >= sequence_length:
        idx = np.linspace(0, len(frames_landmarks) - 1, sequence_length).astype(int)
        return frames_landmarks[idx]
    else:
        pad_len = sequence_length - len(frames_landmarks)
        pad = np.zeros((pad_len, SENTENCE_FEATURES), dtype=np.float32)
        return np.vstack([frames_landmarks, pad])


class SentencePredictor:
    def __init__(
        self,
        model_path: Path = SENTENCE_MODEL_PATH,
        classes_path: Path = SENTENCE_CLASSES_PATH,
    ):
        self.model_path = Path(model_path)
        self.classes_path = Path(classes_path)
        self.model = None
        self.class_names = []
        self.mp_hands = mp.solutions.hands
        self.hands = None
        self._initialize()

    def _initialize(self):
        logger.info(f"Loading sentence LSTM model from: {self.model_path}")
        if not self.model_path.exists():
            raise FileNotFoundError(f"Sentence model file not found at: {self.model_path}")

        self.model = tf.keras.models.load_model(str(self.model_path))

        logger.info(f"Loading sentence classes from: {self.classes_path}")
        if not self.classes_path.exists():
            raise FileNotFoundError(f"Class names file not found at: {self.classes_path}")

        with open(self.classes_path, "r", encoding="utf-8") as f:
            self.class_names = json.load(f)

        logger.info(f"SENTENCE MODEL PATH IN USE: {self.model_path.resolve()}")
        logger.info(f"SENTENCE CLASSES PATH IN USE: {self.classes_path.resolve()}")

        logger.info(f"Loaded {len(self.class_names)} sentence classes: {self.class_names}")

        self.hands = self.mp_hands.Hands(
            static_image_mode=False,
            max_num_hands=2,
            min_detection_confidence=0.5,
            min_tracking_confidence=0.5,
        )

    def is_ready(self) -> bool:
        return self.model is not None and len(self.class_names) > 0 and self.hands is not None

    def extract_landmarks_from_frame(self, frame: np.ndarray) -> tuple[np.ndarray, bool]:
        """
        Extracts 126-dimensional landmarks (2 hands x 21 landmarks x 3 coords)
        from a raw, unflipped BGR frame.
        """
        rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        results = self.hands.process(rgb)

        two_hand_landmarks = np.zeros((2, 21, 3), dtype=np.float32)
        hand_found = False

        if results.multi_hand_landmarks:
            hand_found = True
            for i, hand_landmarks in enumerate(results.multi_hand_landmarks[:2]):
                for j, lm in enumerate(hand_landmarks.landmark):
                    two_hand_landmarks[i, j] = [lm.x, lm.y, lm.z]
                two_hand_landmarks[i] = normalize_hand(two_hand_landmarks[i])

        return two_hand_landmarks.flatten(), hand_found

    def predict_from_video_file(self, video_path: str | Path) -> dict:
        """
        Reads a video file, extracts landmarks from EVERY frame using MediaPipe
        (same as training), trims static frames, resamples to 30 frames,
        and runs the LSTM model.
        """
        start_time = time.perf_counter()

        cap = cv2.VideoCapture(str(video_path))
        if not cap.isOpened():
            raise ValueError(f"Could not open video file: {video_path}")

        raw_frames = []
        while True:
            ret, frame = cap.read()
            if not ret or frame is None:
                break
            raw_frames.append(frame)

        cap.release()

        total_raw_frames = len(raw_frames)
        if total_raw_frames == 0:
            raise ValueError("No frames could be read from video.")

        # Process every frame, exactly like training (no subsampling).
        sampled_frames = raw_frames

        frames_landmarks = []
        any_hand_found = False

        for frame in sampled_frames:
            landmarks, hand_found = self.extract_landmarks_from_frame(frame)
            if hand_found:
                any_hand_found = True
            frames_landmarks.append(landmarks)

        processing_time_ms = round((time.perf_counter() - start_time) * 1000, 2)

        if not any_hand_found:
            return {
                "prediction": "No_Gesture",
                "label": "No_Gesture",
                "formatted": "No Gesture",
                "confidence": 0.0,
                "confidence_score": 0.0,
                "hand_detected": False,
                "above_threshold": False,
                "total_frames": total_raw_frames,
                "sampled_frames": len(sampled_frames),
                "processing_time_ms": processing_time_ms,
            }

        trimmed = trim_static_frames(frames_landmarks, motion_threshold=SENTENCE_MOTION_THRESHOLD)
        sequence = resample_sequence(trimmed, sequence_length=SENTENCE_SEQUENCE_LENGTH)
        input_data = np.expand_dims(sequence, axis=0)  # Shape: (1, 30, 126)

        preds = self.model.predict(input_data, verbose=0)[0]
        index = int(np.argmax(preds))
        raw_confidence = float(preds[index])
        confidence_pct = round(raw_confidence * 100.0, 2)
        raw_label = self.class_names[index]
        formatted_label = raw_label.replace("_", " ")

        above_threshold = raw_confidence >= SENTENCE_CONFIDENCE_THRESHOLD

        return {
            "prediction": raw_label,
            "label": raw_label,
            "formatted": formatted_label,
            "confidence": confidence_pct,
            "confidence_score": round(raw_confidence, 4),
            "hand_detected": True,
            "above_threshold": above_threshold,
            "total_frames": total_raw_frames,
            "sampled_frames": len(sampled_frames),
            "trimmed_frames": len(trimmed),
            "processing_time_ms": processing_time_ms,
        }

    def predict_from_video_bytes(self, video_bytes: bytes, filename_hint: str = "video.webm") -> dict:
        """
        Saves raw video bytes to a temporary file, processes it, and cleans up.
        """
        suffix = Path(filename_hint).suffix or ".webm"
        # Fallback to .mp4 or .webm if missing
        if suffix not in [".webm", ".mp4", ".avi", ".mov", ".mkv"]:
            suffix = ".webm"

        with tempfile.NamedTemporaryFile(suffix=suffix, delete=False) as temp_file:
            temp_path = temp_file.name
            temp_file.write(video_bytes)

        try:
            return self.predict_from_video_file(temp_path)
        finally:
            if os.path.exists(temp_path):
                try:
                    os.remove(temp_path)
                except Exception as e:
                    logger.warning(f"Could not remove temporary video file {temp_path}: {e}")