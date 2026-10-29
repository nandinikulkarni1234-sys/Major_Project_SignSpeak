import os
import logging
from contextlib import asynccontextmanager
from pydantic import BaseModel
import requests
from fastapi import FastAPI, File, UploadFile, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, Response

from services.static_predictor import StaticPredictor
from services.sentence_predictor import SentencePredictor

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger("signspeak_backend")

# Global predictor instances
static_predictor: StaticPredictor | None = None
sentence_predictor: SentencePredictor | None = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    global static_predictor, sentence_predictor
    logger.info("Initializing SignSpeak ML Models...")
    try:
        static_predictor = StaticPredictor()
        logger.info("Static sign recognition model initialized.")
    except Exception as e:
        logger.error(f"Error loading static predictor: {e}", exc_info=True)

    try:
        sentence_predictor = SentencePredictor()
        logger.info("Sentence recognition model initialized.")
    except Exception as e:
        logger.error(f"Error loading sentence predictor: {e}", exc_info=True)

    yield

    logger.info("SignSpeak backend shutting down.")


app = FastAPI(
    title="SignSpeak Indian Sign Language API",
    description="FastAPI Backend for Static ISL Sign Recognition and Continuous Video Sentence Recognition",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS configuration: allows local Vite development and dynamically configured production domains
default_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
]

env_cors = os.getenv("CORS_ORIGINS", "")
if env_cors.strip():
    configured_origins = [origin.strip() for origin in env_cors.split(",") if origin.strip()]
    origins = list(dict.fromkeys(default_origins + configured_origins))
else:
    origins = default_origins + ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/", tags=["General"])
async def root():
    return {
        "name": "SignSpeak ISL Recognition API",
        "status": "online",
        "version": "1.0.0",
        "endpoints": {
            "health": "/health",
            "docs": "/docs",
            "predict_static": "/predict/static",
            "predict_sentence": "/predict/sentence",
        }
    }


@app.get("/health", tags=["General"])
async def health_check():
    static_ok = static_predictor is not None and static_predictor.is_ready()
    sentence_ok = sentence_predictor is not None and sentence_predictor.is_ready()

    status_code = status.HTTP_200_OK if (static_ok and sentence_ok) else status.HTTP_503_SERVICE_UNAVAILABLE

    return JSONResponse(
        status_code=status_code,
        content={
            "status": "healthy" if (static_ok and sentence_ok) else "degraded",
            "models": {
                "static": static_ok,
                "sentence": sentence_ok,
            },
            "classes": {
                "static_count": len(static_predictor.labels) if static_ok else 0,
                "sentence_count": len(sentence_predictor.class_names) if sentence_ok else 0,
            }
        }
    )


@app.post("/predict/static", tags=["Recognition"])
async def predict_static(file: UploadFile = File(...)):
    """
    Accepts an uploaded image file (JPEG, PNG, WebP) and predicts the static Indian Sign Language sign.
    Uses existing MobileNetV2 architecture and exact dataset preprocessing.
    """
    if static_predictor is None or not static_predictor.is_ready():
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Static recognition model is not loaded or ready.",
        )

    if not file or not file.filename:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No image file provided.",
        )

    try:
        contents = await file.read()
        if len(contents) == 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Uploaded image file is empty.",
            )

        result = static_predictor.predict_from_bytes(contents)
        return result

    except HTTPException:
        raise
    except ValueError as ve:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=str(ve),
        )
    except Exception as e:
        logger.error(f"Error during static prediction: {e}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Static prediction error: {str(e)}",
        )


@app.post("/predict/sentence", tags=["Recognition"])
async def predict_sentence(file: UploadFile = File(...)):
    """
    Accepts an uploaded video file (WebM, MP4) and predicts the Indian Sign Language sentence / phrase.
    Uses existing MediaPipe Hands landmark extraction (126 features) and LSTM sequence model.
    """
    if sentence_predictor is None or not sentence_predictor.is_ready():
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Sentence recognition model is not loaded or ready.",
        )

    if not file or not file.filename:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No video file provided.",
        )

    try:
        contents = await file.read()
        if len(contents) == 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Uploaded video file is empty.",
            )

        result = sentence_predictor.predict_from_video_bytes(
            contents,
            filename_hint=file.filename
        )
        return result

    except HTTPException:
        raise
    except ValueError as ve:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=str(ve),
        )
    except Exception as e:
        logger.error(f"Error during sentence prediction: {e}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Sentence prediction error: {str(e)}",
        )


LANGUAGE_CODE_MAP = {
    "en": "en", "english": "en", "en-in": "en", "en-us": "en", "en-gb": "en",
    "hi": "hi", "hindi": "hi", "hi-in": "hi",
    "kn": "kn", "kannada": "kn", "kn-in": "kn",
    "te": "te", "telugu": "te", "te-in": "te",
    "mr": "mr", "marathi": "mr", "mr-in": "mr",
    "ta": "ta", "tamil": "ta", "ta-in": "ta",
}


class TranslationRequest(BaseModel):
    text: str
    target_language: str
    source_language: str = "auto"


@app.post("/translate", tags=["Translation"])
async def translate_text(req: TranslationRequest):
    """
    Translates recognized text to the target language dynamically.
    Supports Hindi ('hi'), Marathi ('mr'), Kannada ('kn'), Tamil ('ta'), Telugu ('te'), English ('en'), etc.
    """
    if not req.text or not req.text.strip():
        return {
            "success": True,
            "original_text": req.text,
            "translated_text": "",
            "source_language": req.source_language,
            "target_language": req.target_language,
        }

    raw_target = req.target_language.strip().lower()
    target = LANGUAGE_CODE_MAP.get(raw_target, LANGUAGE_CODE_MAP.get(raw_target.split("-")[0], raw_target.split("-")[0]))

    raw_source = req.source_language.strip().lower()
    source = "auto" if raw_source == "auto" else LANGUAGE_CODE_MAP.get(raw_source, LANGUAGE_CODE_MAP.get(raw_source.split("-")[0], raw_source.split("-")[0]))

    if target == source or (source == "auto" and target == "en" and req.text.isascii()):
        return {
            "success": True,
            "original_text": req.text,
            "translated_text": req.text,
            "source_language": source,
            "target_language": target,
        }

    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    }

    resp = None
    last_error = None
    hosts = ["translate.googleapis.com", "translate.google.com"]
    clients = ["dict-chrome-ex", "gtx"]

    for host in hosts:
        for client_id in clients:
            try:
                url = f"https://{host}/translate_a/t"
                params = {
                    "client": client_id,
                    "sl": source,
                    "tl": target,
                }
                resp = requests.post(
                    url,
                    params=params,
                    data={"q": req.text.strip()},
                    headers=headers,
                    timeout=5,
                )
                if resp.status_code == 200:
                    break
                else:
                    logger.warning(
                        f"Translation on {host} with client '{client_id}' returned status {resp.status_code}"
                    )
            except Exception as e:
                last_error = e
                logger.warning(f"Translation on {host} with client '{client_id}' failed: {e}")
                resp = None
        if resp is not None and resp.status_code == 200:
            break

    if resp is not None and resp.status_code == 200:
        try:
            data = resp.json()
            translated_text = ""
            detected_source = source
            if isinstance(data, list):
                if len(data) > 0 and isinstance(data[0], list):
                    translated_text = "".join(
                        seg[0] for seg in data if isinstance(seg, list) and len(seg) > 0 and isinstance(seg[0], str)
                    )
                    if len(data[0]) > 1 and isinstance(data[0][1], str):
                        detected_source = data[0][1]
                elif len(data) > 0 and isinstance(data[0], str):
                    translated_text = data[0]
                    if len(data) > 1 and isinstance(data[1], str):
                        detected_source = data[1]
                else:
                    translated_text = str(data)
            elif isinstance(data, str):
                translated_text = data
            else:
                translated_text = str(data)

            if not translated_text:
                return JSONResponse(
                    status_code=status.HTTP_502_BAD_GATEWAY,
                    content={
                        "success": False,
                        "original_text": req.text,
                        "translated_text": None,
                        "error": "Upstream translation service returned empty response",
                        "target_language": target,
                    }
                )

            return {
                "success": True,
                "original_text": req.text,
                "translated_text": translated_text,
                "source_language": detected_source,
                "target_language": target,
            }
        except Exception as parse_err:
            logger.error(f"Error parsing translation response: {parse_err}", exc_info=True)
            return JSONResponse(
                status_code=status.HTTP_502_BAD_GATEWAY,
                content={
                    "success": False,
                    "original_text": req.text,
                    "translated_text": None,
                    "error": f"Failed to parse translation response: {parse_err}",
                    "target_language": target,
                }
            )

    status_detail = f"status {resp.status_code}" if resp is not None else str(last_error or "Service unavailable")
    return JSONResponse(
        status_code=status.HTTP_502_BAD_GATEWAY,
        content={
            "success": False,
            "original_text": req.text,
            "translated_text": None,
            "error": f"Translation failed: {status_detail}",
            "target_language": target,
        }
    )


@app.get("/tts", tags=["Translation"])
async def text_to_speech(text: str, lang: str = "en"):
    """
    Returns audio/mpeg stream for synthesized speech across all 6 Indian languages
    (en, hi, kn, te, mr, ta).
    """
    if not text or not text.strip():
        raise HTTPException(status_code=400, detail="Text parameter is required")

    clean_lang = LANGUAGE_CODE_MAP.get(lang.lower().strip(), LANGUAGE_CODE_MAP.get(lang.lower().strip().split("-")[0], "en"))
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    }

    hosts = ["translate.google.com", "translate.googleapis.com"]
    last_error = None
    for host in hosts:
        try:
            url = f"https://{host}/translate_tts"
            params = {
                "ie": "UTF-8",
                "q": text.strip(),
                "tl": clean_lang,
                "client": "tw-ob"
            }
            resp = requests.get(url, params=params, headers=headers, timeout=5)
            if resp.status_code == 200 and len(resp.content) > 0:
                return Response(content=resp.content, media_type="audio/mpeg")
        except Exception as e:
            last_error = e

    raise HTTPException(status_code=502, detail=f"TTS service unavailable: {last_error}")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
