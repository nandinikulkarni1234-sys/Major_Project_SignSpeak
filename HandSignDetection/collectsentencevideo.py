import cv2
import os
import time

# ----------------------------------------------------
# CONFIG - edit this list to match your final sentences
# ----------------------------------------------------
SENTENCES = [
    "Sorry"
]


OUTPUT_DIR = "SentenceData"        # raw videos saved here, one subfolder per sentence
CLIP_DURATION = 5
                 # seconds per clip
CLIPS_PER_SENTENCE = 35         # how many recordings per sentence
FPS = 20                           # recording frame rate

os.makedirs(OUTPUT_DIR, exist_ok=True)


def record_clip(save_path, duration, fps):
    cap = cv2.VideoCapture(0)
    frame_width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    frame_height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

    fourcc = cv2.VideoWriter_fourcc(*"mp4v")
    out = cv2.VideoWriter(save_path, fourcc, fps, (frame_width, frame_height))

    start_time = time.time()
    while time.time() - start_time < duration:
        ret, frame = cap.read()
        if not ret:
            break

        elapsed = time.time() - start_time
        remaining = duration - elapsed
        cv2.putText(frame, f"REC {remaining:.1f}s", (20, 40),
                    cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 0, 255), 3)
        cv2.imshow("Recording - press Q to abort", frame)
        out.write(frame)

        if cv2.waitKey(1) & 0xFF == ord("q"):
            break

    cap.release()
    out.release()
    cv2.destroyAllWindows()


def main():
    for sentence in SENTENCES:
        folder_name = sentence.replace(" ", "_")
        sentence_dir = os.path.join(OUTPUT_DIR, folder_name)
        os.makedirs(sentence_dir, exist_ok=True)

        existing = len([f for f in os.listdir(sentence_dir) if f.endswith(".mp4")])
        print(f"\n=== Sentence: '{sentence}' ({existing}/{CLIPS_PER_SENTENCE} clips so far) ===")

        clip_num = existing
        while clip_num < CLIPS_PER_SENTENCE:
            input(f"Press ENTER to record clip {clip_num + 1}/{CLIPS_PER_SENTENCE} for '{sentence}'...")
            save_path = os.path.join(sentence_dir, f"{folder_name}_{clip_num}.mp4")
            record_clip(save_path, CLIP_DURATION, FPS)
            print(f"Saved: {save_path}")
            clip_num += 1

    print("\nAll sentences recorded.")


if __name__ == "__main__":
    main()