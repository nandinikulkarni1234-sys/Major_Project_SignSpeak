import cv2
import os
import numpy as np
import mediapipe as mp

# ----------------------------------------------------
# CONFIG
# ----------------------------------------------------
INPUT_DIR = "SentenceData"          # raw video clips, one subfolder per sentence
OUTPUT_DIR = "SentenceLandmarks"    # extracted landmark sequences saved here
SEQUENCE_LENGTH = 30                # fixed number of frames per sequence
MOTION_THRESHOLD = 0.02             # tune this if trimming is too aggressive/lenient

mp_hands = mp.solutions.hands
hands = mp_hands.Hands(
    static_image_mode=False,
    max_num_hands=2,
    min_detection_confidence=0.5,
    min_tracking_confidence=0.5
)

os.makedirs(OUTPUT_DIR, exist_ok=True)


def normalize_hand(landmarks_21x3):
    """Make landmarks relative to the wrist (landmark 0) and scale-invariant.
    This removes dependence on where in the frame / how far from camera the hand is,
    so the model learns gesture SHAPE, not absolute position. Must be identical
    between extraction and live inference."""
    if np.all(landmarks_21x3 == 0):
        return landmarks_21x3  # untouched hand slot, leave as zeros

    wrist = landmarks_21x3[0].copy()
    relative = landmarks_21x3 - wrist  # translate so wrist is origin

    scale = np.max(np.linalg.norm(relative, axis=1))
    if scale > 1e-6:
        relative = relative / scale

    return relative


def extract_landmarks_from_frame(frame):
    """Returns a fixed-size vector: 2 hands x 21 landmarks x (x,y,z) = 126 values.
    Missing hand(s) are filled with zeros.
    IMPORTANT: frame must be passed in RAW (unflipped) - inference must match this."""
    rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    results = hands.process(rgb)

    two_hand_landmarks = np.zeros((2, 21, 3), dtype=np.float32)

    if results.multi_hand_landmarks:
        for i, hand_landmarks in enumerate(results.multi_hand_landmarks[:2]):
            for j, lm in enumerate(hand_landmarks.landmark):
                two_hand_landmarks[i, j] = [lm.x, lm.y, lm.z]
            two_hand_landmarks[i] = normalize_hand(two_hand_landmarks[i])

    return two_hand_landmarks.flatten()  # shape: (126,)


def trim_static_frames(frames_landmarks, motion_threshold=MOTION_THRESHOLD):
    """Drop leading/trailing frames with near-zero movement between them, so the
    sampled sequence represents the ACTIVE gesture, not idle hold time before/after.
    MUST be identical between extraction and live inference."""
    frames_landmarks = np.array(frames_landmarks)
    if len(frames_landmarks) < 3:
        return frames_landmarks

    diffs = np.linalg.norm(np.diff(frames_landmarks, axis=0), axis=1)
    active = np.where(diffs > motion_threshold)[0]

    if len(active) == 0:
        return frames_landmarks  # fallback: no motion detected, return as-is

    start, end = active[0], active[-1] + 2  # +2 to include the frame after last motion
    return frames_landmarks[start:end]


def resample_sequence(frames_landmarks, sequence_length):
    """Evenly resample a variable-length sequence of landmarks down/up to a fixed length.
    This is the SAME resampling logic used at inference time - keep both in sync."""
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


def process_video(video_path, sequence_length):
    cap = cv2.VideoCapture(video_path)
    frames_landmarks = []

    while True:
        ret, frame = cap.read()
        if not ret:
            break
        landmarks = extract_landmarks_from_frame(frame)  # raw, unflipped frame
        frames_landmarks.append(landmarks)

    cap.release()

    trimmed = trim_static_frames(frames_landmarks)
    return resample_sequence(trimmed, sequence_length)


def main():
    sentence_folders = sorted(os.listdir(INPUT_DIR))
    print(f"Found {len(sentence_folders)} sentence classes: {sentence_folders}")

    for sentence in sentence_folders:
        in_folder = os.path.join(INPUT_DIR, sentence)
        if not os.path.isdir(in_folder):
            continue

        out_folder = os.path.join(OUTPUT_DIR, sentence)
        os.makedirs(out_folder, exist_ok=True)

        clips = [f for f in os.listdir(in_folder) if f.endswith(".mp4")]
        print(f"\nProcessing '{sentence}' ({len(clips)} clips)...")

        for clip_name in clips:
            video_path = os.path.join(in_folder, clip_name)
            sequence = process_video(video_path, SEQUENCE_LENGTH)

            save_name = clip_name.replace(".mp4", ".npy")
            save_path = os.path.join(out_folder, save_name)
            np.save(save_path, sequence)

        print(f"Done: {len(clips)} sequences saved to {out_folder}")

    print("\nAll clips processed.")


if __name__ == "__main__":
    main()