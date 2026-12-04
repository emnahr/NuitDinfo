import json
import logging
import time

from config import MAX_TURNS
from prompts.detective_prompt import SYSTEM_PROMPT
from prompts.question_bank import (
    QUESTIONS,
    build_plan,
    public_texts,
    questions_for_slot,
)
from services import fallback, verdict as verdict_rules
from services.llm_service import LLMError, generate_json
from services.session_store import SessionFinished, SessionNotFound, store  # noqa: F401
from services.signals import (
    analyze_turn,
    fact_evidence,
    rule_score,
    summarize_for_llm,
)

logger = logging.getLogger("tara.service")

PLAN = build_plan(MAX_TURNS)

TONE_GUIDE = {
    1: "polite and curious, light teasing",
    2: "openly suspicious, sharper remarks",
    3: "biting and sarcastic, never personal",
}

SLOT_GUIDE = {
    "perception": "Ask about the visitor's immediate physical surroundings right now (for example what is on the floor around them). A pasted AI answer cannot see the room.",
    "anecdote": "Ask for a small, concrete, recent personal anecdote. Demand one precise detail.",
    "constraint": "Give an absurd formatting constraint (only fruit emojis, an exact number of words...) tied to the 2006-2046 time-travel universe.",
    "callback": "Quote a SPECIFIC detail from the visitor's FIRST answer and ask them to explain it or link it to what they said since. If you spot a real contradiction between answers, confront it instead.",
    "final": "Last question: ask why you should believe these answers are genuinely theirs.",
    "free": "Ask an unexpected, personal question adapted to the previous answers, not already asked.",
}


SIGNAL_GUIDE = (
    "words_per_second compare le nombre de mots au temps écoulé depuis l'affichage de la question. "
    "Un humain qui compose et tape son texte reste sous ~0,8 mot/s ; au-delà de 1,2 mot/s sur 20 mots "
    "ou plus, la réponse a très probablement été écrite ailleurs (min_plausible_human_time_s = temps "
    "minimal plausible). paste_detected et keystrokes faibles pour un long texte = copier-coller. "
    "Ces mesures sont des indices fiables mais pas des preuves : un humain peut coller ses propres notes."
)


def tone_level(turn: int, max_turns: int) -> int:
    ratio = turn / max_turns
    return 1 if ratio <= 0.34 else 2 if ratio <= 0.67 else 3


# ---------------------------------------------------------------- start / quit
def start_session() -> dict:
    first = QUESTIONS[0]["question"]
    sid, _ = store.create(first)
    return {
        "session_id": sid,
        "first_question": first,
        "turn": 0,
        "max_turns": MAX_TURNS,
        "degraded": False,
    }


def quit_session(session_id: str) -> dict:
    session = store.get(session_id)
    turn = session["turn"]
    store.delete(session_id)
    return {
        "session_id": session_id,
        "status": "quit",
        "turn": turn,
        "detective_message": fallback.QUIT_MESSAGE,
    }


# ---------------------------------------------------------------- answer
async def process_answer(request) -> dict:
    session = store.get(request.session_id)

    async with session["lock"]:  # une seule requête à la fois par session
        if session["finished"]:
            raise SessionFinished(request.session_id)

        server_ms = int((time.monotonic() - session["question_sent_at"]) * 1000)
        turn = session["turn"] + 1
        sig = analyze_turn(turn, request.answer, request.signals, server_ms)

        # On travaille sur des copies : rien n'est enregistré si ça échoue.
        history = session["history"] + [
            {
                "turn": turn,
                "question": session["current_question"],
                "answer": request.answer,
            }
        ]
        signals = session["signals"] + [sig]

        if turn >= MAX_TURNS:
            result = await _build_verdict(
                session, history, signals, request.session_id, turn
            )
        else:
            result = await _build_next_question(
                session, history, signals, request.session_id, turn
            )

        # Commit de l'état
        session["turn"] = turn
        session["history"] = history
        session["signals"] = signals
        session["last_active"] = time.monotonic()
        if result["status"] == "finished":
            session["finished"] = True
        else:
            session["current_question"] = result["next_question"]
            session["asked"].append(result["next_question"])
            session["question_sent_at"] = time.monotonic()
        if result["degraded"]:
            session["degraded"] = True
        return result


# ---------------------------------------------------------------- prochaine question
async def _build_next_question(session, history, signals, session_id, turn) -> dict:
    slot = PLAN[turn]  # slot de la question suivante (index = nb de réponses reçues)
    tone = tone_level(turn, MAX_TURNS)
    degraded = False
    message = question = None

    if not degraded:
        context = {
            "turn": turn,
            "remaining_answers": MAX_TURNS - turn,
            "tone_level": tone,
            "tone_description": TONE_GUIDE[tone],
            "history": history,
            "behavioral_signals": summarize_for_llm(signals),
            "signal_guide": SIGNAL_GUIDE,
            "next_question_slot": slot,
            "slot_instruction": SLOT_GUIDE.get(slot, SLOT_GUIDE["free"]),
            "already_asked": session["asked"],
            "inspiration_questions": questions_for_slot(slot) or public_texts(),
        }
        messages = [
            {"role": "system", "content": SYSTEM_PROMPT},
            {
                "role": "user",
                "content": (
                    "Analyse la dernière réponse du visiteur puis réagis en personnage. "
                    "Ta réaction DOIT s'appuyer sur un élément précis : une citation courte "
                    "(6 mots maximum) de sa réponse, une contradiction avec une réponse précédente, "
                    "ou un fait mesuré (délai, mots par seconde, collage). Pas de réaction générique. "
                    "Pose ensuite UNE question correspondant au slot demandé, "
                    "adaptée aux réponses précédentes, sans répéter une question déjà posée.\n\n"
                    + json.dumps(context, ensure_ascii=False)
                    + '\n\nRéponds UNIQUEMENT avec ce JSON : {"detective_message": "...", "next_question": "..."}'
                ),
            },
        ]
        try:
            result = await generate_json(messages, temperature=0.8, max_tokens=350)
            message, question = _validate_reaction(result, session["asked"])
        except (LLMError, ValueError) as exc:
            logger.warning("Mode dégradé (tour %d) : %s", turn, exc)
            degraded = True

    if degraded or message is None:
        degraded = True
        message = fallback.fallback_reaction(turn, tone, signals[-1], history[-1]["answer"])
        question = fallback.fallback_question(slot, session["asked"], history[0]["answer"])

    return {
        "session_id": session_id,
        "turn": turn,
        "max_turns": MAX_TURNS,
        "status": "ongoing",
        "detective_message": message,
        "next_question": question,
        "verdict": None,
        "confidence": None,
        "evidence": [],
        "limitations": None,
        "rule_score": None,
        "degraded": degraded,
    }


def _validate_reaction(result: dict, asked: list[str]) -> tuple[str, str]:
    message, question = result.get("detective_message"), result.get("next_question")
    if not isinstance(message, str) or not isinstance(question, str):
        raise ValueError("champs invalides")
    message, question = message.strip(), question.strip()
    if not message or not question:
        raise ValueError("champs vides")
    if question.lower() in {q.strip().lower() for q in asked}:
        raise ValueError("question répétée")
    return message[:500], question[:400]


# ---------------------------------------------------------------- verdict
async def _build_verdict(session, history, signals, session_id, turn) -> dict:
    score, session_flags = rule_score(signals)
    facts = fact_evidence(signals, session_flags)
    final = None
    degraded = False

    if not degraded:
        context = {
            "total_answers": turn,
            "history": history,
            "behavioral_signals": summarize_for_llm(signals),
            "signal_guide": SIGNAL_GUIDE,
            "measured_facts": [f["description"] for f in facts],
            "rule_score_0_100": score,
        }
        messages = [
            {"role": "system", "content": SYSTEM_PROMPT},
            {
                "role": "user",
                "content": (
                    "L'interrogatoire est terminé. Analyse toutes les réponses et les signaux, "
                    "puis rends un verdict argumenté en français (message de 1 à 3 phrases).\n\n"
                    + json.dumps(context, ensure_ascii=False)
                    + """

Réponds UNIQUEMENT avec ce JSON :
{
  "detective_message": "Conclusion finale de T.A.R.A.",
  "verdict": "HUMAN ou AI ou UNCERTAIN",
  "confidence": 70,
  "evidence": [{"turn": 2, "type": "behavioral ou stylistic ou contradiction", "description": "Indice précis observé"}]
}

Règles :
- Ne jamais affirmer une certitude sur le seul style.
- Ne jamais inventer d'indice : cite des numéros de réponse réels.
- Les signaux comportementaux sont des indices, pas des preuves.
- La confiance est un entier entre 0 et 100.
- UNCERTAIN est un verdict valide ; dis-le franchement si tu ne peux pas trancher."""
                ),
            },
        ]
        try:
            raw = await generate_json(messages, temperature=0.2, max_tokens=700)
            final = verdict_rules.finalize(raw, score, session_flags, signals)
        except (LLMError, ValueError) as exc:
            logger.warning("Verdict en mode dégradé : %s", exc)
            degraded = True

    if final is None:
        degraded = True
        v, conf = fallback.rule_based_verdict(score)
        final = {
            "verdict": v,
            "confidence": conf,
            "message": fallback.argued_verdict_message(v, conf, facts),
            "evidence": facts[: verdict_rules.MAX_EVIDENCE],
        }

    return {
        "session_id": session_id,
        "turn": turn,
        "max_turns": MAX_TURNS,
        "status": "finished",
        "detective_message": final["message"],
        "next_question": None,
        "verdict": final["verdict"],
        "confidence": final["confidence"],
        "evidence": final["evidence"],
        "limitations": verdict_rules.LIMITATIONS,
        "rule_score": score,
        "degraded": degraded,
    }
