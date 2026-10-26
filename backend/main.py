import logging
from contextlib import asynccontextmanager
from pydantic import BaseModel
import requests
from fastapi import FastAPI, File, UploadFile, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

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

# CORS configuration for Vite frontend (localhost:5173) and local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "*"
    ],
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

    target = req.target_language.split("-")[0].lower()
    source = req.source_language.split("-")[0].lower() if req.source_language != "auto" else "auto"

    if target == source or (source == "auto" and target == "en" and req.text.isascii()):
        return {
            "success": True,
            "original_text": req.text,
            "translated_text": req.text,
            "source_language": source,
            "target_language": target,
        }

    url = "https://translate.googleapis.com/translate_a/t"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    }

    resp = None
    last_error = None
    for client_id in ["dict-chrome-ex", "it"]:
        try:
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
                    f"Translation with client '{client_id}' returned status {resp.status_code}: {resp.text}"
                )
        except Exception as e:
            last_error = e
            logger.warning(f"Translation request with client '{client_id}' failed: {e}")
            resp = None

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

            return {
                "success": True,
                "original_text": req.text,
                "translated_text": translated_text or req.text,
                "source_language": detected_source,
                "target_language": target,
            }
        except Exception as parse_err:
            logger.error(f"Error parsing translation response: {parse_err}", exc_info=True)
            return {
                "success": False,
                "original_text": req.text,
                "translated_text": req.text,
                "error": f"Failed to parse translation response: {parse_err}",
                "target_language": target,
            }

    status_detail = f"status {resp.status_code}" if resp is not None else str(last_error or "Service unavailable")
    return {
        "success": False,
        "original_text": req.text,
        "translated_text": req.text,
        "error": f"Translation failed: {status_detail}",
        "target_language": target,
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
