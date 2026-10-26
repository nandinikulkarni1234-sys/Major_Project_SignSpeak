import streamlit as st
import cv2
import numpy as np
import math
import time
from collections import deque, Counter
from cvzone.HandTrackingModule import HandDetector
from tensorflow.keras.models import load_model
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input
from common import page_setup, speak_js


# ============================================================
# PAGE SETUP
# ============================================================

page_setup("Finger Spelling - ISL Recognition")

st.markdown(
    '<div class="page-title">Finger Spelling</div>',
    unsafe_allow_html=True
)

st.markdown(
    '<div class="page-subtitle">'
    'Spell words letter by letter using Indian Sign Language alphabet gestures.'
    '</div>',
    unsafe_allow_html=True
)


# ============================================================
# LOAD EXISTING STATIC MODEL
# ============================================================

@st.cache_resource
def load_finger_resources():

    detector = HandDetector(
        detectionCon=0.35,
        minTrackCon=0.35,
        maxHands=2
    )

    model = load_model("Model/keras_model.h5")

    with open("Model/labels.txt", encoding="utf-8") as f:
        labels = [
            line.strip().split(" ", 1)[1]
            for line in f
            if line.strip() and " " in line
        ]

    return detector, model, labels


detector, finger_model, labels = load_finger_resources()


# ============================================================
# ALPHABET LABELS
# ============================================================

ALPHABET_LABELS = set(list("ABCDEFGHIJKLMNOPQRSTUVWXYZ"))


# ============================================================
# SETTINGS
# ============================================================

offset = 20
img_size = 300

CONFIDENCE_THRESHOLD = 0.75

# Number of recent predictions used to determine stability
WINDOW_SIZE = 7

# Minimum number of same predictions required
MIN_STABLE_COUNT = 4

# Time hand must disappear before another letter can be accepted
REARM_TIME = 0.25


# ============================================================
# SESSION STATE
# ============================================================

if "finger_running" not in st.session_state:
    st.session_state.finger_running = False

if "finger_word" not in st.session_state:
    st.session_state.finger_word = ""

if "finger_words" not in st.session_state:
    st.session_state.finger_words = []

if "voice_enabled" not in st.session_state:
    st.session_state.voice_enabled = True


# ============================================================
# CAMERA CONTROL
# ============================================================

c1, c2 = st.columns(2)

with c1:
    if st.button(
        "▶ Start Finger Spelling",
        use_container_width=True
    ):
        st.session_state.finger_running = True

with c2:
    if st.button(
        "■ Stop Camera",
        use_container_width=True
    ):
        st.session_state.finger_running = False


# ============================================================
# WORD CONTROLS
# ============================================================

c1, c2, c3, c4 = st.columns(4)

with c1:
    add_space = st.button(
        "Space",
        use_container_width=True
    )

with c2:
    delete_letter = st.button(
        "Delete",
        use_container_width=True
    )

with c3:
    clear_word = st.button(
        "Clear",
        use_container_width=True
    )

with c4:
    confirm_word = st.button(
        "Confirm Word",
        use_container_width=True
    )


# ============================================================
# BUTTON ACTIONS
# ============================================================

if add_space:
    if st.session_state.finger_word:
        st.session_state.finger_word += " "

if delete_letter:
    st.session_state.finger_word = (
        st.session_state.finger_word[:-1]
    )

if clear_word:
    st.session_state.finger_word = ""

if confirm_word:

    word = st.session_state.finger_word.strip()

    if word:

        st.session_state.finger_words.append(word)

        if st.session_state.voice_enabled:
            speak_js(word)


# ============================================================
# LAYOUT
# ============================================================

left, right = st.columns([3, 2], gap="medium")

frame_holder = left.empty()

with right:

    st.markdown(
        '<div class="card">'
        '<div class="card-title">🔤 Finger Spelling</div>'
        '</div>',
        unsafe_allow_html=True
    )

    current_letter_box = st.empty()
    confidence_box = st.empty()
    confidence_bar = st.empty()
    word_box = st.empty()
    status_box = st.empty()


# ============================================================
# INITIAL DISPLAY
# ============================================================

if not st.session_state.finger_running:

    frame_holder.info(
        "Click **Start Finger Spelling** to activate the webcam."
    )

    current_letter_box.markdown(
        '<div class="result-value">—</div>',
        unsafe_allow_html=True
    )

    confidence_box.markdown(
        "**Confidence:** —"
    )

    confidence_bar.progress(0)

    word_box.markdown(
        f'<div class="translation-box">'
        f'Current Word: <b>{st.session_state.finger_word or "—"}</b>'
        f'</div>',
        unsafe_allow_html=True
    )

    status_box.info(
        "Show an ISL alphabet sign to begin spelling."
    )


# ============================================================
# FINGER SPELLING CAMERA
# ============================================================

else:

    prediction_window = deque(maxlen=WINDOW_SIZE)

    # Prevent the same held sign from becoming AAAAA
    letter_accepted = False

    # Used to detect when the hand has disappeared
    no_hand_since = None

    cap = cv2.VideoCapture(0)

    if not cap.isOpened():

        st.error("Unable to access webcam.")

        st.session_state.finger_running = False

    else:

        while st.session_state.finger_running:

            ret, img = cap.read()

            if not ret:

                st.error("Unable to read webcam.")
                break


            # ------------------------------------------------
            # KEEP ORIGINAL IMAGE
            # ------------------------------------------------

            img_output = img.copy()


            # ------------------------------------------------
            # HAND DETECTION
            # ------------------------------------------------

            hands, img = detector.findHands(img)


            final_label = "No Hand"
            confidence = 0.0
            is_letter = False


            # =================================================
            # HAND FOUND
            # =================================================

            if hands:

                no_hand_since = None

                # ---------------------------------------------
                # BOUNDING BOX
                # ---------------------------------------------

                if len(hands) == 2:

                    x1, y1, w1, h1 = hands[0]["bbox"]
                    x2, y2, w2, h2 = hands[1]["bbox"]

                    x = min(x1, x2)
                    y = min(y1, y2)

                    w = max(x1 + w1, x2 + w2) - x
                    h = max(y1 + h1, y2 + h2) - y

                else:

                    x, y, w, h = hands[0]["bbox"]


                # ---------------------------------------------
                # WHITE IMAGE
                # ---------------------------------------------

                img_white = (
                    np.ones(
                        (img_size, img_size, 3),
                        np.uint8
                    ) * 255
                )


                # ---------------------------------------------
                # CROP HAND
                # ---------------------------------------------

                y1 = max(0, y - offset)
                y2 = min(img.shape[0], y + h + offset)

                x1 = max(0, x - offset)
                x2 = min(img.shape[1], x + w + offset)

                img_crop = img[y1:y2, x1:x2]


                # ---------------------------------------------
                # PREPROCESS
                # ---------------------------------------------

                if img_crop.size != 0:

                    aspect = h / w if w else 1


                    # Portrait
                    if aspect > 1:

                        k = img_size / h

                        w_cal = math.ceil(k * w)

                        img_resize = cv2.resize(
                            img_crop,
                            (w_cal, img_size)
                        )

                        gap = max(
                            0,
                            (img_size - w_cal) // 2
                        )

                        if gap + w_cal <= img_size:

                            img_white[
                                :,
                                gap:gap + w_cal
                            ] = img_resize


                    # Landscape
                    else:

                        k = img_size / w

                        h_cal = math.ceil(k * h)

                        img_resize = cv2.resize(
                            img_crop,
                            (img_size, h_cal)
                        )

                        gap = max(
                            0,
                            (img_size - h_cal) // 2
                        )

                        if gap + h_cal <= img_size:

                            img_white[
                                gap:gap + h_cal,
                                :
                            ] = img_resize


                    # -----------------------------------------
                    # RESIZE TO MODEL INPUT
                    # -----------------------------------------

                    img_resized = cv2.resize(
                        img_white,
                        (224, 224)
                    )


                    # -----------------------------------------
                    # MOBILENETV2 PREPROCESSING
                    # -----------------------------------------

                    arr = preprocess_input(
                        img_resized.astype(np.float32)
                    )


                    # -----------------------------------------
                    # MODEL PREDICTION
                    # -----------------------------------------

                    preds = finger_model.predict(
                        np.expand_dims(arr, axis=0),
                        verbose=0
                    )[0]


                    # -----------------------------------------
                    # BEST CLASS FROM ALL 45 CLASSES
                    # -----------------------------------------

                    index = int(np.argmax(preds))

                    final_label = labels[index]

                    confidence = float(preds[index])


                    # -----------------------------------------
                    # CHECK WHETHER IT IS A LETTER
                    # -----------------------------------------

                    if (
                        final_label in ALPHABET_LABELS
                        and confidence >= CONFIDENCE_THRESHOLD
                    ):

                        is_letter = True


                # ---------------------------------------------
                # DRAW BOUNDING BOX
                # ---------------------------------------------

                cv2.rectangle(
                    img_output,
                    (
                        x - offset,
                        y - offset
                    ),
                    (
                        x + w + offset,
                        y + h + offset
                    ),
                    (255, 0, 255),
                    3
                )


                # ---------------------------------------------
                # DISPLAY RAW MODEL RESULT
                # ---------------------------------------------

                cv2.putText(
                    img_output,
                    f"{final_label} {confidence * 100:.1f}%",
                    (
                        x,
                        max(30, y - 10)
                    ),
                    cv2.FONT_HERSHEY_SIMPLEX,
                    1.0,
                    (0, 255, 0),
                    3
                )


            # =================================================
            # NO HAND
            # =================================================

            else:

                final_label = "No Hand"
                confidence = 0.0

                prediction_window.clear()

                if no_hand_since is None:
                    no_hand_since = time.time()

                # Re-arm after hand disappears
                if (
                    time.time() - no_hand_since
                    >= REARM_TIME
                ):
                    letter_accepted = False


            # =================================================
            # ADD CURRENT PREDICTION TO STABILITY WINDOW
            # =================================================

            if is_letter:

                prediction_window.append(
                    (
                        final_label,
                        confidence
                    )
                )

            else:

                prediction_window.append(
                    (
                        None,
                        confidence
                    )
                )


            # =================================================
            # FIND STABLE LETTER
            # =================================================

            valid_predictions = [
                label
                for label, conf in prediction_window
                if (
                    label is not None
                    and conf >= CONFIDENCE_THRESHOLD
                )
            ]


            stable_letter = None


            if valid_predictions:

                stable_letter, count = (
                    Counter(valid_predictions)
                    .most_common(1)[0]
                )

                if count < MIN_STABLE_COUNT:
                    stable_letter = None


            # =================================================
            # ACCEPT LETTER ONLY ONCE
            # =================================================

            if (
                stable_letter
                and not letter_accepted
            ):

                st.session_state.finger_word += stable_letter

                letter_accepted = True

                status_box.success(
                    f"Added letter: {stable_letter}"
                )


            # =================================================
            # DISPLAY CAMERA
            # =================================================

            frame_holder.image(
                cv2.cvtColor(
                    img_output,
                    cv2.COLOR_BGR2RGB
                ),
                use_container_width=True
            )


            # =================================================
            # DISPLAY CURRENT LETTER
            # =================================================

            if is_letter:

                current_letter_box.markdown(
                    f'<div class="result-value">'
                    f'{final_label}'
                    f'</div>',
                    unsafe_allow_html=True
                )

                confidence_box.markdown(
                    f"**Confidence:** "
                    f"{confidence * 100:.1f}%"
                )

                confidence_bar.progress(
                    min(
                        int(confidence * 100),
                        100
                    )
                )

            elif final_label != "No Hand":

                current_letter_box.markdown(
                    '<div class="result-value">'
                    f'{final_label}'
                    '</div>',
                    unsafe_allow_html=True
                )

                confidence_box.markdown(
                    f"**Confidence:** "
                    f"{confidence * 100:.1f}%"
                )

                confidence_bar.progress(
                    min(
                        int(confidence * 100),
                        100
                    )
                )

            else:

                current_letter_box.markdown(
                    '<div class="result-value">—</div>',
                    unsafe_allow_html=True
                )

                confidence_box.markdown(
                    "**Confidence:** —"
                )

                confidence_bar.progress(0)


            # =================================================
            # CURRENT WORD
            # =================================================

            word_box.markdown(
                f'<div class="translation-box">'
                f'<b>Current Word:</b> '
                f'{st.session_state.finger_word or "—"}'
                f'</div>',
                unsafe_allow_html=True
            )


            # =================================================
            # STATUS
            # =================================================

            if final_label == "No Hand":

                status_box.info(
                    "No hand detected. Show the next letter."
                )

            elif is_letter and stable_letter:

                status_box.success(
                    f"Stable letter detected: "
                    f"**{stable_letter}**"
                )

            elif is_letter:

                status_box.info(
                    "Hold the letter steady..."
                )

            else:

                status_box.warning(
                    "The detected sign is not an alphabet letter."
                )


            # =================================================
            # SMALL DELAY
            # =================================================

            time.sleep(0.001)


        # =====================================================
        # RELEASE CAMERA
        # =====================================================

        cap.release()


# ============================================================
# WORD HISTORY
# ============================================================

if st.session_state.finger_words:

    st.markdown("### Confirmed Words")

    for i, word in enumerate(
        reversed(st.session_state.finger_words),
        start=1
    ):

        st.write(
            f"**{i}.** {word}"
        )

