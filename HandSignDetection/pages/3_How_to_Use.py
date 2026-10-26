import streamlit as st
from common import page_setup
page_setup("How to Use - ISL Recognition")
st.markdown('<div class="page-title">How to Use</div>', unsafe_allow_html=True)
st.markdown('<div class="page-subtitle">Follow these steps to use the recognition system.</div>', unsafe_allow_html=True)
for n, title, text in [
    (1,"Choose Static Signs","Use this page to recognize a single static alphabet, digit or supported static word."),
    (2,"Choose Video Sentences","Use this page when the sign is expressed as a sequence of movements over time."),
    (3,"Show the sign clearly","Keep your hand(s) visible inside the camera frame with good lighting."),
    (4,"Wait for recognition","The system processes the input and displays the final prediction and confidence."),
]:
    st.markdown(f'<div class="card"><div class="card-title">{n}. {title}</div><div>{text}</div></div>', unsafe_allow_html=True)
