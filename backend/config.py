"""Configuration centrale. Tout vient des variables d'environnement (.env en local)."""

import os

from dotenv import load_dotenv

load_dotenv()


def _int(name: str, default: int) -> int:
    try:
        return int(os.getenv(name, default))
    except ValueError:
        return default


def _float(name: str, default: float) -> float:
    try:
        return float(os.getenv(name, default))
    except ValueError:
        return default


# --- LLM (OpenRouter) -------------------------------------------------------
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY", "")
OPENROUTER_BASE_URL = os.getenv("OPENROUTER_BASE_URL", "https://openrouter.ai/api/v1")
OPENROUTER_MODEL = os.getenv("OPENROUTER_MODEL", "openai/gpt-4o-mini")
LLM_TIMEOUT_S = _float("LLM_TIMEOUT_S", 25.0)
# Certains modèles refusent response_format ; laisser à false par défaut.
LLM_JSON_MODE = os.getenv("LLM_JSON_MODE", "false").lower() == "true"

# --- Règles de l'interrogatoire --------------------------------------------
MIN_TURNS = 5
MAX_TURNS_LIMIT = 8
# Nombre de réponses du visiteur avant verdict forcé (borné entre 5 et 8).
MAX_TURNS = max(MIN_TURNS, min(MAX_TURNS_LIMIT, _int("MAX_TURNS", 6)))

# --- Sessions ---------------------------------------------------------------
SESSION_TTL_S = _int("SESSION_TTL_S", 1800)
MAX_SESSIONS = _int("MAX_SESSIONS", 1000)

# --- Limites de requêtes (par IP, fenêtre de 60 s) --------------------------
RATE_LIMIT_START_PER_MIN = _int("RATE_LIMIT_START_PER_MIN", 10)
RATE_LIMIT_ANSWER_PER_MIN = _int("RATE_LIMIT_ANSWER_PER_MIN", 30)

# --- CORS -------------------------------------------------------------------
CORS_ORIGINS = [
    o.strip()
    for o in os.getenv(
        "CORS_ORIGINS", "http://localhost:5173,http://localhost:3000"
    ).split(",")
    if o.strip()
]
