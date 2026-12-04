import type { ReactNode } from 'react';

interface GalleryChapterProps {
  yearMarker: number;
  kicker: string;
  heading: string;
  lead?: string;
  lightSurface?: boolean;
  isSpeculative?: boolean;
  children: ReactNode;
}

export function GalleryChapter({
  yearMarker,
  kicker,
  heading,
  lead,
  lightSurface = false,
  isSpeculative = false,
  children,
}: GalleryChapterProps) {
  return (
    <div
      data-year-anchor={yearMarker}
      className="mx-auto max-w-[1320px] px-6 py-16 md:px-12 md:py-24"
    >
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 font-mono-archival text-xs tracking-[0.2em] uppercase">
            <span className={lightSurface ? 'text-amber-800' : 'text-amber-300'}>
              {yearMarker}
            </span>
            <span aria-hidden="true" className={lightSurface ? 'text-stone-400' : 'text-stone-500'}>
              ·
            </span>
            <span className={lightSurface ? 'text-stone-600' : 'text-stone-400'}>{kicker}</span>
            {isSpeculative && (
              <>
                <span aria-hidden="true" className={lightSurface ? 'text-stone-400' : 'text-stone-500'}>
                  ·
                </span>
                <span className={lightSurface ? 'text-teal-800 font-semibold' : 'text-amber-200 font-semibold'}>
                  Future Speculation
                </span>
              </>
            )}
          </div>

          <h3
            className={`font-display headline-balance mt-2 text-3xl font-semibold leading-tight md:text-5xl ${
              lightSurface ? 'text-stone-900' : 'text-white'
            }`}
          >
            {heading}
          </h3>
        </div>

        {lead && (
          <p
            className={`max-w-md text-sm leading-relaxed ${
              lightSurface ? 'text-stone-700' : 'text-stone-300'
            }`}
          >
            {lead}
          </p>
        )}
      </div>

      {children}
    </div>
  );
}
