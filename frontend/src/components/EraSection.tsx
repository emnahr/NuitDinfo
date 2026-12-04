import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import {
  ARTIFACT_OBJECTS,
  EXHIBITS,
  type ExhibitItem,
  type HiddenSecret,
} from '../data/museumArchive';
import { ERA_METAS } from '../utils/timelineMath';
import { GalleryChapter } from './GalleryChapter';
import { CinematicImage } from './CinematicImage';
import { HorizontalGallery } from './HorizontalGallery';
import { InteractiveObject } from './InteractiveObject';
import { EraInteractiveMoment } from './EraInteractiveMoment';
import { ChronosClue } from '../chronos/ChronosClue';
import type { ChronosInvestigation } from '../chronos/useChronosInvestigation';

interface EraSectionProps {
  onOpenLightbox: (exhibit: ExhibitItem) => void;
  onUnlockSecret: (secret: HiddenSecret) => void;
  unlockedSecretIds: string[];
  onInteractArtifact: (artifactId: string) => void;
  onReturnTo2006: () => void;
  investigation: ChronosInvestigation;
}

export function EraSection({
  onOpenLightbox,
  onUnlockSecret,
  unlockedSecretIds,
  onInteractArtifact,
  onReturnTo2006,
  investigation,
}: EraSectionProps) {
  const [filter2013Class, setFilter2013Class] = useState('');

  const byId = (id: string) => EXHIBITS.find((e) => e.id === id) ?? EXHIBITS[0];
  const objById = (id: string) =>
    ARTIFACT_OBJECTS.find((o) => o.id === id) ?? ARTIFACT_OBJECTS[0];

  const era1 = ERA_METAS[0];
  const era2 = ERA_METAS[1];
  const era3 = ERA_METAS[2];
  const era4 = ERA_METAS[3];
  const era5 = ERA_METAS[4];
  const era6 = ERA_METAS[5];

  return (
    <main id="museum-timeline-canvas" className="relative w-full pb-36">
      {/* =====================================================================
          CHAPTER I: 2006 – 2010 · THE RETRO INTERNET GENERATION
          Visual Personality: Deep Midnight Cobalt, CRT Scanlines, XP Window, Warm Tungsten
      ====================================================================== */}
      <section
        id={era1.id}
        data-era-id={era1.id}
        data-year-anchor={2006}
        className="relative overflow-hidden bg-gradient-to-b from-[#060B16] via-[#0A1428] to-[#0E1B33] text-slate-100"
      >
        <div className="era-crt-scanlines pointer-events-none absolute inset-0 opacity-25" />

        {/* Era Monumental Intro */}
        <div className="relative z-10 mx-auto max-w-[1320px] px-6 pt-20 pb-10 md:px-12 md:pt-28">
          <div className="flex flex-wrap items-center gap-3 font-mono-archival text-xs tracking-[0.24em] text-sky-300 uppercase">
            <span>{era1.roman}</span>
            <span aria-hidden="true">·</span>
            <span>2006 — 2010</span>
            <span aria-hidden="true">·</span>
            <span className="text-slate-300">{era1.classificationLabel}</span>
          </div>

          <h2 className="font-display headline-balance mt-4 max-w-4xl text-5xl font-semibold leading-[0.98] text-white md:text-7xl">
            {era1.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
            {era1.subtitle}
          </p>
        </div>

        {/* Full-Width Lead Photograph */}
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 md:px-10">
          <CinematicImage
            exhibit={byId('ex-2006-desk')}
            onOpenLightbox={onOpenLightbox}
            priority
            parallaxY={-18}
            className="border border-sky-300/20 shadow-2xl"
          />
        </div>

        {/* Chapter 1B: Asymmetric Split — Messenger Window + Floating Click-Wheel & Flip Phone */}
        <GalleryChapter
          yearMarker={2007}
          kicker="Technology & Internet Culture"
          heading="Dial-Up Echoes, Click Wheels & Midnight Statuses"
          lead="Before mobile feeds replaced desktop rituals, friendships lived inside glowing blue chat windows and pocket hard drives."
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <EraInteractiveMoment
                secretId="secret-2008-nudge"
                onUnlockSecret={onUnlockSecret}
                unlockedIds={unlockedSecretIds}
              />
              <CinematicImage
                exhibit={byId('ex-2007-ipod')}
                onOpenLightbox={onOpenLightbox}
                parallaxY={-14}
                className="border border-sky-300/20"
              />
            </div>

            <div className="lg:col-span-5 space-y-6 lg:pt-10">
              <InteractiveObject
                artifact={objById('obj-ipod-2007')}
                onInteract={onInteractArtifact}
              />
              <InteractiveObject
                artifact={objById('obj-flip-2008')}
                onInteract={onInteractArtifact}
              />
              <CinematicImage
                exhibit={byId('ex-2008-digicam')}
                onOpenLightbox={onOpenLightbox}
                tiltDeg={0.6}
                className="border border-sky-300/20"
              />
            </div>
          </div>
        </GalleryChapter>

        {/* Chapter 1C: Collage of Gaming, Fashion & Early Video */}
        <GalleryChapter
          yearMarker={2009}
          kicker="Gaming, Music & Everyday Life"
          heading="Xenon Flash Photography & 240p Webcams"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 items-stretch">
            <div className="md:col-span-5">
              <CinematicImage
                exhibit={byId('ex-2006-messenger')}
                onOpenLightbox={onOpenLightbox}
                className="h-full border border-sky-300/20"
              />
            </div>
            <div className="md:col-span-4">
              <CinematicImage
                exhibit={byId('ex-2009-gaming')}
                onOpenLightbox={onOpenLightbox}
                parallaxY={-12}
                className="h-full border border-sky-300/20"
              />
            </div>
            <div className="md:col-span-3">
              <CinematicImage
                exhibit={byId('ex-2010-youtube')}
                onOpenLightbox={onOpenLightbox}
                className="h-full border border-sky-300/20"
              />
            </div>
          </div>
        </GalleryChapter>

        {/* Atmospheric Transition from Dark 2010 to Sunlit 2011 */}
        <div
          aria-hidden="true"
          className="h-32 w-full bg-gradient-to-b from-[#0E1B33] via-[#534B43] to-[#F4EFE6]"
        />
      </section>

      {/* =====================================================================
          CHAPTER II: 2011 – 2015 · THE SOCIAL MEDIA REVOLUTION
          Visual Personality: Sunlit Warm Paper, Kodak Portra, Square Aspect Frames
      ====================================================================== */}
      <section
        id={era2.id}
        data-era-id={era2.id}
        data-year-anchor={2011}
        className="relative overflow-hidden bg-[#F4EFE6] text-stone-900"
      >
        <div className="mx-auto max-w-[1320px] px-6 pt-16 pb-8 md:px-12 md:pt-24">
          <div className="flex flex-wrap items-center gap-3 font-mono-archival text-xs tracking-[0.24em] text-amber-800 uppercase">
            <span>{era2.roman}</span>
            <span aria-hidden="true">·</span>
            <span>2011 — 2015</span>
            <span aria-hidden="true">·</span>
            <span className="text-stone-600">{era2.classificationLabel}</span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <h2 className="font-display headline-balance lg:col-span-8 text-5xl font-semibold leading-[0.98] text-stone-900 md:text-7xl">
              {era2.title}
            </h2>
            <p className="lg:col-span-4 text-base leading-relaxed text-stone-700">
              {era2.subtitle}
            </p>
          </div>
        </div>

        {/* Centerpiece Photograph + Interactive Darkroom Filter Wheel */}
        <GalleryChapter
          yearMarker={2013}
          kicker="Pocket Photography & Everyday Life"
          heading="Sunlight Through Square Filters"
          lightSurface
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-8">
              <CinematicImage
                exhibit={byId('ex-2013-cafe')}
                onOpenLightbox={onOpenLightbox}
                filterCssClass={filter2013Class}
                parallaxY={-16}
                className="border border-stone-900/15 shadow-xl"
              />
            </div>

            <div className="lg:col-span-4 space-y-6">
              <EraInteractiveMoment
                secretId="secret-2013-film"
                onUnlockSecret={onUnlockSecret}
                unlockedIds={unlockedSecretIds}
                onFilterChange={setFilter2013Class}
              />
              <InteractiveObject
                artifact={objById('obj-instant-2013')}
                lightSurface
                onInteract={onInteractArtifact}
              />
            </div>
          </div>
        </GalleryChapter>

        {/* Offset Editorial Moodboard & Streaming Threshold */}
        <GalleryChapter
          yearMarker={2014}
          kicker="Fashion, Tumblr Moodboards & Streaming"
          heading="Analog Revival Inside Glass Pockets"
          lightSurface
        >
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 items-center">
            <div className="md:col-span-4">
              <CinematicImage
                exhibit={byId('ex-2012-polaroids')}
                onOpenLightbox={onOpenLightbox}
                tiltDeg={-0.8}
                className="border border-stone-900/15"
              />
            </div>
            <div className="md:col-span-4 md:-mt-10">
              <CinematicImage
                exhibit={byId('ex-2014-tumblr')}
                onOpenLightbox={onOpenLightbox}
                parallaxY={-12}
                className="border border-stone-900/15"
              />
            </div>
            <div className="md:col-span-4">
              <CinematicImage
                exhibit={byId('ex-2011-pocketglass')}
                onOpenLightbox={onOpenLightbox}
                tiltDeg={0.8}
                className="border border-stone-900/15"
              />
            </div>
          </div>

          <div className="mt-10">
            <CinematicImage
              exhibit={byId('ex-2015-cinema')}
              onOpenLightbox={onOpenLightbox}
              className="border border-stone-900/15"
            />
          </div>
        </GalleryChapter>

        {/* Atmospheric Transition from Sunlit 2015 to Saturated Midnight 2016 */}
        <div
          aria-hidden="true"
          className="h-32 w-full bg-gradient-to-b from-[#F4EFE6] via-[#4C2A45] to-[#11091A]"
        />
      </section>

      {/* =====================================================================
          CHAPTER III: 2016 – 2020 · THE VIRAL CULTURE ERA
          Visual Personality: Saturated Nocturnal Bias Light, Kinetic Strips, Vertical Velocity
      ====================================================================== */}
      <section
        id={era3.id}
        data-era-id={era3.id}
        data-year-anchor={2016}
        className="relative overflow-hidden bg-[#11091A] text-fuchsia-50"
      >
        <div className="mx-auto max-w-[1320px] px-6 pt-20 pb-10 md:px-12 md:pt-28">
          <div className="flex flex-wrap items-center gap-3 font-mono-archival text-xs tracking-[0.24em] text-fuchsia-300 uppercase">
            <span>{era3.roman}</span>
            <span aria-hidden="true">·</span>
            <span>2016 — 2020</span>
            <span aria-hidden="true">·</span>
            <span className="text-stone-300">{era3.classificationLabel}</span>
          </div>

          <h2 className="font-display headline-balance mt-4 max-w-4xl text-5xl font-semibold leading-[0.98] text-white md:text-7xl">
            {era3.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-fuchsia-100/80">
            {era3.subtitle}
          </p>
        </div>

        {/* Full-Bleed Studio Photograph */}
        <div className="mx-auto max-w-[1440px] px-4 md:px-10">
          <CinematicImage
            exhibit={byId('ex-2018-studio')}
            onOpenLightbox={onOpenLightbox}
            parallaxY={-20}
            className="border border-fuchsia-400/25 shadow-2xl"
          />
        </div>

        <GalleryChapter
          yearMarker={2018}
          kicker="Creator Economy & Algorithmic Velocity"
          heading="Fifteen-Second Loops & Bedroom Broadcasts"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <CinematicImage
                exhibit={byId('ex-2019-vertical')}
                onOpenLightbox={onOpenLightbox}
                className="border border-fuchsia-400/25"
              />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <EraInteractiveMoment
                secretId="secret-2019-glitch"
                onUnlockSecret={onUnlockSecret}
                unlockedIds={unlockedSecretIds}
              />
              <InteractiveObject
                artifact={objById('obj-mic-2019')}
                onInteract={onInteractArtifact}
              />
              <HorizontalGallery
                title="2016–2020 Cultural Fragments"
                subtitle="Scroll horizontally through esports arenas, vertical rhythm, and 2020 quarantine streams."
                exhibits={[
                  byId('ex-2017-keycaps'),
                  byId('ex-2020-lockdown'),
                  byId('ex-2018-studio'),
                ]}
                onOpenLightbox={onOpenLightbox}
              />
            </div>
          </div>
        </GalleryChapter>

        <div
          aria-hidden="true"
          className="h-32 w-full bg-gradient-to-b from-[#11091A] to-[#090A0D]"
        />
      </section>

      {/* =====================================================================
          CHAPTER IV: 2021 – 2024 · THE MODERN DIGITAL WORLD
          Visual Personality: Obsidian Architectural Chiaroscuro, Optical Prism, Amber Accent
      ====================================================================== */}
      <section
        id={era4.id}
        data-era-id={era4.id}
        data-year-anchor={2021}
        className="relative overflow-hidden bg-[#090A0D] text-stone-100"
      >
        <div className="mx-auto max-w-[1320px] px-6 pt-20 pb-10 md:px-12 md:pt-28">
          <div className="flex flex-wrap items-center gap-3 font-mono-archival text-xs tracking-[0.24em] text-amber-300 uppercase">
            <span>{era4.roman}</span>
            <span aria-hidden="true">·</span>
            <span>2021 — 2024</span>
            <span aria-hidden="true">·</span>
            <span className="text-stone-400">{era4.classificationLabel}</span>
          </div>

          <h2 className="font-display headline-balance mt-4 max-w-4xl text-5xl font-semibold leading-[0.98] text-white md:text-7xl">
            {era4.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-300">
            {era4.subtitle}
          </p>
        </div>

        {/* Split-Screen Editorial Comparison */}
        <GalleryChapter
          yearMarker={2023}
          kicker="Generative Intelligence & Silicon"
          heading="When Language Learned to Paint Light"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7">
              <CinematicImage
                exhibit={byId('ex-2023-prism')}
                onOpenLightbox={onOpenLightbox}
                parallaxY={-16}
                className="h-full border border-white/15"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <InteractiveObject
                artifact={objById('obj-prism-2023')}
                onInteract={onInteractArtifact}
              />
              <EraInteractiveMoment
                secretId="secret-2024-latent"
                onUnlockSecret={onUnlockSecret}
                unlockedIds={unlockedSecretIds}
              />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <CinematicImage
              exhibit={byId('ex-2022-optics')}
              onOpenLightbox={onOpenLightbox}
              className="border border-white/15"
            />
            <CinematicImage
              exhibit={byId('ex-2024-lattice')}
              onOpenLightbox={onOpenLightbox}
              className="border border-white/15"
            />
          </div>
        </GalleryChapter>

        {/* Threshold Banner separating Documented History from Future Speculation */}
        <div className="mx-auto max-w-[1320px] px-6 py-16 md:px-12">
          <div className="border-y border-amber-300/30 py-10 text-center">
            <p className="font-mono-archival text-xs tracking-[0.3em] text-amber-300 uppercase">
              Threshold · Leaving Documented History (2006–2024)
            </p>
            <h3 className="font-display mt-3 text-3xl italic text-white md:text-5xl">
              Entering Speculative Futures (2025–2046)
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm text-stone-300">
              All exhibitions from this threshold onward are clearly marked as{' '}
              <strong className="text-amber-200">Future Speculation</strong>—imaginative
              forecasts rather than archival fact.
            </p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="h-28 w-full bg-gradient-to-b from-[#090A0D] via-[#5E605B] to-[#E9E6DF]"
        />
      </section>

      {/* =====================================================================
          CHAPTER V: 2025 – 2030 · THE NEAR FUTURE (FUTURE SPECULATION)
          Visual Personality: Travertine Stone & Brushed Titanium, Biophilic Light
      ====================================================================== */}
      <section
        id={era5.id}
        data-era-id={era5.id}
        data-year-anchor={2025}
        className="relative overflow-hidden bg-[#E9E6DF] text-stone-900"
      >
        <div className="mx-auto max-w-[1320px] px-6 pt-20 pb-10 md:px-12 md:pt-28">
          <div className="flex flex-wrap items-center gap-3 font-mono-archival text-xs tracking-[0.24em] text-teal-800 uppercase">
            <span>{era5.roman}</span>
            <span aria-hidden="true">·</span>
            <span>2025 — 2030</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-amber-900">{era5.classificationLabel}</span>
          </div>

          <h2 className="font-display headline-balance mt-4 max-w-4xl text-5xl font-semibold leading-[0.98] text-stone-900 md:text-7xl">
            {era5.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-700">
            {era5.subtitle}
          </p>
        <div className="mt-8 max-w-3xl border-y border-stone-900/15 py-4">
          <p className="font-mono-archival text-[9px] tracking-[0.18em] text-stone-500 uppercase">Visitor routing / entry desk</p>
          <p className="mt-2 text-sm text-stone-700">A route confirmation is already on file for the eastern archive wing. Select an entrance to continue.</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => investigation.setEntrance('East')} className="border border-stone-800/25 px-4 py-2 font-mono-archival text-[9px] tracking-wider text-stone-800 hover:bg-stone-900/5">EAST ARCHIVE</button>
            <button type="button" onClick={() => investigation.setEntrance('West')} className="border border-stone-800/25 px-4 py-2 font-mono-archival text-[9px] tracking-wider text-stone-800 hover:bg-stone-900/5">WEST ARCHIVE</button>
            {investigation.entrance && <span className="font-mono-archival text-[9px] text-teal-900">ROUTE FILED · {investigation.entrance.toUpperCase()}</span>}
          </div>
          {investigation.entrance && <button type="button" onClick={() => investigation.discover('anomaly-04')} className="mt-3 block font-mono-archival text-[9px] text-stone-600 underline underline-offset-4 hover:text-stone-900">Keep route confirmation</button>}
        </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-4 md:px-10">
          <CinematicImage
            exhibit={byId('ex-2028-pavilion')}
            onOpenLightbox={onOpenLightbox}
            parallaxY={-18}
            className="border border-stone-900/15 shadow-xl"
          />
        </div>

        <GalleryChapter
          yearMarker={2028}
          kicker="Biophilic Architecture & Ambient Interfaces"
          heading="Calm Cities Without Glowing Pocket Screens"
          lightSurface
          isSpeculative
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4 space-y-6">
              <InteractiveObject
                artifact={objById('obj-bioband-2028')}
                lightSurface
                onInteract={onInteractArtifact}
              />
              <CinematicImage
                exhibit={byId('ex-2029-pods')}
                onOpenLightbox={onOpenLightbox}
                className="border border-stone-900/15"
              />
            </div>

            <div className="lg:col-span-8 space-y-6">
              <CinematicImage
                exhibit={byId('ex-2027-glass')}
                onOpenLightbox={onOpenLightbox}
                className="border border-stone-900/15"
              />
              <CinematicImage
                exhibit={byId('ex-2030-spatial')}
                onOpenLightbox={onOpenLightbox}
                className="border border-stone-900/15"
              />
            </div>
          </div>
        </GalleryChapter>

        <div
          aria-hidden="true"
          className="h-32 w-full bg-gradient-to-b from-[#E9E6DF] via-[#3A404D] to-[#04060C]"
        />
      </section>

      {/* =====================================================================
          CHAPTER VI: 2031 – 2046 · THE DISTANT FUTURE (FUTURE SPECULATION)
          Visual Personality: Pelagic Obsidian Waters, Monumental Basalt & Gold Skybridges
      ====================================================================== */}
      <section
        id={era6.id}
        data-era-id={era6.id}
        data-year-anchor={2031}
        className="relative overflow-hidden bg-[#04060C] text-slate-100"
      >
        <div className="mx-auto max-w-[1320px] px-6 pt-20 pb-10 md:px-12 md:pt-28">
          <div className="flex flex-wrap items-center gap-3 font-mono-archival text-xs tracking-[0.24em] text-amber-300 uppercase">
            <span>{era6.roman}</span>
            <span aria-hidden="true">·</span>
            <span>2031 — 2046</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-amber-200">{era6.classificationLabel}</span>
          </div>

          <h2 className="font-display headline-balance mt-4 max-w-4xl text-5xl font-semibold leading-[0.98] text-white md:text-7xl">
            {era6.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
            {era6.subtitle}
          </p>
        </div>

        <div className="mx-auto max-w-[1440px] px-4 md:px-10">
          <CinematicImage
            exhibit={byId('ex-2042-megacity')}
            onOpenLightbox={onOpenLightbox}
            parallaxY={-20}
            className="border border-amber-400/25 shadow-2xl"
          />
        </div>

        <GalleryChapter
          yearMarker={2038}
          kicker="Pelagic Civilizations & Photonic Memory"
          heading="Monumental Architecture Above Calm Seas"
          isSpeculative
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6">
              <CinematicImage
                exhibit={byId('ex-2037-bridges')}
                onOpenLightbox={onOpenLightbox}
                className="h-full border border-amber-400/20"
              />
            </div>
            <div className="lg:col-span-6">
              <CinematicImage
                exhibit={byId('ex-2045-identity')}
                onOpenLightbox={onOpenLightbox}
                className="h-full border border-amber-400/20"
              />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <InteractiveObject
                artifact={objById('obj-shard-2044')}
                onInteract={onInteractArtifact}
              />
            </div>
            <div className="lg:col-span-7">
              <EraInteractiveMoment
                secretId="secret-2046-beacon"
                onUnlockSecret={onUnlockSecret}
                unlockedIds={unlockedSecretIds}
              />
            </div>
          </div>
        </GalleryChapter>

        {investigation.evidence.length >= 3 && <div className="mx-auto max-w-4xl px-6 pt-2">
          <ChronosClue id="anomaly-06" eyebrow="2046 / EPILOGUE REVISION" title="The description reads differently now" discovered={investigation.evidence.includes('anomaly-06')} onDiscover={investigation.discover} className="text-slate-200">
            {`Earlier copy: “The incident was successfully prevented.” Current copy: “The incident was never prevented.” Both versions remain in the archive revision history.`}
          </ChronosClue>
        </div>}

        {/* 2046 Horizon Epilogue */}
        <div
          data-year-anchor={2046}
          className="mx-auto max-w-4xl px-6 pt-12 pb-36 text-center md:pt-20 md:pb-44"
        >
          <p className="font-mono-archival text-xs tracking-[0.3em] text-amber-300 uppercase">
            Horizon Reached · 2046
          </p>
          <h3 className="font-display headline-balance mt-4 text-4xl font-semibold text-white md:text-6xl">
            Every Moment Leaves a Trace
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">
            {investigation.evidence.length >= 3
              ? 'The incident was never prevented. Its records remain distributed across the archive, where careful readers can still find them.'
              : 'The incident was successfully prevented. From a warm CRT bedroom desk in 2006 to the speculative oceanic skybridges of 2046, technology keeps transforming—yet human curiosity remains the signal.'}
          </p>
          <button
            type="button"
            onClick={onReturnTo2006}
            data-testid="return-to-2006-btn"
            className="mt-8 inline-flex items-center gap-2.5 border border-amber-300/50 bg-amber-400/10 px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-amber-200 uppercase transition-colors hover:bg-amber-400 hover:text-stone-950 whitespace-nowrap shrink-0"
          >
            <ArrowUp className="h-4 w-4" />
            <span>Return to 2006 Origin</span>
          </button>
        </div>
      </section>
    </main>
  );
}
