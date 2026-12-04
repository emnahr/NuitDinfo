import { useCallback, useEffect, useRef, useState } from 'react';

type Msg = { from: 'tara' | 'me'; text: string };
type Verdict = {
  verdict: 'HUMAN' | 'AI' | 'UNCERTAIN';
  confidence: number | null;
  evidence: { turn: number; type: string; description: string }[];
  limitations: string | null;
  degraded: boolean;
};

export function TaraChat({
  onClose,
  onAuthenticated,
}: {
  onClose: () => void;
  onAuthenticated: () => void;
}) {
  const [sid, setSid] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [turn, setTurn] = useState({ n: 0, max: 0 });

  const t0 = useRef(Date.now());
  const keys = useRef(0);
  const pasted = useRef(false);
  const bottom = useRef<HTMLDivElement | null>(null);

  const start = useCallback(async () => {
    setError(''); setVerdict(null); setMsgs([]); setBusy(true);
    try {
      const r = await fetch('/api/detective/start', { method: 'POST' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const d = await r.json();
      setSid(d.session_id);
      setTurn({ n: d.turn, max: d.max_turns });
      setMsgs([{ from: 'tara', text: d.first_question }]);
      t0.current = Date.now(); keys.current = 0; pasted.current = false;
    } catch (e: any) {
      setError('T.A.R.A. injoignable (' + e.message + '). Le backend tourne-t-il sur le port 8000 ?');
    } finally { setBusy(false); }
  }, []);

  useEffect(() => { start(); }, [start]);
  useEffect(() => { bottom.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, verdict]);

  async function send() {
    const answer = input.trim();
    if (!answer || !sid || busy) return;
    setBusy(true); setError('');
    const signals = {
      response_time_ms: Date.now() - t0.current,
      paste_detected: pasted.current,
      keystroke_count: keys.current,
    };
    try {
      const r = await fetch('/api/detective/answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session_id: sid, answer, signals }),
      });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const d = await r.json();
      setMsgs((m) => [
        ...m,
        { from: 'me', text: answer },
        { from: 'tara', text: d.detective_message },
        ...(d.next_question ? [{ from: 'tara' as const, text: d.next_question }] : []),
      ]);
      setInput('');
      setTurn({ n: d.turn, max: d.max_turns });
      if (d.status === 'finished') {
        setVerdict(d);
        if (d.verdict === 'HUMAN' && d.degraded === false) {
          onAuthenticated();
        }
      }
      t0.current = Date.now(); keys.current = 0; pasted.current = false;
    } catch (e: any) {
      // Tour non enregistré côté serveur : on garde le texte pour réessayer.
      setError('Échec de l’envoi (' + e.message + '). Réessaie.');
    } finally { setBusy(false); }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="flex h-[80vh] w-full max-w-2xl flex-col border border-cyan-300/30 bg-[#07090e] text-stone-100">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <span className="font-mono-archival text-xs tracking-widest text-cyan-200">
            T.A.R.A. — INTERROGATOIRE {turn.max ? `${turn.n}/${turn.max}` : ''}
          </span>
          <button onClick={onClose} className="text-xs text-stone-300 hover:text-white">Fermer ✕</button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm">
          {msgs.map((m, i) => (
            <p key={i} className={m.from === 'me' ? 'ml-auto max-w-[80%] text-right text-amber-200' : 'max-w-[85%] text-stone-100'}>
              {m.text}
            </p>
          ))}
          {busy && <p className="text-xs text-stone-400">T.A.R.A. analyse…</p>}
          {error && <p className="text-xs text-red-400">{error}</p>}
          {verdict && (
            <div className="border border-cyan-300/30 p-3 text-xs">
              <p className="mb-1 text-base font-semibold text-white">
                Verdict : {verdict.verdict} {verdict.confidence != null && `(${verdict.confidence}%)`}
              </p>
              <ul className="list-disc pl-4 text-stone-300">
                {verdict.evidence.map((e, i) => <li key={i}>[tour {e.turn}] {e.description}</li>)}
              </ul>
              {verdict.limitations && <p className="mt-2 italic text-stone-400">{verdict.limitations}</p>}
              <button onClick={start} className="mt-3 border border-white/20 px-3 py-1 hover:border-cyan-200/70">Rejouer</button>
            </div>
          )}
          <div ref={bottom} />
        </div>

        {!verdict && (
          <div className="flex gap-2 border-t border-white/10 p-3">
            <input
              value={input}
              disabled={busy || !sid}
              onChange={(e) => setInput(e.target.value)}
              onPaste={() => { pasted.current = true; }}
              onKeyDown={(e) => { keys.current++; if (e.key === 'Enter') send(); }}
              placeholder="Ta réponse…"
              className="flex-1 border border-white/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-cyan-300/60"
            />
            <button onClick={send} disabled={busy || !sid} className="border border-cyan-300/40 px-4 text-xs text-cyan-100 disabled:opacity-40">
              Envoyer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}