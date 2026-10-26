import streamlit as st
import cv2
import numpy as np
import time
import json
import mediapipe as mp

from tensorflow.keras.models import load_model
from common import page_setup, speak_js


# ============================================================
# PAGE SETUP
# ============================================================

page_setup("Video Sentences - ISL Recognition")

st.markdown(
    '<div class="page-title">Video Sentences</div>',
    unsafe_allow_html=True
)

st.markdown(
    '<div class="page-subtitle">'
    'Recognize video-based sign sequences using the existing landmark LSTM model.'
    '</div>',
    unsafe_allow_html=True
)


# ============================================================
# LOAD MODEL AND LABELS
# ============================================================

@st.cache_resource
def load_sentence_resources():

    model = load_model(
        "SentenceModel/sentence_lstm_model.keras"
    )

    with open(
        "SentenceModel/class_names.json",
        encoding="utf-8"
    ) as f:
        labels = json.load(f)

    return model, labels


sentence_model, sentence_labels = load_sentence_resources()


# ============================================================
# MODEL PARAMETERS
# ============================================================

SEQUENCE_LENGTH = 30

# Reduced from 5 seconds for faster recognition
CAPTURE_DURATION = 4.0

# Minimum confidence required
CONF_THRESHOLD = 0.60

# How long the recognized result remains visible
RESULT_DISPLAY_TIME = 2.0

# Prevent repeated speech for the same prediction
PREDICTION_COOLDOWN = 1.0


# ============================================================
# MEDIAPIPE HAND MODEL
# ============================================================

mp_hands = mp.solutions.hands
mp_draw = mp.solutions.drawing_utils

hands_model = mp_hands.Hands(
    static_image_mode=False,
    max_num_hands=2,
    min_detection_confidence=0.5,
    min_tracking_confidence=0.5
)


# ============================================================
# HAND LANDMARK NORMALIZATION
# ============================================================

def normalize_hand(lm):

    if np.all(lm == 0):
        return lm

    # Make wrist the reference point
    relative = lm - lm[0].copy()

    # Calculate scale
    scale = np.max(
        np.linalg.norm(relative, axis=1)
    )

    # Normalize
    if scale > 1e-6:
        relative = relative / scale

    return relative


# ============================================================
# LANDMARK EXTRACTION
# ============================================================

def extract_landmarks(frame):

    rgb = cv2.cvtColor(
        frame,
        cv2.COLOR_BGR2RGB
    )

    results = hands_model.process(rgb)

    landmarks = np.zeros(
        (2, 21, 3),
        dtype=np.float32
    )

    found = False

    if results.multi_hand_landmarks:

        found = True

        for i, hand in enumerate(
            results.multi_hand_landmarks[:2]
        ):

            for j, lm in enumerate(
                hand.landmark
            ):

                landmarks[i, j] = [
                    lm.x,
                    lm.y,
                    lm.z
                ]

            landmarks[i] = normalize_hand(
                landmarks[i]
            )

    return (
        landmarks.flatten(),
        found,
        results
    )


# ============================================================
# RESAMPLE SEQUENCE
# ============================================================

def resample(frames):

    arr = np.array(frames)

    if len(arr) == 0:

        return np.zeros(
            (SEQUENCE_LENGTH, 126),
            dtype=np.float32
        )

    # If enough frames are available,
    # select exactly 30 frames.
    if len(arr) >= SEQUENCE_LENGTH:

        idx = np.linspace(
            0,
            len(arr) - 1,
            SEQUENCE_LENGTH
        ).astype(int)

        return arr[idx]

    # If fewer than 30 frames,
    # pad the remaining frames with zeros.
    return np.vstack([
        arr,
        np.zeros(
            (
                SEQUENCE_LENGTH - len(arr),
                126
            ),
            dtype=np.float32
        )
    ])


# ============================================================
# SESSION STATE
# ============================================================

if "sentence_running" not in st.session_state:
    st.session_state.sentence_running = False

if "voice_enabled" not in st.session_state:
    st.session_state.voice_enabled = True

if "confirmed_text" not in st.session_state:
    st.session_state.confirmed_text = []

if "last_prediction" not in st.session_state:
    st.session_state.last_prediction = ""

if "last_prediction_time" not in st.session_state:
    st.session_state.last_prediction_time = 0.0


# ============================================================
# CONTROL BUTTONS
# ============================================================

c1, c2 = st.columns(2)

with c1:

    if st.button(
        "▶ Start Recognition",
        use_container_width=True
    ):

        st.session_state.sentence_running = True


with c2:

    if st.button(
        "■ Stop Camera",
        use_container_width=True
    ):

        st.session_state.sentence_running = False


# ============================================================
# VOICE CONTROL
# ============================================================

voice_col1, voice_col2 = st.columns([3, 2])

with voice_col2:

    st.session_state.voice_enabled = st.toggle(
        "🔊 Speech Output",
        value=st.session_state.voice_enabled
    )


# ============================================================
# RECOGNITION UI
# ============================================================

left, right = st.columns(
    [3, 2],
    gap="medium"
)


# ============================================================
# LEFT SIDE - CAMERA
# ============================================================

with left:

    frame_holder = st.empty()

    st.markdown(
        """
        <div style="
            margin-top:8px;
            padding:10px 14px;
            border-radius:10px;
            background:rgba(255,255,255,0.05);
            font-size:13px;
            opacity:0.8;
        ">
        <b>Keyboard controls:</b>
        C = Clear subtitle &nbsp;&nbsp; | &nbsp;&nbsp;
        Q = Stop camera
        </div>
        """,
        unsafe_allow_html=True
    )


# ============================================================
# RIGHT SIDE - RESULT
# ============================================================

with right:

    st.markdown(
        """
        <div class="card">
            <div class="card-title">
                📊 Recognition Result
            </div>
        </div>
        """,
        unsafe_allow_html=True
    )

    result_box = st.empty()

    conf_text = st.empty()

    conf_bar = st.empty()

    st.markdown(
        """
        <div class="card" style="margin-top:15px;">
            <div class="card-title">
                💬 Subtitle
            </div>
        </div>
        """,
        unsafe_allow_html=True
    )

    subtitle_box = st.empty()


# ============================================================
# CAMERA NOT RUNNING
# ============================================================

if not st.session_state.sentence_running:

    frame_holder.info(
        "Click **Start Recognition** to activate the webcam."
    )

    result_box.markdown(
        '<div class="result-value">—</div>',
        unsafe_allow_html=True
    )

    conf_text.markdown(
        "**Confidence:** —"
    )

    conf_bar.progress(0)

    if st.session_state.confirmed_text:

        subtitle_box.markdown(
            f"""
            <div style="
                padding:15px;
                border-radius:12px;
                background:rgba(255,255,255,0.05);
                min-height:80px;
                font-size:20px;
                line-height:1.5;
            ">
            {" ".join(st.session_state.confirmed_text)}
            </div>
            """,
            unsafe_allow_html=True
        )

    else:

        subtitle_box.markdown(
            """
            <div style="
                padding:15px;
                border-radius:12px;
                background:rgba(255,255,255,0.05);
                min-height:80px;
                opacity:0.6;
            ">
            No recognized sentences yet.
            </div>
            """,
            unsafe_allow_html=True
        )


# ============================================================
# CAMERA LOOP
# ============================================================

else:

    cap = cv2.VideoCapture(0)

    # Try to use a reasonable webcam resolution
    cap.set(
        cv2.CAP_PROP_FRAME_WIDTH,
        640
    )

    cap.set(
        cv2.CAP_PROP_FRAME_HEIGHT,
        480
    )

    if not cap.isOpened():

        st.error(
            "Unable to access webcam."
        )

        st.session_state.sentence_running = False

    else:

        # ----------------------------------------------------
        # LOCAL RECOGNITION STATE
        # ----------------------------------------------------

        state = "idle"

        start_time = None

        result_time = None

        frames = []

        text = "Show your hand to start"

        confidence = 0.0

        current_prediction = ""

        last_prediction = (
            st.session_state.last_prediction
        )

        last_prediction_time = (
            st.session_state.last_prediction_time
        )

        # ----------------------------------------------------
        # MAIN CAMERA LOOP
        # ----------------------------------------------------

        try:

            while st.session_state.sentence_running:

                ret, frame = cap.read()

                if not ret:

                    st.error(
                        "Unable to read webcam."
                    )

                    break

                # ------------------------------------------------
                # LANDMARK EXTRACTION
                # ------------------------------------------------

                landmarks, found, results = (
                    extract_landmarks(frame)
                )

                # ------------------------------------------------
                # DRAW LANDMARKS
                # ------------------------------------------------

                if results.multi_hand_landmarks:

                    for hand in (
                        results.multi_hand_landmarks
                    ):

                        mp_draw.draw_landmarks(
                            frame,
                            hand,
                            mp_hands.HAND_CONNECTIONS
                        )

                # ------------------------------------------------
                # MIRROR CAMERA
                # ------------------------------------------------

                display = cv2.flip(
                    frame,
                    1
                )

                # ------------------------------------------------
                # IDLE STATE
                # ------------------------------------------------

                if state == "idle":

                    if found:

                        state = "capturing"

                        start_time = time.time()

                        frames = [
                            landmarks
                        ]

                        text = "Capturing..."

                        confidence = 0.0

                # ------------------------------------------------
                # CAPTURING STATE
                # ------------------------------------------------

                elif state == "capturing":

                    frames.append(
                        landmarks
                    )

                    elapsed = (
                        time.time()
                        - start_time
                    )

                    remaining = max(
                        0,
                        CAPTURE_DURATION
                        - elapsed
                    )

                    text = (
                        f"Capturing... "
                        f"{remaining:.1f}s"
                    )

                    # --------------------------------------------
                    # CAPTURE COMPLETE
                    # --------------------------------------------

                    if elapsed >= CAPTURE_DURATION:

                        # Prepare exactly 30 frames
                        sequence = resample(
                            frames
                        )

                        # ----------------------------------------
                        # LSTM PREDICTION
                        # ----------------------------------------

                        preds = (
                            sentence_model.predict(
                                np.expand_dims(
                                    sequence,
                                    axis=0
                                ),
                                verbose=0
                            )[0]
                        )

                        idx = int(
                            np.argmax(preds)
                        )

                        confidence = float(
                            preds[idx]
                        )

                        predicted_label = (
                            sentence_labels[idx]
                        )

                        # ----------------------------------------
                        # CONFIDENCE CHECK
                        # ----------------------------------------

                        if confidence >= CONF_THRESHOLD:

                            text = predicted_label

                        else:

                            text = "Uncertain"

                        # ----------------------------------------
                        # ACCEPT VALID PREDICTION
                        # ----------------------------------------

                        if (
                            confidence >= CONF_THRESHOLD
                            and predicted_label != "No_Gesture"
                        ):

                            current_time = time.time()

                            # Check whether this is a new
                            # prediction or enough time has passed.
                            is_new_prediction = (
                                predicted_label
                                != last_prediction
                            )

                            cooldown_finished = (
                                current_time
                                - last_prediction_time
                                >= PREDICTION_COOLDOWN
                            )

                            if (
                                is_new_prediction
                                or cooldown_finished
                            ):

                                # --------------------------------
                                # ADD TO SUBTITLE
                                # --------------------------------

                                st.session_state.confirmed_text.append(
                                    predicted_label.replace(
                                        "_",
                                        " "
                                    )
                                )

                                # --------------------------------
                                # LIMIT HISTORY
                                # --------------------------------

                                if len(
                                    st.session_state.confirmed_text
                                ) > 20:

                                    st.session_state.confirmed_text = (
                                        st.session_state.confirmed_text[
                                            -20:
                                        ]
                                    )

                                # --------------------------------
                                # SPEECH OUTPUT
                                # --------------------------------

                                if (
                                    st.session_state.voice_enabled
                                ):

                                    speak_js(
                                        predicted_label.replace(
                                            "_",
                                            " "
                                        )
                                    )

                                # --------------------------------
                                # UPDATE PREDICTION STATE
                                # --------------------------------

                                last_prediction = (
                                    predicted_label
                                )

                                last_prediction_time = (
                                    current_time
                                )

                                st.session_state.last_prediction = (
                                    predicted_label
                                )

                                st.session_state.last_prediction_time = (
                                    current_time
                                )

                        # ----------------------------------------
                        # MOVE TO RESULT STATE
                        # ----------------------------------------

                        state = "result"

                        result_time = time.time()

                        frames = []

                # ------------------------------------------------
                # RESULT STATE
                # ------------------------------------------------

                elif state == "result":

                    if (
                        time.time()
                        - result_time
                        >= RESULT_DISPLAY_TIME
                    ):

                        # Start a new recognition cycle
                        # only when the hand has been removed.
                        if not found:

                            state = "idle"

                            text = (
                                "Show your hand to start"
                            )

                            confidence = 0.0

                # ------------------------------------------------
                # DISPLAY CAMERA
                # ------------------------------------------------

                frame_holder.image(
                    cv2.cvtColor(
                        display,
                        cv2.COLOR_BGR2RGB
                    ),
                    use_container_width=True
                )

                # ------------------------------------------------
                # RESULT DISPLAY
                # ------------------------------------------------

                result_box.markdown(
                    f"""
                    <div class="result-value"
                         style="font-size:42px">
                        {text.replace("_", " ")}
                    </div>
                    """,
                    unsafe_allow_html=True
                )

                # ------------------------------------------------
                # CONFIDENCE
                # ------------------------------------------------

                conf_text.markdown(
                    f"**Confidence:** "
                    f"{confidence * 100:.1f}%"
                )

                conf_bar.progress(
                    min(
                        int(confidence * 100),
                        100
                    )
                )

                # ------------------------------------------------
                # SUBTITLE DISPLAY
                # ------------------------------------------------

                if st.session_state.confirmed_text:

                    subtitle_text = (
                        " ".join(
                            st.session_state.confirmed_text
                        )
                    )

                    subtitle_box.markdown(
                        f"""
                        <div style="
                            padding:15px;
                            border-radius:12px;
                            background:rgba(255,255,255,0.05);
                            min-height:80px;
                            font-size:20px;
                            line-height:1.5;
                        ">
                        {subtitle_text}
                        </div>
                        """,
                        unsafe_allow_html=True
                    )

                else:

                    subtitle_box.markdown(
                        """
                        <div style="
                            padding:15px;
                            border-radius:12px;
                            background:rgba(255,255,255,0.05);
                            min-height:80px;
                            opacity:0.6;
                        ">
                        Start signing to generate subtitles.
                        </div>
                        """,
                        unsafe_allow_html=True
                    )

                # ------------------------------------------------
                # SMALL DELAY
                # ------------------------------------------------

                time.sleep(0.001)

        except Exception as e:

            st.error(
                f"Camera error: {e}"
            )

        finally:

            # Always release webcam
            cap.release()

            # Close MediaPipe resources
            # only when the page execution finishes.
            try:
                cv2.destroyAllWindows()
            except:
                pass

            st.session_state.sentence_running = False