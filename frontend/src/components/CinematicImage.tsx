import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Maximize2 } from 'lucide-react';
import type { ExhibitItem } from '../data/museumArchive';
import { ProceduralPlate } from './ProceduralPlate';

gsap.registerPlugin(ScrollTrigger);

interface CinematicImageProps {
  exhibit: ExhibitItem;
  onOpenLightbox: (exhibit: ExhibitItem) => void;
  priority?: boolean;
  className?: string;
  filterCssClass?: string;
  tiltDeg?: number;
  parallaxY?: number;
}

export function CinematicImage({
  exhibit,
  onOpenLightbox,
  priority = false,
  className = '',
  filterCssClass = '',
  tiltDeg = 0,
  parallaxY = 0,
}: CinematicImageProps) {
  const frameRef = useRef<HTMLButtonElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    const media = mediaRef.current;
    if (!el || !media) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0.72, scale: 0.96 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        }
      );

      if (parallaxY !== 0 || tiltDeg !== 0) {
        gsap.to(media, {
          y: parallaxY,
          rotation: tiltDeg,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }
    }, frameRef);

    return () => ctx.revert();
  }, [parallaxY, tiltDeg]);

  const aspectClass =
    exhibit.aspectRatio === '16/9'
      ? 'aspect-video'
      : exhibit.aspectRatio === '4/3'
        ? 'aspect-[4/3]'
        : exhibit.aspectRatio === '3/4'
          ? 'aspect-[3/4]'
          : 'aspect-square';

  const isProcedural = exhibit.imageSrc === 'procedural';

  return (
    <button
      ref={frameRef}
      type="button"
      onClick={() => onOpenLightbox(exhibit)}
      aria-label={`Inspect exhibit: ${exhibit.title} (${exhibit.year})`}
      data-testid={`exhibit-frame-${exhibit.id}`}
      className={`group relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400 ${aspectClass} ${className}`}
    >
      <div
        ref={mediaRef}
        className={`relative h-full w-full overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.03] ${filterCssClass}`}
      >
        {isProcedural || imgError ? (
          <ProceduralPlate exhibit={exhibit} />
        ) : (
          <img
            src={exhibit.imageSrc}
            alt={`${exhibit.title} — ${exhibit.caption}`}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setImgError(true)}
            className={`h-full w-full object-cover transition-transform duration-700 ${exhibit.imageCropClass ?? 'object-center'}`}
          />
        )}
      </div>

      {/* Measured contrast scrim + hover curatorial caption */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
      />

      {/* Speculative watermark strip only inside Future Speculation plates */}
      {exhibit.isSpeculative && (
        <div className="pointer-events-none absolute top-4 left-4 border border-amber-300/40 bg-black/75 px-2.5 py-1 font-mono-archival text-[10px] tracking-[0.2em] text-amber-200 uppercase">
          Future Speculation
        </div>
      )}

      <div className="pointer-events-none absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-white/25 bg-black/65 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <Maximize2 className="h-4 w-4" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 md:p-6 text-white">
        <div className="flex flex-wrap items-center gap-2 font-mono-archival text-[11px] tracking-wider text-stone-300">
          <span>{exhibit.year}</span>
          <span aria-hidden="true">·</span>
          <span>{exhibit.accession}</span>
          <span aria-hidden="true">·</span>
          <span className="text-amber-200/90">{exhibit.category}</span>
        </div>
        <h4 className="font-display mt-1.5 text-xl font-semibold leading-snug text-white md:text-2xl">
          {exhibit.title}
        </h4>
        <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-stone-200/90 opacity-90 md:text-sm line-clamp-2">
          {exhibit.caption}
        </p>
      </div>
    </button>
  );
}
