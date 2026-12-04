import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import type { ExhibitItem } from '../data/museumArchive';
import { ProceduralPlate } from './ProceduralPlate';

interface LightboxGalleryProps {
  exhibit: ExhibitItem | null;
  allExhibits: ExhibitItem[];
  onClose: () => void;
  onSelectExhibit: (exhibit: ExhibitItem) => void;
}

export function LightboxGallery({
  exhibit,
  allExhibits,
  onClose,
  onSelectExhibit,
}: LightboxGalleryProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [exhibit?.id]);

  useEffect(() => {
    if (!exhibit) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = allExhibits.findIndex((item) => item.id === exhibit.id);
        const next = allExhibits[(idx + 1) % allExhibits.length];
        onSelectExhibit(next);
      } else if (e.key === 'ArrowLeft') {
        const idx = allExhibits.findIndex((item) => item.id === exhibit.id);
        const prev = allExhibits[(idx - 1 + allExhibits.length) % allExhibits.length];
        onSelectExhibit(prev);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [exhibit, allExhibits, onClose, onSelectExhibit]);

  if (!exhibit) return null;

  const currentIndex = allExhibits.findIndex((item) => item.id === exhibit.id);
  const handlePrev = () => {
    const prev = allExhibits[(currentIndex - 1 + allExhibits.length) % allExhibits.length];
    onSelectExhibit(prev);
  };
  const handleNext = () => {
    const next = allExhibits[(currentIndex + 1) % allExhibits.length];
    onSelectExhibit(next);
  };

  const isProcedural = exhibit.imageSrc === 'procedural';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery detail: ${exhibit.title}`}
      data-testid="lightbox-modal"
      className="fixed inset-0 z-50 flex flex-col bg-[#050608]/96 text-stone-100"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
        <div className="flex flex-wrap items-center gap-2 font-mono-archival text-xs text-stone-300">
          <span className="text-amber-300">{exhibit.accession}</span>
          <span aria-hidden="true">·</span>
          <span>{exhibit.year}</span>
          <span aria-hidden="true">·</span>
          <span>{exhibit.isSpeculative ? 'Future Speculation' : 'Documented History'}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!isProcedural && (
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
              className="flex h-10 items-center gap-1.5 border border-white/15 px-3 text-xs text-stone-200 hover:bg-white hover:text-stone-950"
            >
              {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              <span className="hidden sm:inline">{zoomed ? 'Fit Frame' : 'Inspect Detail'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery viewer"
            data-testid="lightbox-close-btn"
            className="flex h-10 w-10 items-center justify-center border border-white/20 text-white hover:bg-white hover:text-stone-950"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Media Frame */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4 md:p-10">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous exhibit"
          className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center border border-white/20 bg-black/70 text-white hover:bg-white hover:text-stone-950 md:left-6"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="relative flex max-h-[65vh] w-full max-w-5xl items-center justify-center overflow-hidden border border-white/10 bg-black">
          {isProcedural ? (
            <div className="aspect-video w-full max-w-3xl">
              <ProceduralPlate exhibit={exhibit} />
            </div>
          ) : (
            <img
              src={exhibit.imageSrc}
              alt={exhibit.title}
              referrerPolicy="no-referrer"
              className={`max-h-[65vh] w-full object-contain transition-transform duration-500 ${
                zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
              }`}
              onClick={() => setZoomed((z) => !z)}
            />
          )}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next exhibit"
          className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center border border-white/20 bg-black/70 text-white hover:bg-white hover:text-stone-950 md:right-6"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Bottom Curatorial Caption */}
      <div className="border-t border-white/10 px-6 py-5 md:px-12">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-archival text-xs text-amber-300 uppercase">
              {exhibit.category}
            </p>
            <h3 className="font-display mt-1 text-2xl font-semibold text-white md:text-3xl">
              {exhibit.title}
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-stone-300">{exhibit.caption}</p>
          </div>
          <p className="font-mono-archival text-xs text-stone-400 shrink-0">
            {exhibit.medium} · {currentIndex + 1} / {allExhibits.length}
          </p>
        </div>
      </div>
    </div>
  );
}
