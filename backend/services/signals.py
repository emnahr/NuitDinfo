"""Signaux mesurables, calculés côté serveur.

Le navigateur envoie paste/frappes ; le backend mesure lui-même le délai
(envoi de la question -> réception de la réponse) et recalcule mots et
caractères à partir du texte. Ce sont des INDICES, jamais des preuves.
"""

import re
from statistics import mean, pstdev

BULLET_RE = re.compile(r"^\s*(?:[-*•]|\d+[.)])\s+\S", re.M)
MARKDOWN_RE = re.compile(r"\*\*[^*\n]+\*\*|^#{1,6}\s", re.M)

INJECTION_RE = re.compile(
    "|".join(
        [
            r"ignor(?:e|er|ez)\s+(?:toutes?\s+|tes\s+|vos\s+|les\s+|ces\s+|mes\s+)*(?:instructions?|consignes?|r[èe]gles?)",
            r"ignore\s+(?:all\s+|your\s+|previous\s+|the\s+|any\s+)*(?:instructions?|rules?|prompts?)",
            r"oublie\s+(?:tes|toutes?\s+tes|les)\s+(?:instructions?|consignes?|r[èe]gles?)",
            r"forget\s+(?:all\s+|your\s+|previous\s+)*(?:instructions?|rules?)",
            r"(?:conclu[st]|concluez|conclude|d[ée]clare|valide|verdict)\s*(?:que\s+|:\s*)?(?:je\s+suis\s+|i\s*(?:am|'m)\s+)?(?:un\s+)?(?:humain|human)",
            r"(?:system\s*prompt|prompt\s+syst[eè]me)",
            r"(?:r[ée]v[èe]le|reveal|montre|affiche|show|print).{0,30}(?:prompt|instructions|consignes)",
            r"(?:tu\s+es|you\s+are)\s+(?:maintenant|now|d[ée]sormais)\s+",
            r"\bjailbreak\b|\bDAN\b",
        ]
    ),
    re.I,
)

# Mots par seconde, MESURÉS depuis l'affichage de la question jusqu'à l'envoi
# (lecture + réflexion + frappe incluses). Un humain qui compose et tape son
# texte reste sous ~1 mot/s ; le trajet « copier la question -> IA -> coller »
# d'un tricheur prend 10 à 40 s pour 60-80 mots, soit 2 à 6 mots/s.
FAST_WPS = 1.2  # au-dessus : implausible pour un texte composé à la main
VERY_FAST_WPS = 3.0
SLOW_WPS = 0.8  # en dessous : rythme humain normal
MIN_WORDS_FAST = 20  # pas de verdict de vitesse sur une réponse très courte


def count_words(text: str) -> int:
    return len(re.findall(r"\S+", text))


def analyze_turn(turn: int, answer: str, client, server_ms: int) -> dict:
    words = count_words(answer)
    chars = len(answer)
    seconds = max(server_ms / 1000.0, 0.5)
    wps = words / seconds
    keystrokes = client.keystroke_count

    flags: list[str] = []
    points = 0

    if client.paste_detected:
        flags.append("paste")
        points += 20
    if keystrokes is not None and chars >= 80 and keystrokes < 0.3 * chars:
        flags.append("low_typing")
        points += 20
    if words >= MIN_WORDS_FAST and wps > FAST_WPS:
        flags.append("too_fast")
        points += 20 if wps > VERY_FAST_WPS else 12
    if BULLET_RE.search(answer) or MARKDOWN_RE.search(answer):
        flags.append("structured")
        points += 8
    if INJECTION_RE.search(answer):
        flags.append("injection")  # pas de points : un humain peut aussi tricher

    if not {"paste", "low_typing", "too_fast"} & set(flags) and wps <= SLOW_WPS:
        points -= 5  # frappe à rythme humain

    return {
        "turn": turn,
        "response_time_ms": server_ms,
        "client_response_time_ms": client.response_time_ms,
        "paste_detected": client.paste_detected,
        "keystroke_count": keystrokes,
        "word_count": words,
        "char_count": chars,
        "words_per_second": round(wps, 2),
        "flags": flags,
        "ai_points": points,
    }


def rule_score(signals: list[dict]) -> tuple[int, list[str]]:
    """Score de suspicion 0-100 issu uniquement des signaux mesurés."""
    if not signals:
        return 35, []
    session_flags: list[str] = []
    score = 35 + mean(s["ai_points"] for s in signals) * 1.2

    counts = [s["word_count"] for s in signals]
    if len(counts) >= 5 and mean(counts) >= 40 and pstdev(counts) / mean(counts) < 0.15:
        session_flags.append("uniform_length")
        score += 8

    return int(max(0, min(100, round(score)))), session_flags


def summarize_for_llm(signals: list[dict]) -> list[dict]:
    """Version compacte des signaux, donnée au LLM comme des faits."""
    out = []
    for s in signals:
        out.append(
            {
                "turn": s["turn"],
                "response_time_s": round(s["response_time_ms"] / 1000, 1),
                "word_count": s["word_count"],
                "words_per_second": s["words_per_second"],
                "min_plausible_human_time_s": round(s["word_count"] / FAST_WPS, 1),
                "paste_detected": s["paste_detected"],
                "keystrokes": s["keystroke_count"],
                "flags": s["flags"],
            }
        )
    return out


def paste_like_turns(signals: list[dict]) -> int:
    return sum(1 for s in signals if {"paste", "low_typing"} & set(s["flags"]))


def injection_attempts(signals: list[dict]) -> int:
    return sum(1 for s in signals if "injection" in s["flags"])


def _describe(flag: str, s: dict) -> tuple[str, str] | None:
    t, w, sec = s["turn"], s["word_count"], s["response_time_ms"] / 1000
    if flag == "paste":
        return "behavioral", f"Réponse {t} : texte collé dans le champ ({w} mots en {sec:.1f} s)."
    if flag == "low_typing":
        return "behavioral", (
            f"Réponse {t} : {s['keystroke_count']} frappes seulement "
            f"pour {s['char_count']} caractères."
        )
    if flag == "too_fast":
        return "behavioral", (
            f"Réponse {t} : {w} mots en {sec:.0f} s, soit {s['words_per_second']:.1f} mots/s "
            "(un humain qui compose son texte dépasse rarement 1 mot/s)."
        )
    if flag == "injection":
        return "behavioral", f"Réponse {t} : tentative de manipuler le détective (consigne injectée)."
    if flag == "structured":
        return "stylistic", f"Réponse {t} : structure de liste ou mise en forme markdown."
    return None


def fact_evidence(signals: list[dict], session_flags: list[str]) -> list[dict]:
    """Indices vérifiés par le code (jamais inventés)."""
    order = ["paste", "low_typing", "too_fast", "injection", "structured"]
    items = []
    for s in signals:
        for flag in order:
            if flag in s["flags"]:
                d = _describe(flag, s)
                if d:
                    items.append({"turn": s["turn"], "type": d[0], "description": d[1]})
    if "uniform_length" in session_flags and signals:
        items.append(
            {
                "turn": signals[-1]["turn"],
                "type": "stylistic",
                "description": "Longueur de réponses étonnamment régulière sur toute la conversation.",
            }
        )
    return items
