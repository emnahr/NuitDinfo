import { useState } from 'react';
import { BellRing, Sliders, Radio, Sparkles, Compass } from 'lucide-react';
import { HIDDEN_SECRETS, type HiddenSecret } from '../data/museumArchive';

interface EraInteractiveMomentProps {
  secretId: keyof typeof HIDDEN_SECRETS;
  onUnlockSecret: (secret: HiddenSecret) => void;
  unlockedIds: string[];
  onFilterChange?: (filterClass: string) => void;
}

export function EraInteractiveMoment({
  secretId,
  onUnlockSecret,
  unlockedIds,
  onFilterChange,
}: EraInteractiveMomentProps) {
  const secret = HIDDEN_SECRETS[secretId];
  const isUnlocked = unlockedIds.includes(secret.id);

  // Local interactive states per era artifact
  const [nudgeActive, setNudgeActive] = useState(false);
  const [filterIdx, setFilterIdx] = useState(0);
  const [glitchDial, setGlitchDial] = useState(2);
  const [latentStep, setLatentStep] = useState(1);
  const [beaconLit, setBeaconLit] = useState(false);

  const filters = [
    { name: 'Original 2013', cls: '' },
    { name: 'Portra Warmth', cls: 'sepia-[.28] saturate-125 contrast-105' },
    { name: 'Valencia Glow', cls: 'brightness-105 contrast-95 hue-rotate-[-8deg] saturate-130' },
    { name: 'Lo-Fi Noir', cls: 'grayscale contrast-125' },
  ];

  if (secretId === 'secret-2008-nudge') {
    const triggerNudge = () => {
      setNudgeActive(true);
      onUnlockSecret(secret);
      window.setTimeout(() => setNudgeActive(false), 500);
    };

    return (
      <div
        className={`border border-[#6d9ae6]/50 bg-[#ece9d8] text-stone-900 shadow-2xl ${
          nudgeActive ? 'animate-nudge' : ''
        }`}
      >
        {/* Classic 2008 XP-style Window Title Bar */}
        <div className="flex items-center justify-between bg-gradient-to-r from-[#0a54d8] via-[#2777ef] to-[#1a60d6] px-3 py-2 text-white">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-tight">
            <span>Messenger Archive · 2008</span>
          </div>
          <span className="font-mono-archival text-[10px] text-sky-100">ONLINE</span>
        </div>

        <div className="space-y-3 p-4 text-xs">
          <div className="border border-stone-300 bg-white p-3 space-y-2">
            <p className="text-stone-500 font-mono-archival text-[10px]">
              alex_skate08 says (11:42 PM):
            </p>
            <p className="text-stone-900 font-medium">
              did u finish downloading that album yet?? check my myspace profile song lol
            </p>
            <p className="text-stone-500 font-mono-archival text-[10px] pt-1">
              you say (11:43 PM):
            </p>
            <p className="text-blue-800 font-medium">
              98% on limewire... hold on brb
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={triggerNudge}
              data-testid="secret-trigger-2008"
              className="inline-flex items-center gap-2 border border-amber-700/40 bg-gradient-to-b from-white to-stone-200 px-3.5 py-2 text-xs font-semibold text-stone-900 shadow-sm hover:from-amber-50 hover:to-amber-100 whitespace-nowrap shrink-0"
            >
              <BellRing className="h-3.5 w-3.5 text-amber-700" />
              <span>Send a 2008 Nudge</span>
            </button>
            <span className="font-mono-archival text-[11px] text-stone-600">
              {isUnlocked ? 'Hidden Memory Unlocked' : 'Interactive 2008 Artifact'}
            </span>
          </div>

          {isUnlocked && (
            <div className="border-t border-stone-300 pt-3 text-xs leading-relaxed text-stone-800">
              <strong className="block font-semibold text-blue-900">{secret.title}</strong>
              {secret.revelation}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (secretId === 'secret-2013-film') {
    const cycleFilter = (idx: number) => {
      setFilterIdx(idx);
      onFilterChange?.(filters[idx].cls);
      if (idx > 0) {
        onUnlockSecret(secret);
      }
    };

    return (
      <div className="border border-stone-900/15 bg-white/80 p-5 text-stone-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono-archival text-[11px] uppercase tracking-wider text-amber-800">
              Interactive 2013 Darkroom
            </span>
            <h4 className="font-display text-xl font-semibold">Apply Vintage Film Curve to Cafe Plate</h4>
          </div>
          <Sliders className="h-4 w-4 text-stone-600" />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {filters.map((f, idx) => (
            <button
              key={f.name}
              type="button"
              onClick={() => cycleFilter(idx)}
              data-testid={`filter-btn-${idx}`}
              className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                filterIdx === idx
                  ? 'bg-stone-900 text-white'
                  : 'border border-stone-900/20 bg-stone-100 text-stone-800 hover:bg-stone-200'
              }`}
            >
              {f.name}
            </button>
          ))}
        </div>

        {isUnlocked && (
          <p className="mt-4 border-t border-stone-900/10 pt-3 text-xs leading-relaxed text-stone-700">
            <strong className="text-stone-900">{secret.title}:</strong> {secret.revelation}
          </p>
        )}
      </div>
    );
  }

  if (secretId === 'secret-2019-glitch') {
    const tuneDial = () => {
      const next = (glitchDial + 1) % 4;
      setGlitchDial(next);
      onUnlockSecret(secret);
    };

    return (
      <div className="border border-fuchsia-400/30 bg-[#1a0d29] p-5 text-fuchsia-100">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono-archival text-[11px] uppercase tracking-widest text-cyan-300">
              Signal Frequency · 2019
            </span>
            <h4 className="font-display text-2xl text-white">Algorithmic Loop Tuner</h4>
          </div>
          <button
            type="button"
            onClick={tuneDial}
            data-testid="secret-trigger-2019"
            className="inline-flex items-center gap-2 border border-fuchsia-400/50 bg-fuchsia-500/15 px-4 py-2 text-xs font-semibold text-fuchsia-100 hover:bg-fuchsia-500 hover:text-stone-950 whitespace-nowrap shrink-0"
          >
            <Radio className="h-3.5 w-3.5" />
            <span>Tune Loop ({120 + glitchDial * 8} BPM)</span>
          </button>
        </div>

        {isUnlocked && (
          <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-fuchsia-100/90">
            <strong className="text-cyan-300">{secret.title}:</strong> {secret.revelation}
          </p>
        )}
      </div>
    );
  }

  if (secretId === 'secret-2024-latent') {
    const stepForward = () => {
      setLatentStep((prev) => (prev >= 3 ? 1 : prev + 1));
      onUnlockSecret(secret);
    };

    return (
      <div className="border border-white/15 bg-white/[0.03] p-5 text-stone-100">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono-archival text-[11px] uppercase tracking-widest text-amber-300">
              Latent Refraction · 2024
            </span>
            <h4 className="font-display text-2xl text-white">
              Diffusion Pass {latentStep} / 3
            </h4>
          </div>
          <button
            type="button"
            onClick={stepForward}
            data-testid="secret-trigger-2024"
            className="inline-flex items-center gap-2 border border-amber-300/40 bg-amber-400/10 px-4 py-2 text-xs font-medium text-amber-200 hover:bg-amber-400 hover:text-stone-950 whitespace-nowrap shrink-0"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Refract Coordinates</span>
          </button>
        </div>

        {isUnlocked && (
          <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-stone-300">
            <strong className="text-amber-300">{secret.title}:</strong> {secret.revelation}
          </p>
        )}
      </div>
    );
  }

  // 2046 Temporal Beacon
  return (
    <div className="border border-amber-400/35 bg-[#090d18] p-6 text-stone-100">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono-archival text-[11px] uppercase tracking-[0.22em] text-amber-300">
            Future Speculation · Horizon Signal
          </span>
          <h4 className="font-display mt-1 text-2xl text-white">
            2046 Archival Echo Beacon
          </h4>
        </div>

        <button
          type="button"
          onClick={() => {
            setBeaconLit(true);
            onUnlockSecret(secret);
          }}
          data-testid="secret-trigger-2046"
          className="inline-flex items-center gap-2 border border-amber-300/50 bg-amber-400/15 px-5 py-2.5 text-xs font-semibold tracking-wider text-amber-200 uppercase hover:bg-amber-400 hover:text-stone-950 whitespace-nowrap shrink-0"
        >
          <Compass className="h-4 w-4" />
          <span>{beaconLit ? 'Echo Received' : 'Receive 2046 Echo'}</span>
        </button>
      </div>

      {isUnlocked && (
        <div className="mt-4 border-t border-amber-400/20 pt-4 text-sm leading-relaxed text-stone-200">
          <p className="font-display text-lg italic text-amber-200">{secret.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-stone-300">{secret.revelation}</p>
        </div>
      )}
    </div>
  );
}
