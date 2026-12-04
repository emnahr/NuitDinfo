import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Disc, Smartphone, Camera, Mic, Compass, Layers } from 'lucide-react';
import type { ArtifactObject } from '../data/museumArchive';

interface InteractiveObjectProps {
  artifact: ArtifactObject;
  lightSurface?: boolean;
  onInteract?: (artifactId: string) => void;
}

export function InteractiveObject({
  artifact,
  lightSurface = false,
  onInteract,
}: InteractiveObjectProps) {
  const [modeIdx, setModeIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const handleCycle = () => {
    setModeIdx((prev) => (prev + 1) % artifact.interactiveModes.length);
    setExpanded(true);
    onInteract?.(artifact.id);
  };

  const renderGlyph = () => {
    const strokeClass = lightSurface ? 'text-stone-800' : 'text-amber-300';
    switch (artifact.glyphType) {
      case 'mp3-player':
        return (
          <svg viewBox="0 0 80 120" className="h-24 w-16" aria-hidden="true">
            <rect x="10" y="6" width="60" height="108" rx="10" fill={lightSurface ? '#e7e5e4' : '#181c28'} stroke="currentColor" strokeWidth="2" />
            <rect x="18" y="14" width="44" height="32" rx="3" fill="#0f172a" stroke="#60a5fa" strokeWidth="1.2" />
            <circle cx="40" cy="78" r="21" fill={lightSurface ? '#fafaf9' : '#262b3d'} stroke="currentColor" strokeWidth="1.5" />
            <circle cx="40" cy="78" r="7" fill="currentColor" opacity="0.7" />
          </svg>
        );
      case 'flip-phone':
        return <Smartphone className={`h-14 w-14 ${strokeClass}`} strokeWidth={1.4} />;
      case 'instant-cam':
        return <Camera className={`h-14 w-14 ${strokeClass}`} strokeWidth={1.4} />;
      case 'studio-mic':
        return <Mic className={`h-14 w-14 ${strokeClass}`} strokeWidth={1.4} />;
      case 'optical-prism':
        return (
          <svg viewBox="0 0 90 90" className="h-20 w-20" aria-hidden="true">
            <polygon points="45,12 78,72 12,72" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="6" y1="50" x2="34" y2="42" stroke="#f59e0b" strokeWidth="2" />
            <line x1="56" y1="42" x2="86" y2="34" stroke="#60a5fa" strokeWidth="1.5" />
            <line x1="58" y1="46" x2="86" y2="52" stroke="#f472b6" strokeWidth="1.5" />
          </svg>
        );
      case 'bio-band':
        return <Layers className={`h-14 w-14 ${strokeClass}`} strokeWidth={1.4} />;
      case 'memory-shard':
        return <Compass className={`h-14 w-14 ${strokeClass}`} strokeWidth={1.4} />;
      default:
        return <Disc className={`h-14 w-14 ${strokeClass}`} strokeWidth={1.4} />;
    }
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      data-testid={`artifact-object-${artifact.id}`}
      className={`relative border p-6 transition-colors ${
        lightSurface
          ? 'border-stone-900/15 bg-white/75 text-stone-900'
          : 'border-white/15 bg-white/[0.03] text-stone-100'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div
            className={`font-mono-archival text-[11px] tracking-wider uppercase ${
              lightSurface ? 'text-stone-600' : 'text-stone-400'
            }`}
          >
            {artifact.isSpeculative && !artifact.category.startsWith('Future Speculation')
              ? 'Future Speculation · '
              : ''}
            {artifact.category}
          </div>
          <h4 className="font-display mt-1 text-2xl font-semibold">{artifact.name}</h4>
          <p className={`mt-1 text-xs ${lightSurface ? 'text-stone-700' : 'text-stone-300'}`}>
            {artifact.shortNote}
          </p>
        </div>

        <div className={`shrink-0 ${lightSurface ? 'text-stone-800' : 'text-amber-300'}`}>
          {renderGlyph()}
        </div>
      </div>

      {/* Live interactive readout */}
      <div
        className={`mt-5 border-t pt-4 ${
          lightSurface ? 'border-stone-900/10' : 'border-white/10'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="font-mono-archival text-xs">
            <span className={lightSurface ? 'text-amber-800' : 'text-amber-300'}>
              {artifact.interactiveModes[modeIdx]}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCycle}
            className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 ${
              lightSurface
                ? 'border-stone-900/25 bg-stone-900 text-white hover:bg-stone-700'
                : 'border-amber-300/40 bg-amber-400/10 text-amber-200 hover:bg-amber-400 hover:text-stone-950'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{artifact.interactiveActionLabel}</span>
          </button>
        </div>

        {expanded && (
          <div
            className={`mt-4 space-y-2 border-t pt-3 text-xs leading-relaxed ${
              lightSurface
                ? 'border-stone-900/10 text-stone-700'
                : 'border-white/10 text-stone-300'
            }`}
          >
            <p>{artifact.story}</p>
            <p
              className={`font-mono-archival text-[11px] ${
                lightSurface ? 'text-stone-500' : 'text-stone-400'
              }`}
            >
              {artifact.specs}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
