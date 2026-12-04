import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { getEraForYear } from '../utils/timelineMath';

interface TimeTransitionProps {
  active: boolean;
  fromYear: number;
  toYear: number;
}

export function TimeTransition({ active, fromYear, toYear }: TimeTransitionProps) {
  const [displayYear, setDisplayYear] = useState(fromYear);

  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const duration = 680;
    let raf = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayYear(Math.round(fromYear + (toYear - fromYear) * eased));
      if (t < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, fromYear, toYear]);

  const targetEra = getEraForYear(displayYear);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          role="status"
          aria-live="polite"
          data-testid="time-transition-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#050608]/95 text-stone-100"
        >
          {/* Radial temporal distortion slit lines */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'repeating-radial-gradient(circle at center, rgba(245,158,11,0.16) 0px, transparent 2px, transparent 28px)',
            }}
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.08, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 flex flex-col items-center text-center px-6"
          >
            <span className="font-mono-archival text-xs tracking-[0.28em] text-amber-300 uppercase">
              {targetEra.isSpeculative ? 'Future Speculation Corridor' : 'Historical Archive Shift'}
            </span>
            <div className="font-mono-archival mt-3 text-7xl font-semibold tracking-tight text-white md:text-8xl">
              {displayYear}
            </div>
            <p className="font-display mt-2 text-2xl italic text-stone-300">
              {targetEra.title}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
