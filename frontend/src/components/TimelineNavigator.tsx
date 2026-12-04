import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, X, Archive } from 'lucide-react';
import {
  ERA_METAS,
  MAX_YEAR,
  MIN_YEAR,
  getAllYears,
  getEraForYear,
  getNextYear,
  getPreviousYear,
  yearToProgress,
} from '../utils/timelineMath';
import { AudioController } from './AudioController';

interface TimelineNavigatorProps {
  currentYear: number;
  onJumpToYear: (year: number) => void;
  isMuted: boolean;
  onToggleAudio: () => void;
  unlockedCount: number;
  totalSecretsCount: number;
  onOpenChronos: () => void;
}

export function TimelineNavigator({
  currentYear,
  onJumpToYear,
  isMuted,
  onToggleAudio,
  unlockedCount,
  totalSecretsCount,
  onOpenChronos,
}: TimelineNavigatorProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const era = getEraForYear(currentYear);
  const progressPct = Math.round(yearToProgress(currentYear) * 100);
  const years = getAllYears();

  return (
    <>
      {/* Direct Year Selection Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-label="Jump to Year 2006 to 2046"
          data-testid="year-selector-drawer"
          className="fixed inset-x-0 bottom-20 z-40 mx-auto max-w-3xl px-4"
        >
          <div className="border border-white/15 bg-[#0a0c12]/95 p-5 text-stone-100 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <p className="font-mono-archival text-[11px] tracking-[0.2em] text-amber-300 uppercase">
                  Chronological Index · 2006 — 2046
                </p>
                <p className="mt-0.5 text-xs text-stone-300">
                  Select any year to warp directly · {unlockedCount} of {totalSecretsCount} hidden archive notes found
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close year selector"
                className="flex h-8 w-8 items-center justify-center border border-white/15 text-stone-300 hover:bg-white hover:text-stone-950"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
              {ERA_METAS.map((eraItem) => {
                const eraYears = years.filter(
                  (y) => y >= eraItem.startYear && y <= eraItem.endYear
                );
                return (
                  <div key={eraItem.id}>
                    <div className="mb-1.5 flex items-center gap-2 font-mono-archival text-[11px] text-stone-400">
                      <span className="text-stone-200">{eraItem.roman}</span>
                      <span aria-hidden="true">·</span>
                      <span>{eraItem.title}</span>
                      {eraItem.isSpeculative && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-amber-300">Future Speculation</span>
                        </>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {eraYears.map((y) => {
                        const active = y === currentYear;
                        return (
                          <button
                            key={y}
                            type="button"
                            onClick={() => {
                              setDrawerOpen(false);
                              onJumpToYear(y);
                            }}
                            data-testid={`jump-year-${y}`}
                            className={`font-mono-archival px-2.5 py-1.5 text-xs transition-colors ${
                              active
                                ? 'bg-amber-400 font-semibold text-stone-950'
                                : 'border border-white/10 bg-white/[0.04] text-stone-200 hover:border-amber-300/50 hover:text-amber-200'
                            }`}
                          >
                            {y}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Minimal Secondary Bottom Navigator (< 15% mobile viewport cap) */}
      <nav
        aria-label="Time Navigator"
        data-testid="timeline-navigator"
        className="fixed inset-x-0 bottom-3 z-40 mx-auto max-w-3xl px-3 sm:px-4"
      >
        <div className="flex items-center justify-between gap-2 sm:gap-4 border border-white/15 bg-[#090b10]/92 px-3 py-2 text-stone-100 shadow-2xl">
          {/* Previous / Current Year / Next */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onJumpToYear(getPreviousYear(currentYear))}
              disabled={currentYear <= MIN_YEAR}
              aria-label="Previous year"
              data-testid="prev-year-btn"
              className="flex h-9 w-9 items-center justify-center border border-white/15 text-stone-200 transition-colors hover:border-amber-300/60 hover:text-amber-200 disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen((o) => !o)}
              aria-expanded={drawerOpen}
              aria-label={`Current year ${currentYear}. Open year selector`}
              data-testid="current-year-btn"
              className="flex h-9 items-center gap-2 border border-white/15 bg-white/[0.06] px-3 transition-colors hover:border-amber-300/60 whitespace-nowrap shrink-0"
            >
              <Calendar className="h-3.5 w-3.5 text-amber-300" />
              <span className="font-mono-archival text-sm font-semibold text-white">
                {currentYear}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onJumpToYear(getNextYear(currentYear))}
              disabled={currentYear >= MAX_YEAR}
              aria-label="Next year"
              data-testid="next-year-btn"
              className="flex h-9 w-9 items-center justify-center border border-white/15 text-stone-200 transition-colors hover:border-amber-300/60 hover:text-amber-200 disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenChronos}
            aria-label="Open CHRONOS Archive"
            data-testid="chronos-archive-btn"
            className="flex h-9 items-center gap-1.5 border border-white/15 px-2 text-stone-200 transition-colors hover:border-amber-300/60 hover:text-amber-200 sm:px-3"
          >
            <Archive className="h-3.5 w-3.5 text-amber-300" />
            <span className="hidden font-mono-archival text-[9px] tracking-wide md:inline">CHRONOS</span>
          </button>

          {/* Era label & Scrub track */}
          <div className="hidden sm:flex min-w-0 flex-1 flex-col gap-1">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="truncate font-medium text-stone-200">
                {era.title}
                {era.isSpeculative ? ' · Future Speculation' : ''}
              </span>
              <span className="font-mono-archival text-stone-400 shrink-0">
                {progressPct}%
              </span>
            </div>
            <label className="sr-only" htmlFor="timeline-year-scrubber">
              Scrub through years 2006 to 2046
            </label>
            <input
              id="timeline-year-scrubber"
              type="range"
              min={MIN_YEAR}
              max={MAX_YEAR}
              value={currentYear}
              onChange={(e) => onJumpToYear(Number(e.target.value))}
              className="h-1 w-full cursor-pointer accent-amber-400"
            />
          </div>

          {/* Audio Toggle */}
          <AudioController
            isMuted={isMuted}
            onToggle={onToggleAudio}
            eraSoundLabel={era.soundDescription}
          />
        </div>
      </nav>
    </>
  );
}
