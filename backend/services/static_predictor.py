import math
import logging
from pathlib import Path
import cv2
import numpy as np
import tensorflow as tf
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input
from cvzone.HandTrackingModule import HandDetector

import config
from config import STATIC_TWO_HAND_LABELS
logger = logging.getLogger(__name__)

ALPHABET_LABELS = set(list("ABCDEFGHIJKLMNOPQRSTUVWXYZ"))


class StaticPredictor:
    def __init__(
        self,
        model_path: Path = config.STATIC_MODEL_PATH,
        labels_path: Path = config.STATIC_LABELS_PATH,
    ):
        self.model_path = Path(model_path)
        self.labels_path = Path(labels_path)
        self.model = None
        self.labels = []
        self.detector = None
        self._initialize()

    def _initialize(self):
        logger.info(f"Loading static sign model from: {self.model_path}")
        if not self.model_path.exists():
            raise FileNotFoundError(f"Static model file not found at: {self.model_path}")

        self.model = tf.keras.models.load_model(str(self.model_path))

        logger.info(f"Loading static sign labels from: {self.labels_path}")
        if not self.labels_path.exists():
            raise FileNotFoundError(f"Labels file not found at: {self.labels_path}")

        with open(self.labels_path, "r", encoding="utf-8") as f:
            self.labels = [
                line.strip().split(" ", 1)[1]
                for line in f
                if line.strip() and " " in line
            ]

        logger.info(f"Loaded {len(self.labels)} static sign labels.")

        self.detector = HandDetector(
            detectionCon=0.35,
            minTrackCon=0.35,
            maxHands=2,
        )

    def is_ready(self) -> bool:
        return self.model is not None and len(self.labels) > 0 and self.detector is not None

    def predict_from_image(self, img: np.ndarray) -> dict:
        """
        Mirrors the standalone test script exactly: findHands() draws on the image
        and the crop is taken from the DRAWN image.
        """
        if img is None or img.size == 0:
            raise ValueError("Input image is invalid or empty.")

        original = img.copy()                        # clean copy, used only by the fallback
        hands, img = self.detector.findHands(img)    # draw=True (default), same as test script

        if hands:
            if len(hands) == 2:
                x1, y1, w1, h1 = hands[0]["bbox"]
                x2, y2, w2, h2 = hands[1]["bbox"]
                x = min(x1, x2)
                y = min(y1, y2)
                w = max(x1 + w1, x2 + w2) - x
                h = max(y1 + h1, y2 + h2) - y
            else:
                x, y, w, h = hands[0]["bbox"]

            img_white = np.ones((config.STATIC_IMG_SIZE, config.STATIC_IMG_SIZE, 3), np.uint8) * 255

            y1 = max(0, y - config.STATIC_CROP_OFFSET)
            y2 = min(img.shape[0], y + h + config.STATIC_CROP_OFFSET)
            x1 = max(0, x - config.STATIC_CROP_OFFSET)
            x2 = min(img.shape[1], x + w + config.STATIC_CROP_OFFSET)

            img_crop = img[y1:y2, x1:x2]             # from the drawn image

            if img_crop.size != 0:
                aspect = h / w if w > 0 else 1.0

                if aspect > 1.0:
                    k = config.STATIC_IMG_SIZE / h
                    w_cal = math.ceil(k * w)
                    img_resize = cv2.resize(img_crop, (w_cal, config.STATIC_IMG_SIZE))
                    gap = math.ceil((config.STATIC_IMG_SIZE - w_cal) / 2)
                    if gap + w_cal <= config.STATIC_IMG_SIZE:
                        img_white[:, gap:gap + w_cal] = img_resize
                else:
                    k = config.STATIC_IMG_SIZE / w
                    h_cal = math.ceil(k * h)
                    img_resize = cv2.resize(img_crop, (config.STATIC_IMG_SIZE, h_cal))
                    gap = math.ceil((config.STATIC_IMG_SIZE - h_cal) / 2)
                    if gap + h_cal <= config.STATIC_IMG_SIZE:
                        img_white[gap:gap + h_cal, :] = img_resize

                #cv2.imwrite("debug_static.jpg", img_white)   # uncomment to inspect what the model receives

                img_resized = cv2.resize(img_white, config.STATIC_TARGET_SIZE)
                arr = preprocess_input(img_resized.astype(np.float32))
                preds = self.model.predict(np.expand_dims(arr, axis=0), verbose=0)[0]

                # Two-hand gating: with fewer than 2 hands, two-handed signs are not allowed
                needs_two_hands = False
                if len(hands) < 2:
                    top_label = self.labels[int(np.argmax(preds))]
                    if top_label in STATIC_TWO_HAND_LABELS:
                        return {
                            "prediction": "Show both hands",
                            "label": "Show both hands",
                            "confidence": 0.0,
                            "confidence_score": 0.0,
                            "hand_detected": True,
                            "is_letter": False,
                            "above_threshold": False,
                            "hands_detected": len(hands),
                            "needs_two_hands": True,
                        }
                    preds = preds.copy()
                    for i, lbl in enumerate(self.labels):
                        if lbl in STATIC_TWO_HAND_LABELS:
                            preds[i] = 0.0

                index = int(np.argmax(preds))
                raw_confidence = float(preds[index])
                label = self.labels[index]
                return {
                    "prediction": label,
                    "label": label,
                    "confidence": round(raw_confidence * 100.0, 2),
                    "confidence_score": round(raw_confidence, 4),
                    "hand_detected": True,
                    "is_letter": label in ALPHABET_LABELS,
                    "above_threshold": raw_confidence >= config.STATIC_CONFIDENCE_THRESHOLD,
                    "hands_detected": len(hands),
                    "needs_two_hands": needs_two_hands,
                }

        # Fallback (no hand found): uses the CLEAN original image
        img_resized = cv2.resize(original, config.STATIC_TARGET_SIZE)
        arr = preprocess_input(img_resized.astype(np.float32))
        preds = self.model.predict(np.expand_dims(arr, axis=0), verbose=0)[0]

        index = int(np.argmax(preds))
        raw_confidence = float(preds[index])
        label = self.labels[index]

        if raw_confidence >= 0.70:
            return {
                "prediction": label,
                "label": label,
                "confidence": round(raw_confidence * 100.0, 2),
                "confidence_score": round(raw_confidence, 4),
                "hand_detected": False,
                "is_letter": label in ALPHABET_LABELS,
                "above_threshold": raw_confidence >= config.STATIC_CONFIDENCE_THRESHOLD,
            }

        return {
            "prediction": "No Hand",
            "label": "No Hand",
            "confidence": 0.0,
            "confidence_score": 0.0,
            "hand_detected": False,
            "is_letter": False,
            "above_threshold": False,
        }

    def predict_from_bytes(self, image_bytes: bytes) -> dict:
        """
        Decodes raw image bytes (JPEG, PNG, WebP) and predicts the sign.
        """
        np_arr = np.frombuffer(image_bytes, np.uint8)
        img = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)

        if img is None:
            raise ValueError("Failed to decode image from provided bytes.")

        return self.predict_from_image(img)
