import { yearToProgress } from '../utils/timelineMath';

interface ScrollProgressProps {
  currentYear: number;
  accentHex: string;
}

export function ScrollProgress({ currentYear, accentHex }: ScrollProgressProps) {
  const pct = Math.round(yearToProgress(currentYear) * 1000) / 10;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[3px] bg-white/10"
    >
      <div
        className="h-full transition-all duration-150 ease-out"
        style={{
          width: `${pct}%`,
          backgroundColor: accentHex,
        }}
      />
    </div>
  );
}
