import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ExhibitItem } from '../data/museumArchive';
import { CinematicImage } from './CinematicImage';

interface HorizontalGalleryProps {
  title: string;
  subtitle: string;
  exhibits: ExhibitItem[];
  onOpenLightbox: (exhibit: ExhibitItem) => void;
  lightSurface?: boolean;
}

export function HorizontalGallery({
  title,
  subtitle,
  exhibits,
  onOpenLightbox,
  lightSurface = false,
}: HorizontalGalleryProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollTrack = (dir: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  return (
    <div className="my-14">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p
            className={`font-mono-archival text-xs tracking-[0.2em] uppercase ${
              lightSurface ? 'text-stone-600' : 'text-stone-400'
            }`}
          >
            Horizontal Exhibition Strip
          </p>
          <h3
            className={`font-display mt-1 text-2xl font-semibold md:text-3xl ${
              lightSurface ? 'text-stone-900' : 'text-white'
            }`}
          >
            {title}
          </h3>
          <p className={`mt-1 text-sm ${lightSurface ? 'text-stone-700' : 'text-stone-300'}`}>
            {subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            aria-label={`Scroll ${title} left`}
            className={`flex h-10 w-10 items-center justify-center border transition-colors ${
              lightSurface
                ? 'border-stone-900/20 text-stone-900 hover:bg-stone-900 hover:text-white'
                : 'border-white/20 text-white hover:bg-white hover:text-stone-950'
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack(1)}
            aria-label={`Scroll ${title} right`}
            className={`flex h-10 w-10 items-center justify-center border transition-colors ${
              lightSurface
                ? 'border-stone-900/20 text-stone-900 hover:bg-stone-900 hover:text-white'
                : 'border-white/20 text-white hover:bg-white hover:text-stone-950'
            }`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
      >
        {exhibits.map((exhibit, idx) => (
          <div
            key={exhibit.id}
            className="w-[84vw] max-w-[480px] shrink-0 snap-start sm:w-[440px]"
          >
            <CinematicImage
              exhibit={exhibit}
              onOpenLightbox={onOpenLightbox}
              tiltDeg={idx % 2 === 0 ? -0.75 : 0.75}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
