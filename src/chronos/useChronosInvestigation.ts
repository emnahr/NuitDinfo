import { useEffect, useState } from 'react';
import { STORAGE_KEY } from './chronosData';

interface SavedInvestigation {
  evidence: string[];
  entrance: string;
  connections: string[];
  connectionNote: string;
  conclusion: string;
  submitted: boolean;
}

const empty: SavedInvestigation = { evidence: [], entrance: '', connections: [], connectionNote: '', conclusion: '', submitted: false };

function loadSaved(): SavedInvestigation {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<SavedInvestigation>;
    return { ...empty, ...parsed, evidence: Array.isArray(parsed.evidence) ? parsed.evidence : [], connections: Array.isArray(parsed.connections) ? parsed.connections : [] };
  } catch {
    return empty;
  }
}

export function useChronosInvestigation() {
  const [state, setState] = useState<SavedInvestigation>(loadSaved);
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* Storage may be unavailable; the investigation still works in memory. */ }
  }, [state]);

  const discover = (id: string) => setState((old) => old.evidence.includes(id) ? old : { ...old, evidence: [...old.evidence, id] });
  const setEntrance = (value: string) => {
    setState((old) => old.entrance ? old : { ...old, entrance: value });
    discover('anomaly-04');
  };
  const toggleConnection = (id: string) => setState((old) => ({ ...old, connections: old.connections.includes(id) ? old.connections.filter((item) => item !== id) : [...old.connections, id] }));
  const setConnectionNote = (value: string) => setState((old) => ({ ...old, connectionNote: value }));
  const setConclusion = (value: string) => setState((old) => ({ ...old, conclusion: value, submitted: false }));
  const submitConclusion = () => setState((old) => ({ ...old, submitted: Boolean(old.conclusion.trim()) }));

  return { ...state, discover, setEntrance, toggleConnection, setConnectionNote, setConclusion, submitConclusion };
}

export type ChronosInvestigation = ReturnType<typeof useChronosInvestigation>;
