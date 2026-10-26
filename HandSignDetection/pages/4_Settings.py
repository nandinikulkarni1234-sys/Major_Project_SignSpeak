import streamlit as st
from common import page_setup

page_setup("Settings - ISL Recognition")

st.markdown(
    '<div class="page-title">Settings</div>',
    unsafe_allow_html=True
)

st.markdown(
    '<div class="page-subtitle">Configure recognition preferences.</div>',
    unsafe_allow_html=True
)

# Voice Output
if "voice_enabled" not in st.session_state:
    st.session_state.voice_enabled = True

st.session_state.voice_enabled = st.toggle(
    "🔊 Enable Voice Output",
    value=st.session_state.voice_enabled
)

# Appearance
st.markdown(
    '<div class="card-title">Appearance</div>'
   ,
    unsafe_allow_html=True
)

appearance = st.radio(
    "Choose appearance",
    ["Light", "Dark"],
    horizontal=True
)