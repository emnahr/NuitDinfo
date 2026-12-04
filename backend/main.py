import logging

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from config import CORS_ORIGINS, MAX_TURNS, OPENROUTER_API_KEY, OPENROUTER_MODEL
from routes.detective import router as detective_router

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(name)s %(levelname)s %(message)s")
logger = logging.getLogger("tara")

app = FastAPI(title="T.A.R.A. — Temporal Authentication & Recognition Agent", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_methods=["POST", "GET"],
    allow_headers=["Content-Type"],
)

app.include_router(detective_router)


@app.get("/health")
async def health():
    return {
        "status": "ok",
        "llm_configured": bool(OPENROUTER_API_KEY),
        "model": OPENROUTER_MODEL,
        "max_turns": MAX_TURNS,
    }


@app.exception_handler(Exception)
async def unhandled(_: Request, exc: Exception):
    logger.exception("Erreur non gérée")
    return JSONResponse(status_code=500, content={"detail": "Erreur interne du serveur."})
