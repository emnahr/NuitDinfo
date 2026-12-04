import time
from collections import defaultdict, deque

from fastapi import HTTPException, Request


class RateLimiter:
    """Fenêtre glissante par IP, en mémoire. Utilisable comme dépendance FastAPI."""

    def __init__(self, limit: int, window_s: int = 60):
        self.limit = limit
        self.window_s = window_s
        self._hits: dict[str, deque] = defaultdict(deque)

    def reset(self) -> None:
        self._hits.clear()

    async def __call__(self, request: Request) -> None:
        ip = request.client.host if request.client else "unknown"
        now = time.monotonic()
        hits = self._hits[ip]
        while hits and now - hits[0] > self.window_s:
            hits.popleft()
        if len(hits) >= self.limit:
            retry = max(1, int(self.window_s - (now - hits[0])))
            raise HTTPException(
                status_code=429,
                detail="Trop de requêtes, réessaie dans un instant.",
                headers={"Retry-After": str(retry)},
            )
        hits.append(now)
        if len(self._hits) > 5000:  # évite la croissance infinie
            for k in [k for k, v in self._hits.items() if not v]:
                del self._hits[k]
