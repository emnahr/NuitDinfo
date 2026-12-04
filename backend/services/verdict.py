"""Validation et calibration du verdict renvoyé par le LLM.

Le LLM propose ; le code dispose. Aucun verdict ne sort sans passer par ici :
confiance plafonnée, indices invérifiables écartés, verdict adouci quand les
signaux mesurés le contredisent.
"""

import re

from services.fallback import VERDICT_MESSAGES
from services.signals import fact_evidence, injection_attempts, paste_like_turns

VERDICTS = {"HUMAN", "AI", "UNCERTAIN"}
EVIDENCE_TYPES = {"behavioral", "stylistic", "contradiction"}
MAX_CONFIDENCE = 90
MAX_EVIDENCE = 6

LIMITATIONS = (
    "Les signaux (délai, collage, frappes) viennent du navigateur et peuvent être "
    "falsifiés ; une réponse d'IA retapée à la main est indétectable. "
    "Ce verdict est une estimation fondée sur des indices, pas une preuve."
)

_PASTE_CLAIM_RE = re.compile(r"coll[ée]|paste|copi[ée]|presse-papiers", re.I)


def parse_payload(raw: dict) -> dict:
    """Valide la structure du verdict LLM. Lève ValueError si inexploitable."""
    verdict = str(raw.get("verdict", "")).strip().upper()
    if verdict not in VERDICTS:
        raise ValueError("verdict invalide")

    conf = raw.get("confidence")
    if isinstance(conf, bool) or not isinstance(conf, (int, float)):
        raise ValueError("confiance invalide")
    conf = int(max(0, min(100, round(conf))))

    message = raw.get("detective_message")
    if not isinstance(message, str) or not message.strip():
        raise ValueError("message vide")

    evidence = raw.get("evidence", [])
    if not isinstance(evidence, list):
        raise ValueError("evidence invalide")

    return {
        "verdict": verdict,
        "confidence": conf,
        "message": message.strip()[:700],
        "evidence": evidence,
    }


def validate_evidence(items: list, signals: list[dict]) -> list[dict]:
    """Ne garde que les indices du LLM qui tiennent face aux signaux réels."""
    by_turn = {s["turn"]: s for s in signals}
    valid = []
    for item in items:
        if not isinstance(item, dict):
            continue
        turn, desc = item.get("turn"), item.get("description")
        if isinstance(turn, bool) or not isinstance(turn, int) or turn not in by_turn:
            continue
        if not isinstance(desc, str) or not desc.strip():
            continue
        # Un « texte collé » doit correspondre à un signal mesuré à ce tour.
        if _PASTE_CLAIM_RE.search(desc) and not {"paste", "low_typing"} & set(by_turn[turn]["flags"]):
            continue
        etype = item.get("type")
        valid.append(
            {
                "turn": turn,
                "type": etype if etype in EVIDENCE_TYPES else "stylistic",
                "description": desc.strip()[:300],
            }
        )
    return valid


def calibrate(verdict: str, conf: int, score: int, signals: list[dict]) -> tuple[str, int]:
    conf = min(conf, MAX_CONFIDENCE)
    pasted = paste_like_turns(signals)

    # Faits mesurés dominants (collage sur au moins la moitié des tours et score
    # élevé) : le LLM ne peut pas conclure « humain » ni « indécis ».
    if score >= 75 and pasted * 2 >= len(signals) and verdict != "AI":
        return "AI", max(60, min(85, 60 + (score - 75) // 2))

    # Les signaux mesurés contredisent « humain » : on n'affirme pas.
    if verdict == "HUMAN" and score >= 60:
        verdict, conf = "UNCERTAIN", min(conf, 55)
    # Accuser sans aucun signal comportemental : confiance plafonnée.
    if verdict == "AI" and pasted == 0:
        conf = min(conf, 70 if score <= 25 else 75)
    # Une tentative d'injection ne doit jamais récompenser un « humain » sûr de lui.
    if verdict == "HUMAN" and injection_attempts(signals) > 0:
        conf = min(conf, 70)
    # On ne peut jamais prouver qu'un visiteur est humain : confiance plafonnée.
    if verdict == "HUMAN":
        conf = min(conf, 80)
    # Trop peu de confiance = pas de verdict.
    if verdict in {"HUMAN", "AI"} and conf < 45:
        verdict = "UNCERTAIN"
    return verdict, conf


def finalize(raw: dict, score: int, session_flags: list[str], signals: list[dict]) -> dict:
    """LLM brut -> verdict final calibré avec indices vérifiés."""
    parsed = parse_payload(raw)
    verdict, conf = calibrate(parsed["verdict"], parsed["confidence"], score, signals)

    message = parsed["message"]
    if verdict != parsed["verdict"]:
        # Le texte du LLM parlerait d'un autre verdict : on le remplace.
        message = VERDICT_MESSAGES[verdict]

    facts = fact_evidence(signals, session_flags)
    llm_items = validate_evidence(parsed["evidence"], signals)
    seen = {(e["turn"], e["description"]) for e in facts}
    merged = facts[:4] + [e for e in llm_items if (e["turn"], e["description"]) not in seen]
    return {
        "verdict": verdict,
        "confidence": conf,
        "message": message,
        "evidence": merged[:MAX_EVIDENCE],
    }
