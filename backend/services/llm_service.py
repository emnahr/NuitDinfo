import json
import logging
import re
import time

import httpx

from config import (
    LLM_JSON_MODE,
    LLM_TIMEOUT_S,
    OPENROUTER_API_KEY,
    OPENROUTER_BASE_URL,
    OPENROUTER_MODEL,
)

logger = logging.getLogger("tara.llm")


class LLMError(Exception):
    """Le LLM est indisponible ou a renvoyé une réponse inexploitable."""


async def generate_response(messages: list, temperature: float = 0.7, max_tokens: int = 600) -> str:
    if not OPENROUTER_API_KEY:
        raise LLMError("OPENROUTER_API_KEY non configurée")

    url = f"{OPENROUTER_BASE_URL}/chat/completions"
    headers = {
        "Authorization": f"Bearer {OPENROUTER_API_KEY}",
        "Content-Type": "application/json",
        "X-Title": "T.A.R.A. Detective",
    }
    payload = {
        "model": OPENROUTER_MODEL,
        "messages": messages,
        "temperature": temperature,
        "max_tokens": max_tokens,
    }
    if LLM_JSON_MODE:
        payload["response_format"] = {"type": "json_object"}

    started = time.monotonic()
    try:
        async with httpx.AsyncClient(timeout=LLM_TIMEOUT_S) as client:
            response = await client.post(url, headers=headers, json=payload)
            response.raise_for_status()
            data = response.json()
            content = data["choices"][0]["message"]["content"]
            logger.info("LLM ok en %.1fs (%s)", time.monotonic() - started, OPENROUTER_MODEL)
            return content
    except (httpx.HTTPError, KeyError, IndexError, ValueError) as exc:
        detail = ""
        resp = getattr(exc, "response", None)
        if resp is not None:
            detail = f" HTTP {resp.status_code} {resp.text[:200]}"
        logger.warning(
            "LLM échec après %.1fs : %s%s", time.monotonic() - started, type(exc).__name__, detail
        )
        raise LLMError(f"Appel LLM échoué : {type(exc).__name__}{detail}") from exc


_FENCE_RE = re.compile(r"^```(?:json)?\s*|\s*```$", re.I)


def extract_json(raw: str) -> dict:
    """Extrait un objet JSON d'une réponse de LLM (balises ```json, texte autour)."""
    if not isinstance(raw, str):
        raise ValueError("Réponse LLM non textuelle")
    text = _FENCE_RE.sub("", raw.strip()).strip()
    try:
        obj = json.loads(text)
    except json.JSONDecodeError:
        start, end = text.find("{"), text.rfind("}")
        if start == -1 or end <= start:
            raise ValueError("Aucun JSON dans la réponse LLM")
        obj = json.loads(text[start : end + 1])
    if not isinstance(obj, dict):
        raise ValueError("Le JSON n'est pas un objet")
    return obj


async def generate_json(messages: list, temperature: float = 0.7, max_tokens: int = 600) -> dict:
    """Appelle le LLM et renvoie un dict. Un seul retry si le JSON est invalide
    (les erreurs réseau/HTTP ne sont pas rejouées : on bascule en mode dégradé)."""
    last_error: Exception | None = None
    for attempt in range(2):
        raw = await generate_response(
            messages, temperature=temperature if attempt == 0 else 0.2, max_tokens=max_tokens
        )
        try:
            return extract_json(raw)
        except (ValueError, json.JSONDecodeError) as exc:
            last_error = exc
            logger.warning("JSON LLM invalide (tentative %d)", attempt + 1)
    raise LLMError("JSON invalide après retry") from last_error
