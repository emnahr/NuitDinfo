import { useCallback, useEffect, useRef, useState } from 'react';
import {
  EXHIBITS,
  HIDDEN_SECRETS,
  type ExhibitItem,
  type HiddenSecret,
} from './data/museumArchive';
import {
  MIN_YEAR,
  type YearAnchor,
  clampYear,
  getEraForYear,
  getScrollYForYear,
  getYearFromScrollY,
} from './utils/timelineMath';
import { audioEngine } from './utils/audioEngine';
import { TimePortal } from './components/TimePortal';
import { TimeTransition } from './components/TimeTransition';
import { EraSection } from './components/EraSection';
import { ScrollProgress } from './components/ScrollProgress';
import { TimelineNavigator } from './components/TimelineNavigator';
import { LightboxGallery } from './components/LightboxGallery';
import CyberEscape from './cyber-escape/CyberEscape';
import { ChronosArchive } from './chronos/ChronosArchive';
import { useChronosInvestigation } from './chronos/useChronosInvestigation';
// avec les imports
import { TaraChat } from './components/TaraChat';

export default function App() {
  const [isCyberEscape, setIsCyberEscape] = useState(() => window.location.pathname === '/cyber-escape');

// avec les autres useState (près de chronosOpen)
const [taraOpen, setTaraOpen] = useState(false);
  useEffect(() => {
    const syncRoute = () => setIsCyberEscape(window.location.pathname === '/cyber-escape');
    window.addEventListener('popstate', syncRoute);
    return () => window.removeEventListener('popstate', syncRoute);
  }, []);

  const navigateToEscape = useCallback(() => {
    window.history.pushState({}, '', '/cyber-escape');
    setIsCyberEscape(true);
    window.scrollTo(0, 0);
  }, []);

  const autostart =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  const [hasEntered, setHasEntered] = useState(autostart);
  const [currentYear, setCurrentYear] = useState(MIN_YEAR);
  const [isMuted, setIsMuted] = useState(true);
  const [activeLightbox, setActiveLightbox] = useState<ExhibitItem | null>(null);
  const [unlockedSecretIds, setUnlockedSecretIds] = useState<string[]>([]);
  const [chronosOpen, setChronosOpen] = useState(false);
  const chronos = useChronosInvestigation();
  const [transitionState, setTransitionState] = useState<{
    active: boolean;
    fromYear: number;
    toYear: number;
  }>({ active: false, fromYear: MIN_YEAR, toYear: MIN_YEAR });

  const anchorsRef = useRef<YearAnchor[]>([]);
  const isJumpingRef = useRef(false);

  const measureAnchors = useCallback(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-year-anchor]');
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const list: YearAnchor[] = [];
    nodes.forEach((node) => {
      const y = Number(node.dataset.yearAnchor);
      if (!Number.isNaN(y)) {
        const rect = node.getBoundingClientRect();
        const rawTop = Math.max(0, Math.round(rect.top + window.scrollY));
        list.push({ year: y, scrollY: Math.min(maxScroll, rawTop) });
      }
    });
    list.sort((a, b) => a.year - b.year);
    anchorsRef.current = list;
  }, []);

  // Measure DOM anchors after entering gallery and on resize
  useEffect(() => {
    if (!hasEntered) return;

    const timer = window.setTimeout(measureAnchors, 120);
    window.addEventListener('resize', measureAnchors);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', measureAnchors);
    };
  }, [hasEntered, measureAnchors]);

  // Synchronize currentYear & era audio profile with scroll position
  useEffect(() => {
    if (!hasEntered) return;

    const onScroll = () => {
      if (isJumpingRef.current) return;
      if (anchorsRef.current.length === 0) {
        measureAnchors();
      }
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      if (maxScroll > 0 && window.scrollY >= maxScroll - 24) {
        setCurrentYear(2046);
        return;
      }
      const nextYear = getYearFromScrollY(window.scrollY + 120, anchorsRef.current);
      setCurrentYear((prev) => (prev === nextYear ? prev : nextYear));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [hasEntered, measureAnchors]);

  // Update procedural audio engine whenever era changes
  useEffect(() => {
    const era = getEraForYear(currentYear);
    audioEngine.setEraProfile(era.soundProfile);
  }, [currentYear]);

  const handleToggleAudio = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      audioEngine.setMuted(next);
      return next;
    });
  }, []);

  const handleEnterPortal = useCallback(() => {
    setTransitionState({ active: true, fromYear: 2046, toYear: 2006 });
    audioEngine.playWarpPulse();

    window.setTimeout(() => {
      setTaraOpen(true);
      setCurrentYear(2006);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 320);

    window.setTimeout(() => {
      setTransitionState((s) => ({ ...s, active: false }));
    }, 950);
  }, []);

  const handleAuthenticate = useCallback(() => {
    setTaraOpen(false);
    setHasEntered(true);
    setCurrentYear(2006);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleJumpToYear = useCallback(
    (rawYear: number) => {
      const targetYear = clampYear(rawYear);
      measureAnchors();
      const targetY = getScrollYForYear(targetYear, anchorsRef.current);
      const jumpDelta = Math.abs(targetYear - currentYear);

      isJumpingRef.current = true;
      setCurrentYear(targetYear);

      if (jumpDelta >= 3) {
        setTransitionState({ active: true, fromYear: currentYear, toYear: targetYear });
        audioEngine.playWarpPulse();
        window.setTimeout(() => {
          window.scrollTo({ top: targetY, behavior: 'auto' });
        }, 280);
        window.setTimeout(() => {
          setTransitionState((s) => ({ ...s, active: false }));
          isJumpingRef.current = false;
        }, 820);
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
        window.setTimeout(() => {
          isJumpingRef.current = false;
        }, 500);
      }
    },
    [currentYear, measureAnchors]
  );

  const handleUnlockSecret = useCallback((secret: HiddenSecret) => {
    audioEngine.playArtifactChime(1.25);
    setUnlockedSecretIds((prev) => (prev.includes(secret.id) ? prev : [...prev, secret.id]));
  }, []);

  const handleInteractArtifact = useCallback(() => {
    audioEngine.playArtifactChime(1);
  }, []);

  const currentEra = getEraForYear(currentYear);

  return isCyberEscape ? <CyberEscape onReturn={() => { window.history.pushState({}, '', '/'); setIsCyberEscape(false); }} /> : (
    <div
      data-current-year={currentYear}
      data-current-era={currentEra.id}
      className="min-h-screen w-full bg-[#050608]"
    >
      {!hasEntered && taraOpen ? (
        <TaraChat
          onClose={() => setTaraOpen(false)}
          onAuthenticated={handleAuthenticate}
        />
      ) : !hasEntered ? (
        <TimePortal
          onEnter={handleEnterPortal}
          isMuted={isMuted}
          onToggleAudio={handleToggleAudio}
        />
      ) : (
        <>
          <ScrollProgress currentYear={currentYear} accentHex={currentEra.accentHex} />

          {/* Minimal Top Museum Header (3-zone contract: Brand + Era Context + Jump Portal) */}
          <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-white/10 bg-[#07090e]/90 px-6 py-3 text-stone-100">
            <a
              href="#era-2006-2010"
              onClick={(e) => {
                e.preventDefault();
                handleJumpToYear(2006);
              }}
              className="font-display text-lg font-semibold tracking-wider text-white whitespace-nowrap shrink-0"
            >
              TIME TRAVEL
            </a>

            <div className="hidden md:flex items-center gap-3 font-mono-archival text-xs text-stone-300">
              <span>{currentEra.roman}</span>
              <span aria-hidden="true">·</span>
              <span className="text-white">{currentYear}</span>
              <span aria-hidden="true">·</span>
              <span className={currentEra.isSpeculative ? 'text-amber-300' : 'text-stone-400'}>
                {currentEra.classificationLabel}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setHasEntered(false)}
              className="border border-white/20 px-3.5 py-1.5 text-xs font-medium text-stone-200 transition-colors hover:border-amber-300/60 hover:text-amber-200 whitespace-nowrap shrink-0"
            >
              Time Portal
            </button>
            <a href="/cyber-escape" onClick={(e) => { e.preventDefault(); navigateToEscape(); }} className="border border-cyan-300/30 px-3.5 py-1.5 text-xs font-medium text-cyan-200 transition-colors hover:border-cyan-200/70 hover:text-white whitespace-nowrap shrink-0">
              Cyber Escape
            </a>
          </header>

          <EraSection
            onOpenLightbox={setActiveLightbox}
            onUnlockSecret={handleUnlockSecret}
            unlockedSecretIds={unlockedSecretIds}
            onInteractArtifact={handleInteractArtifact}
            onReturnTo2006={() => handleJumpToYear(2006)}
            investigation={chronos}
          />

          <TimelineNavigator
            currentYear={currentYear}
            onJumpToYear={handleJumpToYear}
            isMuted={isMuted}
            onToggleAudio={handleToggleAudio}
            unlockedCount={unlockedSecretIds.length}
            totalSecretsCount={Object.keys(HIDDEN_SECRETS).length}
            onOpenChronos={() => setChronosOpen(true)}
          />

          <LightboxGallery
            exhibit={activeLightbox}
            allExhibits={EXHIBITS}
            onClose={() => setActiveLightbox(null)}
            onSelectExhibit={setActiveLightbox}
          />
          {chronosOpen && <ChronosArchive investigation={chronos} onClose={() => setChronosOpen(false)} />}
        </>
      )}

      <TimeTransition
        active={transitionState.active}
        fromYear={transitionState.fromYear}
        toYear={transitionState.toYear}
      />
    </div>
  );
}
