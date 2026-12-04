import asyncio
import time
from uuid import uuid4

from config import MAX_SESSIONS, SESSION_TTL_S


class SessionNotFound(Exception):
    pass


class SessionFinished(Exception):
    pass


class CapacityError(Exception):
    pass


class SessionStore:
    """Stockage en mémoire avec expiration (TTL) et plafond de sessions."""

    def __init__(self, ttl_s: int = SESSION_TTL_S, max_sessions: int = MAX_SESSIONS):
        self.ttl_s = ttl_s
        self.max_sessions = max_sessions
        self._data: dict[str, dict] = {}

    def _purge(self) -> None:
        now = time.monotonic()
        expired = [k for k, v in self._data.items() if now - v["last_active"] > self.ttl_s]
        for k in expired:
            del self._data[k]

    def create(self, first_question: str) -> tuple[str, dict]:
        self._purge()
        if len(self._data) >= self.max_sessions:
            raise CapacityError("Trop de sessions actives")
        sid = str(uuid4())
        session = {
            "turn": 0,
            "history": [],
            "signals": [],
            "asked": [first_question],
            "current_question": first_question,
            "question_sent_at": time.monotonic(),
            "last_active": time.monotonic(),
            "finished": False,
            "degraded": False,
            "lock": asyncio.Lock(),
        }
        self._data[sid] = session
        return sid, session

    def get(self, sid: str) -> dict:
        self._purge()
        session = self._data.get(sid)
        if session is None:
            raise SessionNotFound(sid)
        return session

    def delete(self, sid: str) -> None:
        self._data.pop(sid, None)

    def clear(self) -> None:
        self._data.clear()


store = SessionStore()
