import cv2
import numpy as np
import mediapipe as mp
import json
import tensorflow as tf
import time

# ============================================================
# CONFIGURATION - must match extract_landmarks.py / recording
# ============================================================

MODEL_PATH = "SentenceModel/sentence_lstm_model.keras"
CLASS_NAMES_PATH = "SentenceModel/class_names.json"

SEQUENCE_LENGTH = 30       # must match training
CAPTURE_DURATION = 5.0     # FIXED: now matches CLIP_DURATION in datacollection.py
CONFIDENCE_THRESHOLD = 0.60
MOTION_THRESHOLD = 0.02    # must match extract_landmarks.py

# ============================================================
# LOAD MODEL
# ============================================================

print("Loading sentence model...")
model = tf.keras.models.load_model(MODEL_PATH)

with open(CLASS_NAMES_PATH, "r") as f:
    class_names = json.load(f)

print("Classes:", class_names)

# ============================================================
# MEDIAPIPE
# ============================================================

mp_hands = mp.solutions.hands
mp_draw = mp.solutions.drawing_utils

hands = mp_hands.Hands(
    static_image_mode=False,
    max_num_hands=2,
    min_detection_confidence=0.5,
    min_tracking_confidence=0.5
)


def normalize_hand(landmarks_21x3):
    """MUST be identical to the version in extract_landmarks.py.
    Makes landmarks relative to the wrist and scale-invariant."""
    if np.all(landmarks_21x3 == 0):
        return landmarks_21x3

    wrist = landmarks_21x3[0].copy()
    relative = landmarks_21x3 - wrist

    scale = np.max(np.linalg.norm(relative, axis=1))
    if scale > 1e-6:
        relative = relative / scale

    return relative


def extract_landmarks(frame):
    """frame must be RAW (unflipped) - same as extract_landmarks.py used on training clips."""
    rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    results = hands.process(rgb)

    landmarks = np.zeros((2, 21, 3), dtype=np.float32)
    hand_found = False

    if results.multi_hand_landmarks:
        hand_found = True
        for i, hand_landmarks in enumerate(results.multi_hand_landmarks[:2]):
            for j, lm in enumerate(hand_landmarks.landmark):
                landmarks[i, j] = [lm.x, lm.y, lm.z]
            landmarks[i] = normalize_hand(landmarks[i])

    return landmarks.flatten(), hand_found, results


def trim_static_frames(frames_landmarks, motion_threshold=MOTION_THRESHOLD):
    """MUST be identical to the version in extract_landmarks.py.
    Drop leading/trailing near-zero-motion frames."""
    frames_landmarks = np.array(frames_landmarks)
    if len(frames_landmarks) < 3:
        return frames_landmarks

    diffs = np.linalg.norm(np.diff(frames_landmarks, axis=0), axis=1)
    active = np.where(diffs > motion_threshold)[0]

    if len(active) == 0:
        return frames_landmarks

    start, end = active[0], active[-1] + 2
    return frames_landmarks[start:end]


def resample_sequence(frames_landmarks, sequence_length):
    """Identical logic to extract_landmarks.py - keep both files in sync."""
    frames_landmarks = np.array(frames_landmarks)

    if len(frames_landmarks) == 0:
        return np.zeros((sequence_length, 126), dtype=np.float32)

    if len(frames_landmarks) >= sequence_length:
        idx = np.linspace(0, len(frames_landmarks) - 1, sequence_length).astype(int)
        return frames_landmarks[idx]
    else:
        pad_len = sequence_length - len(frames_landmarks)
        pad = np.zeros((pad_len, 126), dtype=np.float32)
        return np.vstack([frames_landmarks, pad])


# ============================================================
# CAMERA
# ============================================================

cap = cv2.VideoCapture(0)
if not cap.isOpened():
    print("ERROR: Cannot open webcam.")
    exit()

print("Webcam started.")
print("Show your hand to begin a capture window, hold the sentence gesture.")
print("Press Q to quit.")

# ============================================================
# STATE
# ============================================================

STATE_IDLE = "idle"
STATE_CAPTURING = "capturing"
STATE_RESULT = "result"

RESULT_DISPLAY_TIME = 2.5

state = STATE_IDLE
capture_start_time = None
result_start_time = None
raw_frames_buffer = []

prediction_text = "Show your hand to start"
confidence = 0.0

# ============================================================
# MAIN LOOP
# ============================================================

while True:
    ret, frame = cap.read()
    if not ret:
        print("ERROR: Cannot read webcam frame.")
        break

    landmarks, hand_found, results = extract_landmarks(frame)

    if results.multi_hand_landmarks:
        for hand_landmarks in results.multi_hand_landmarks:
            mp_draw.draw_landmarks(frame, hand_landmarks, mp_hands.HAND_CONNECTIONS)

    display_frame = cv2.flip(frame, 1)

    # --------------------------------------------------------
    # STATE MACHINE
    # --------------------------------------------------------
    if state == STATE_IDLE:
        if hand_found:
            state = STATE_CAPTURING
            capture_start_time = time.time()
            raw_frames_buffer = [landmarks]
            prediction_text = "Capturing..."
            confidence = 0.0
        else:
            prediction_text = "Show your hand to start"
            confidence = 0.0

    elif state == STATE_CAPTURING:
        raw_frames_buffer.append(landmarks)
        elapsed = time.time() - capture_start_time
        remaining = max(0.0, CAPTURE_DURATION - elapsed)
        prediction_text = f"Capturing... {remaining:.1f}s"

        if elapsed >= CAPTURE_DURATION:
            trimmed = trim_static_frames(raw_frames_buffer)
            sequence = resample_sequence(trimmed, SEQUENCE_LENGTH)
            input_data = np.expand_dims(sequence, axis=0)  # shape (1, 30, 126)

            preds = model.predict(input_data, verbose=0)[0]
            index = int(np.argmax(preds))
            confidence = float(preds[index])
            index = int(np.argmax(preds))
            confidence = float(preds[index])

            top3 = np.argsort(preds)[::-1][:3]
            print([(class_names[i], round(float(preds[i]), 2)) for i in top3])            

            if confidence >= CONFIDENCE_THRESHOLD:
                prediction_text = class_names[index]
            else:
                prediction_text = "Uncertain"

            state = STATE_RESULT
            result_start_time = time.time()
            raw_frames_buffer = []

    elif state == STATE_RESULT:
        elapsed_result = time.time() - result_start_time
        if elapsed_result >= RESULT_DISPLAY_TIME and not hand_found:
            state = STATE_IDLE

    # --------------------------------------------------------
    # DISPLAY
    # --------------------------------------------------------
    cv2.putText(display_frame, f"Prediction: {prediction_text}", (20, 50),
                cv2.FONT_HERSHEY_SIMPLEX, 1.1, (0, 255, 0), 3)
    cv2.putText(display_frame, f"Confidence: {confidence * 100:.1f}%", (20, 90),
                cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 255), 2)
    cv2.putText(display_frame, f"State: {state}", (20, 125),
                cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 0), 2)
    cv2.putText(display_frame, "Press Q to quit", (20, display_frame.shape[0] - 15),
                cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 2)

    cv2.imshow("Sentence Recognition Test", display_frame)

    if cv2.waitKey(1) & 0xFF == ord("q"):
        break

# ============================================================
# CLEANUP
# ============================================================

cap.release()
cv2.destroyAllWindows()
hands.close()
print("Testing stopped.")