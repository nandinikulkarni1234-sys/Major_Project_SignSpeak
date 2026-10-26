import streamlit as st
from common import page_setup

page_setup()

st.markdown("""
<div class="hero">
  <div class="hero-copy">
    <div class="hero-title">Indian Sign Language<br><span>Recognition System</span></div>
    <div class="hero-subtitle">Real-time recognition of Indian Sign Language alphabets and digits using AI. Bridging communication for a more inclusive world.</div>
  </div>
  <div class="hero-art">
    <div class="hero-circle"></div>
    <div class="hero-bubble one">☝️</div>
    <div class="hero-person">🧑🏻‍💻</div>
    <div class="hero-bubble two">A</div>
  </div>
</div>
""", unsafe_allow_html=True)

st.markdown('<div class="footer">“Breaking Barriers. Connecting Worlds.”<br><br>© 2026 ISL Recognition System. All rights reserved.</div>', unsafe_allow_html=True)
