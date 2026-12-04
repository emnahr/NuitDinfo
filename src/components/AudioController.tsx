import { Volume2, VolumeX } from 'lucide-react';

interface AudioControllerProps {
  isMuted: boolean;
  onToggle: () => void;
  eraSoundLabel: string;
}

export function AudioController({ isMuted, onToggle, eraSoundLabel }: AudioControllerProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      data-testid="audio-toggle-btn"
      aria-label={isMuted ? 'Unmute era soundscape' : 'Mute era soundscape'}
      title={eraSoundLabel}
      className="flex h-9 items-center gap-2 border border-white/15 bg-white/5 px-3 text-xs font-medium text-stone-200 transition-colors hover:border-amber-300/50 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 whitespace-nowrap shrink-0"
    >
      {isMuted ? (
        <VolumeX className="h-3.5 w-3.5 text-stone-400" />
      ) : (
        <Volume2 className="h-3.5 w-3.5 text-amber-300" />
      )}
      <span className="hidden md:inline">{isMuted ? 'Sound Off' : eraSoundLabel}</span>
    </button>
  );
}
