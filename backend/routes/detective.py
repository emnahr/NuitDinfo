from fastapi import APIRouter, Depends, HTTPException

from config import RATE_LIMIT_ANSWER_PER_MIN, RATE_LIMIT_START_PER_MIN
from models.schemas import (
    DetectiveRequest,
    DetectiveResponse,
    QuitRequest,
    QuitResponse,
    StartResponse,
)
from services.detective_service import process_answer, quit_session, start_session
from services.rate_limiter import RateLimiter
from services.session_store import CapacityError, SessionFinished, SessionNotFound

router = APIRouter(prefix="/api/detective", tags=["T.A.R.A. Detective"])

start_limiter = RateLimiter(RATE_LIMIT_START_PER_MIN)
answer_limiter = RateLimiter(RATE_LIMIT_ANSWER_PER_MIN)


@router.post("/start", response_model=StartResponse, dependencies=[Depends(start_limiter)])
async def start():
    """Ouvre un interrogatoire et renvoie la première question."""
    try:
        return start_session()
    except CapacityError:
        raise HTTPException(503, "Le contrôle temporel est saturé, réessaie plus tard.")


@router.post("/answer", response_model=DetectiveResponse, dependencies=[Depends(answer_limiter)])
async def answer(request: DetectiveRequest):
    """Traite une réponse : réplique + question suivante, ou verdict au dernier tour."""
    try:
        return await process_answer(request)
    except SessionNotFound:
        raise HTTPException(404, "Session introuvable ou expirée.")
    except SessionFinished:
        raise HTTPException(409, "Cet interrogatoire est déjà terminé.")


@router.post("/quit", response_model=QuitResponse, dependencies=[Depends(answer_limiter)])
async def quit_interrogation(request: QuitRequest):
    """Le visiteur quitte l'interrogatoire : la session est supprimée, sans verdict."""
    try:
        return quit_session(request.session_id)
    except SessionNotFound:
        raise HTTPException(404, "Session introuvable ou expirée.")
