import streamlit as st


def apply_common_style():
    st.markdown("""
    <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
    :root { --navy:#0c1b3a; --purple:#4b45d8; --page:#f7f8fc; --text:#16213f; --muted:#6b7280; --border:#e4e7ef; --card:#fff; }
    * { font-family:'Inter',sans-serif; }
    .stApp { background:var(--page); }
    #MainMenu, footer, header { visibility:hidden; }
    .block-container { max-width:1500px; padding:0 0 30px 0 !important; }
    .top-nav { height:76px; background:var(--navy); display:flex; align-items:center; justify-content:space-between; padding:0 34px; color:white; }
    .brand { display:flex; align-items:center; gap:12px; font-size:20px; font-weight:800; white-space:nowrap; }
    .brand-icon { width:42px; height:42px; border-radius:50%; background:#304c91; display:flex; align-items:center; justify-content:center; font-size:23px; }
    .nav-links { display:flex; gap:28px; align-items:center; font-size:15px; font-weight:500; }
    .nav-links a { color:#fff !important; text-decoration:none !important; opacity:.95; }
    .page-title { color:var(--text); font-size:38px; font-weight:800; margin:32px 0 8px; }
    .page-subtitle { color:var(--muted); font-size:16px; margin-bottom:24px; }
    .hero { min-height:355px; background:linear-gradient(100deg,#f2f2ff 0%,#eeeeff 56%,#f7f4ff 100%); display:flex; align-items:center; justify-content:space-between; padding:38px 8%; overflow:hidden; }
    .hero-copy { width:56%; max-width:700px; }
    .hero-title { color:var(--text); font-size:44px; line-height:1.12; font-weight:800; margin:0 0 16px; }
    .hero-title span { color:var(--purple); }
    .hero-subtitle { color:#42495a; font-size:18px; line-height:1.55; max-width:620px; }
    .hero-art { width:38%; min-width:330px; height:300px; position:relative; display:flex; align-items:center; justify-content:center; }
    .hero-circle { position:absolute; width:285px; height:285px; border-radius:50%; background:rgba(104,91,230,.10); }
    .hero-person { position:relative; font-size:145px; z-index:2; }
    .hero-bubble { position:absolute; background:white; border-radius:18px; box-shadow:0 10px 28px rgba(34,39,90,.10); padding:13px 17px; font-size:34px; z-index:3; }
    .hero-bubble.one { left:8%; top:25%; } .hero-bubble.two { right:5%; top:39%; font-weight:800; color:var(--purple); font-size:39px; }
    .card { background:var(--card); border:1px solid var(--border); border-radius:12px; box-shadow:0 3px 12px rgba(25,33,61,.06); padding:20px; margin-bottom:18px; }
    .card-title { color:var(--text); font-size:17px; font-weight:700; margin-bottom:14px; }
    .result-value { min-height:125px; border-radius:10px; background:#f1f2fa; display:flex; align-items:center; justify-content:center; font-size:70px; font-weight:700; color:var(--text); margin-bottom:14px; }
    .translation-box { background:#f1f2fa; border-radius:10px; min-height:78px; padding:19px; font-size:19px; color:var(--text); display:flex; align-items:center; }
    .sign-card { background:#fff; border:1px solid var(--border); border-radius:12px; padding:18px; text-align:center; box-shadow:0 2px 8px rgba(25,33,61,.05); }
    .sign-name { color:var(--text); font-size:20px; font-weight:700; margin-top:8px; }
    .small-note { color:#7a8192; font-size:12px; margin-top:6px; }
    .footer { background:var(--navy); color:white; text-align:center; padding:17px 10px; margin-top:30px; font-size:14px; }
    div.stButton > button { border-radius:8px; min-height:46px; font-weight:600; border:1px solid #d9dbe5; background:white; color:var(--text); }
    div.stButton > button:hover { border-color:var(--purple); color:var(--purple); }
    @media(max-width:900px){ .nav-links{gap:10px;font-size:11px;} .hero{padding:30px 5%;flex-direction:column;}.hero-copy{width:100%;}.hero-art{width:100%;min-width:0;} }
    </style>
    """, unsafe_allow_html=True)


def navigation():
    st.markdown("""
    <div class="top-nav">
      <div class="brand"><div class="brand-icon">🤟</div><div>ISL Recognition</div></div>
    </div>
    """, unsafe_allow_html=True)

    nav = st.columns([1, 1.25, 1.25, 1.35, 1.0])
    links = [
        ("app.py", "Home"),
        ("pages/1_Static_Signs.py", "Static Signs"),
        ("pages/2_Video_Sentences.py", "Video Sentences"),
        ("pages/3_How_to_Use.py", "How to Use"),
        ("pages/4_Settings.py", "Settings"),
    ]
    for col, (path, label) in zip(nav, links):
        with col:
            st.page_link(path, label=label, use_container_width=True)


def page_setup(title="ISL Recognition"):
    st.set_page_config(page_title=title, page_icon="🤟", layout="wide", initial_sidebar_state="collapsed")
    apply_common_style()
    navigation()


def speak_js(text):
    safe_text = str(text).replace("\\", "\\\\").replace('"', '\\"').replace("\n", " ")
    st.components.v1.html(f'''<script>var msg=new SpeechSynthesisUtterance("{safe_text}");msg.rate=1;speechSynthesis.cancel();speechSynthesis.speak(msg);</script>''', height=0)
