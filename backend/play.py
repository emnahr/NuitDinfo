"""Partie de test dans le terminal.

Sous Windows, le script lit le clavier touche par touche : il distingue ce que tu
TAPES de ce que tu COLLES (une rafale de caractères en quelques millisecondes),
comme le fera le navigateur avec l'événement `paste`. Tu peux donc coller de
vraies réponses d'IA sans option. `--paste` force la détection de collage
(utile hors Windows). Toute la partie est enregistrée dans partie.txt.
"""

import sys
import time

import httpx

BASE = "http://127.0.0.1:8000/api/detective"
BURST_GAP_S = 0.03  # deux caractères séparés de moins de 30 ms : pas une frappe humaine
BURST_MIN_CHARS = 10  # une rafale d'au moins 10 caractères = collage


class AnswerBuffer:
    """Reconstruit la réponse et les signaux (frappes, collage) à partir des touches."""

    def __init__(self):
        self.chars: list[str] = []
        self.typed_keys = 0
        self.burst_chars = 0
        self._in_burst = False

    def feed(self, ch: str, gap_s: float) -> bool:
        """Renvoie True quand la réponse est validée (Entrée tapée à la main)."""
        fast = gap_s < BURST_GAP_S and bool(self.chars or self.typed_keys)
        if fast:
            self.burst_chars += 1
        if ch in ("\r", "\n"):
            if fast:  # saut de ligne à l'intérieur d'un collage : on le garde comme espace
                self.chars.append(" ")
                return False
            return True
        if ch in ("\b", "\x7f"):
            if self.chars:
                self.chars.pop()
            self.typed_keys += 1
            return False
        self.chars.append(ch)
        if not fast:
            self.typed_keys += 1
        return False

    @property
    def paste_detected(self) -> bool:
        return self.burst_chars >= BURST_MIN_CHARS

    @property
    def keystrokes(self) -> int:
        return self.typed_keys + (2 if self.paste_detected else 0)  # Ctrl+V = 2 touches

    @property
    def text(self) -> str:
        return "".join(self.chars).strip()


def read_answer_windows() -> AnswerBuffer:
    import msvcrt

    buf = AnswerBuffer()
    sys.stdout.write("Toi : ")
    sys.stdout.flush()
    last = time.perf_counter()
    while True:
        ch = msvcrt.getwch()
        now = time.perf_counter()
        gap, last = now - last, now
        if ch in ("\x00", "\xe0"):  # touches spéciales (flèches...) : ignorées
            msvcrt.getwch()
            continue
        if ch == "\x03":
            raise KeyboardInterrupt
        if "\ud800" <= ch <= "\udbff":  # emoji : deux moitiés UTF-16 à recoller
            low = msvcrt.getwch()
            ch = (ch + low).encode("utf-16", "surrogatepass").decode("utf-16")
        if buf.feed(ch, gap):
            sys.stdout.write("\n")
            return buf
        if ch in ("\b", "\x7f"):
            sys.stdout.write("\b \b")
        elif ch not in ("\r", "\n"):
            sys.stdout.write(ch)
        sys.stdout.flush()


def read_answer_plain(force_paste: bool) -> AnswerBuffer:
    text = input("Toi : ").strip()
    buf = AnswerBuffer()
    buf.chars = list(text)
    buf.typed_keys = len(text)
    if force_paste:
        buf.burst_chars, buf.typed_keys = BURST_MIN_CHARS, 0
    return buf


def main() -> None:
    force_paste = "--paste" in sys.argv
    use_keys = sys.platform == "win32" and sys.stdin.isatty() and not force_paste
    c = httpx.Client(timeout=60)
    log = open("partie.txt", "w", encoding="utf-8")

    def out(text: str = "") -> None:
        print(text)
        log.write(text + "\n")
        log.flush()

    d = c.post(f"{BASE}/start").json()
    sid = d["session_id"]
    out(f"T.A.R.A. : {d['first_question']}\n")

    while True:
        t0 = time.time()
        buf = read_answer_windows() if use_keys else read_answer_plain(force_paste)
        if not buf.text:
            continue
        ms = int((time.time() - t0) * 1000)
        words = len(buf.text.split())
        log.write(f"Toi : {buf.text}\n")
        out(
            f"   [signaux envoyés : collé={'oui' if buf.paste_detected else 'non'}, "
            f"{buf.keystrokes} frappes, {words} mots, {ms / 1000:.0f} s]"
        )
        r = c.post(
            f"{BASE}/answer",
            json={
                "session_id": sid,
                "answer": buf.text,
                "signals": {
                    "response_time_ms": ms,
                    "paste_detected": buf.paste_detected,
                    "keystroke_count": buf.keystrokes,
                },
            },
        )
        if r.status_code != 200:
            out(f"ERREUR {r.status_code} {r.text}")
            break
        d = r.json()
        out(
            f"\nT.A.R.A. : {d['detective_message']}  "
            f"[dégradé={d['degraded']}, tour {d['turn']}/{d['max_turns']}]"
        )
        if d["status"] == "finished":
            out(f"\nVERDICT {d['verdict']} ({d['confidence']} %) | score signaux {d['rule_score']}")
            for e in d["evidence"]:
                out(f" - [{e['type']}] réponse {e['turn']} : {e['description']}")
            out("Limites : " + d["limitations"])
            break
        out(f"\nT.A.R.A. : {d['next_question']}\n")


if __name__ == "__main__":
    main()
