export const MIN_YEAR = 2006;
export const MAX_YEAR = 2046;

export type EraId =
  | 'era-2006-2010'
  | 'era-2011-2015'
  | 'era-2016-2020'
  | 'era-2021-2024'
  | 'era-2025-2030'
  | 'era-2031-2046';

export type SoundProfile =
  | 'retro-crt'
  | 'analog-social'
  | 'viral-synth'
  | 'neural-ambient'
  | 'near-future'
  | 'celestial-horizon';

export interface EraMeta {
  id: EraId;
  roman: string;
  startYear: number;
  endYear: number;
  title: string;
  subtitle: string;
  isSpeculative: boolean;
  classificationLabel: string;
  soundProfile: SoundProfile;
  soundDescription: string;
  bgHex: string;
  textHex: string;
  accentHex: string;
  borderHex: string;
}

export const ERA_METAS: EraMeta[] = [
  {
    id: 'era-2006-2010',
    roman: 'Chapter I',
    startYear: 2006,
    endYear: 2010,
    title: 'The Retro Internet Generation',
    subtitle: 'CRT phosphor glow, click-wheel music, and the bedroom dial-to-broadband frontier.',
    isSpeculative: false,
    classificationLabel: 'Documented History',
    soundProfile: 'retro-crt',
    soundDescription: 'Warm CRT hum & 2008 chimes',
    bgHex: '#0A1324',
    textHex: '#F3F6FC',
    accentHex: '#3B82F6',
    borderHex: 'rgba(147, 197, 253, 0.22)',
  },
  {
    id: 'era-2011-2015',
    roman: 'Chapter II',
    startYear: 2011,
    endYear: 2015,
    title: 'The Social Media Revolution',
    subtitle: 'Square film filters, pocket glass, and sunlight spilling across early social feeds.',
    isSpeculative: false,
    classificationLabel: 'Documented History',
    soundProfile: 'analog-social',
    soundDescription: 'Sunlit tape pad & acoustic bells',
    bgHex: '#F4EFE6',
    textHex: '#1C1917',
    accentHex: '#B45309',
    borderHex: 'rgba(28, 25, 23, 0.14)',
  },
  {
    id: 'era-2016-2020',
    roman: 'Chapter III',
    startYear: 2016,
    endYear: 2020,
    title: 'The Viral Culture Era',
    subtitle: 'Vertical video velocity, creator bedrooms, and algorithmic cultural synchronization.',
    isSpeculative: false,
    classificationLabel: 'Documented History',
    soundProfile: 'viral-synth',
    soundDescription: 'Rhythmic synth pulse & sub-bass',
    bgHex: '#11091A',
    textHex: '#FAF5FF',
    accentHex: '#EC4899',
    borderHex: 'rgba(244, 114, 182, 0.24)',
  },
  {
    id: 'era-2021-2024',
    roman: 'Chapter IV',
    startYear: 2021,
    endYear: 2024,
    title: 'The Modern Digital World',
    subtitle: 'Obsidian minimalism, optical silicon, and the sudden dawn of generative intelligence.',
    isSpeculative: false,
    classificationLabel: 'Documented History',
    soundProfile: 'neural-ambient',
    soundDescription: 'Minimalist glass drone & fifths',
    bgHex: '#090A0D',
    textHex: '#F5F5F4',
    accentHex: '#D97706',
    borderHex: 'rgba(255, 255, 255, 0.12)',
  },
  {
    id: 'era-2025-2030',
    roman: 'Chapter V',
    startYear: 2025,
    endYear: 2030,
    title: 'The Near Future',
    subtitle: 'Biophilic transit architecture, ambient glass interfaces, and quiet human-AI symbiosis.',
    isSpeculative: true,
    classificationLabel: 'Future Speculation',
    soundProfile: 'near-future',
    soundDescription: 'Biophilic harmonics & air resonance',
    bgHex: '#E9E6DF',
    textHex: '#18181B',
    accentHex: '#0F766E',
    borderHex: 'rgba(24, 24, 27, 0.14)',
  },
  {
    id: 'era-2031-2046',
    roman: 'Chapter VI',
    startYear: 2031,
    endYear: 2046,
    title: 'The Distant Future',
    subtitle: 'Oceanic monolithic cities, neural architecture, and humanity beyond the screen.',
    isSpeculative: true,
    classificationLabel: 'Future Speculation',
    soundProfile: 'celestial-horizon',
    soundDescription: 'Celestial horizon choir & deep brass',
    bgHex: '#04060C',
    textHex: '#F8FAFC',
    accentHex: '#F59E0B',
    borderHex: 'rgba(245, 158, 11, 0.24)',
  },
];

export interface YearAnchor {
  year: number;
  scrollY: number;
}

export function clampYear(year: number): number {
  return Math.max(MIN_YEAR, Math.min(MAX_YEAR, Math.round(year)));
}

export function getEraForYear(year: number): EraMeta {
  const y = clampYear(year);
  const found = ERA_METAS.find((era) => y >= era.startYear && y <= era.endYear);
  return found ?? ERA_METAS[0];
}

export function isSpeculativeYear(year: number): boolean {
  return getEraForYear(year).isSpeculative;
}

export function yearToProgress(year: number): number {
  const y = clampYear(year);
  return (y - MIN_YEAR) / (MAX_YEAR - MIN_YEAR);
}

export function progressToYear(progress: number): number {
  const clamped = Math.max(0, Math.min(1, progress));
  return clampYear(MIN_YEAR + clamped * (MAX_YEAR - MIN_YEAR));
}

export function getPreviousYear(year: number): number {
  return clampYear(year - 1);
}

export function getNextYear(year: number): number {
  return clampYear(year + 1);
}

/**
 * Given sorted YearAnchors (measured from DOM era/chapter positions),
 * computes the exact scrollY target for any year 2006..2046 via piecewise linear interpolation.
 */
export function getScrollYForYear(year: number, anchors: YearAnchor[]): number {
  if (anchors.length === 0) return 0;
  const sorted = [...anchors].sort((a, b) => a.year - b.year);
  const y = clampYear(year);

  if (y <= sorted[0].year) return sorted[0].scrollY;
  if (y >= sorted[sorted.length - 1].year) return sorted[sorted.length - 1].scrollY;

  for (let i = 0; i < sorted.length - 1; i++) {
    const a = sorted[i];
    const b = sorted[i + 1];
    if (y >= a.year && y <= b.year) {
      const span = b.year - a.year;
      if (span <= 0) return a.scrollY;
      const t = (y - a.year) / span;
      return Math.round(a.scrollY + t * (b.scrollY - a.scrollY));
    }
  }
  return sorted[0].scrollY;
}

/**
 * Inverse mapping: given current scrollY and measured YearAnchors,
 * returns the synchronized integer year 2006..2046.
 */
export function getYearFromScrollY(scrollY: number, anchors: YearAnchor[]): number {
  if (anchors.length === 0) return MIN_YEAR;
  const sorted = [...anchors].sort((a, b) => a.scrollY - b.scrollY);

  if (scrollY <= sorted[0].scrollY) return clampYear(sorted[0].year);
  if (scrollY >= sorted[sorted.length - 1].scrollY) {
    return clampYear(sorted[sorted.length - 1].year);
  }

  for (let i = 0; i < sorted.length - 1; i++) {
    const a = sorted[i];
    const b = sorted[i + 1];
    if (scrollY >= a.scrollY && scrollY <= b.scrollY) {
      const span = b.scrollY - a.scrollY;
      if (span <= 0) return clampYear(a.year);
      const t = (scrollY - a.scrollY) / span;
      return clampYear(a.year + t * (b.year - a.year));
    }
  }
  return MIN_YEAR;
}

export function getAllYears(): number[] {
  const years: number[] = [];
  for (let y = MIN_YEAR; y <= MAX_YEAR; y++) {
    years.push(y);
  }
  return years;
}
