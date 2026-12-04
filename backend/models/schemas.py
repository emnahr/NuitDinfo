from typing import Literal

from pydantic import BaseModel, Field, field_validator


class BehavioralSignals(BaseModel):
    """Signaux mesurés par le navigateur. Ce sont des indices, pas des preuves :
    le backend mesure lui-même le délai et recalcule mots/caractères."""

    response_time_ms: int = Field(default=0, ge=0)  # informatif (côté client)
    paste_detected: bool = False
    keystroke_count: int | None = Field(default=None, ge=0)
    # Conservés pour compatibilité avec le front ; ignorés par le backend.
    word_count: int | None = Field(default=None, ge=0)
    char_count: int | None = Field(default=None, ge=0)


class DetectiveRequest(BaseModel):
    session_id: str = Field(min_length=8, max_length=64)
    answer: str = Field(min_length=1, max_length=3000)
    signals: BehavioralSignals = Field(default_factory=BehavioralSignals)

    @field_validator("answer")
    @classmethod
    def answer_not_blank(cls, v: str) -> str:
        v = v.strip()
        if not v:
            raise ValueError("La réponse ne peut pas être vide.")
        return v


class QuitRequest(BaseModel):
    session_id: str = Field(min_length=8, max_length=64)


class Evidence(BaseModel):
    turn: int
    type: Literal["behavioral", "stylistic", "contradiction"]
    description: str


class StartResponse(BaseModel):
    session_id: str
    first_question: str
    turn: int = 0  # nombre de réponses déjà reçues
    max_turns: int
    degraded: bool = False


class DetectiveResponse(BaseModel):
    session_id: str
    turn: int  # nombre de réponses reçues
    max_turns: int
    status: Literal["ongoing", "finished"]
    detective_message: str
    next_question: str | None = None
    verdict: Literal["HUMAN", "AI", "UNCERTAIN"] | None = None
    confidence: int | None = None
    evidence: list[Evidence] = []
    limitations: str | None = None
    rule_score: int | None = None  # 0-100 : suspicion issue des signaux mesurés
    degraded: bool = False  # True si le LLM était indisponible (mode règles)


class QuitResponse(BaseModel):
    session_id: str
    status: Literal["quit"] = "quit"
    turn: int
    detective_message: str
