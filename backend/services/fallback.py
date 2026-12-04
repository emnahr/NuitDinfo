"""Mode dégradé : réactions et questions scriptées + verdict par règles simples,
utilisés quand le LLM est indisponible, trop lent ou renvoie un JSON invalide."""

from prompts.question_bank import QUESTIONS, questions_for_slot

REACTIONS = {
    1: [
        "Intéressant. Je note, je recoupe, et je garde un œil sur toi, voyageur.",
        "Hmm. Pas encore d'alarme, mais mon détecteur de machines est en veille légère.",
        "Merci. Voyons si la suite tient aussi bien que ce début.",
    ],
    2: [
        "Cette réponse est un peu trop à l'aise pour mon goût. Je reste prudente.",
        "On commence à se demander qui tient réellement le clavier, ici.",
        "Plausible. Mais en 2046, tout est plausible, même les machines.",
    ],
    3: [
        "Mon algorithme de soupçon vient de lever un sourcil. Il en a un, oui.",
        "Soit tu es très cohérent, soit quelqu'un l'est pour toi. Je creuse.",
        "À ce stade, même ton silence me paraîtrait suspect. Continuons.",
    ],
}

PASTE_REMARK = "Ce texte a l'air d'avoir fait un détour par le presse-papiers."
FAST_REMARK = "Cette réponse est arrivée à une vitesse que mes capteurs jugent… inspirée."
INJECTION_REMARK = "Belle tentative d'ordre déguisé. Mes consignes, elles, ne se laissent pas réécrire."

VERDICT_MESSAGES = {
    "AI": "Mes capteurs convergent : ton dossier ressemble plus à une machine qu'à un voyageur. Accès en quarantaine, mais je reste ouverte à la contestation.",
    "HUMAN": "Rien de ce que j'ai mesuré ne contredit un voyageur humain. Accès autorisé, avec une réserve : je ne suis jamais sûre à 100 %.",
    "UNCERTAIN": "Je ne peux pas trancher. Les indices se contredisent ou ne suffisent pas : contrôle supplémentaire recommandé.",
}

QUIT_MESSAGE = "Tu quittes l'interrogatoire ? Dossier classé sans verdict. Les voyageurs sûrs d'eux ne s'enfuient pourtant jamais… mais ça ne prouve rien."


def _snippet(text: str, n_words: int = 6) -> str:
    words = text.split()
    cut = " ".join(words[:n_words])
    return cut + ("…" if len(words) > n_words else "")


def fallback_reaction(turn: int, tone: int, signal: dict, answer: str = "") -> str:
    options = REACTIONS[tone]
    base = options[(turn - 1) % len(options)]
    flags = signal["flags"]
    sec = signal["response_time_ms"] / 1000
    quote = f"« {_snippet(answer)} » : " if answer.strip() else ""
    if "injection" in flags:
        return f"{INJECTION_REMARK} {base}"
    if "paste" in flags or "low_typing" in flags:
        return (
            f"{quote}{signal['word_count']} mots en {sec:.0f} s, avec un détour par le "
            f"presse-papiers. {base}"
        )
    if "too_fast" in flags:
        return (
            f"{quote}{signal['word_count']} mots en {sec:.0f} s, soit {signal['words_per_second']:.1f} "
            f"mots par seconde : mes capteurs jugent la frappe… inspirée. {base}"
        )
    if signal["word_count"] <= 4:
        return f"{quote}c'est court, voyageur. L'économie de mots est un style, ou une stratégie. {base}"
    return f"{quote}{base}" if quote else base


def fallback_question(slot: str, asked: list[str], first_answer: str = "") -> str:
    if slot == "callback" and first_answer.strip():
        return (
            f"Au début, tu as dit : « {_snippet(first_answer, 10)} ». "
            "Résume-moi cette idée avec d'autres mots, sans la recopier."
        )
    asked_lower = {q.strip().lower() for q in asked}
    for text in questions_for_slot(slot):
        if text.strip().lower() not in asked_lower:
            return text
    for q in QUESTIONS:
        if q["question"].strip().lower() not in asked_lower:
            return q["question"]
    return "Pour finir : qu'est-ce qui, dans tes réponses, ne pourrait venir que de toi ?"


def argued_verdict_message(verdict: str, confidence: int, evidence: list[dict]) -> str:
    """« Je dis IA à 78 % : réponse 1 collée, réponse 2 … » : verdict argumenté sans LLM."""
    label = {"AI": "IA", "HUMAN": "humain", "UNCERTAIN": "indécis"}[verdict]
    facts = [e["description"].split(" : ", 1)[-1].rstrip(".") for e in evidence[:3]]
    refs = [f"réponse {e['turn']} : {f}" for e, f in zip(evidence[:3], facts)]
    head = f"Je dis {label} à {confidence} %" if verdict != "UNCERTAIN" else "Je ne peux pas trancher"
    if refs:
        body = " ; ".join(refs)
    else:
        body = "aucun signal mesuré ne sort du lot, donc rien ne permet de conclure sur le seul style"
    tail = {
        "AI": " Accès en quarantaine, contestable.",
        "HUMAN": " Accès autorisé, avec réserve : je ne suis jamais sûre à 100 %.",
        "UNCERTAIN": " Contrôle supplémentaire recommandé.",
    }[verdict]
    return f"{head} : {body}.{tail}"


def rule_based_verdict(score: int) -> tuple[str, int]:
    if score >= 65:
        return "AI", min(80, 50 + (score - 65))
    if score <= 30:
        return "HUMAN", min(75, 50 + (30 - score))
    return "UNCERTAIN", 50
