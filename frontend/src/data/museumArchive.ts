import type { EraId } from '../utils/timelineMath';

export interface ExhibitItem {
  id: string;
  accession: string;
  year: number;
  eraId: EraId;
  category: string;
  title: string;
  caption: string;
  medium: string;
  isSpeculative: boolean;
  /** Primary local generated image path or 'procedural' for bespoke canvas/SVG archival plate */
  imageSrc: string;
  imageCropClass?: string;
  proceduralTheme?:
    | 'xp-messenger'
    | 'ipod-wheel'
    | 'digicam-ccd'
    | 'polaroid-grid'
    | 'vinyl-indie'
    | 'tumblr-collage'
    | 'glitch-feed'
    | 'esports-stage'
    | 'vinyl-neon'
    | 'latent-lattice'
    | 'glass-monolith'
    | 'ambient-hud'
    | 'transit-blueprint'
    | 'orbital-city'
    | 'neural-horizon';
  aspectRatio: '16/9' | '4/3' | '1/1' | '3/4';
}

export interface ArtifactObject {
  id: string;
  eraId: EraId;
  year: number;
  name: string;
  category: string;
  shortNote: string;
  story: string;
  specs: string;
  isSpeculative: boolean;
  glyphType:
    | 'mp3-player'
    | 'flip-phone'
    | 'digicam'
    | 'smartphone-2012'
    | 'instant-cam'
    | 'studio-mic'
    | 'game-controller'
    | 'optical-prism'
    | 'bio-band'
    | 'memory-shard';
  interactiveActionLabel: string;
  interactiveModes: string[];
}

export interface HiddenSecret {
  id: string;
  eraId: EraId;
  year: number;
  title: string;
  triggerHint: string;
  revelation: string;
  archiveDate: string;
}

export const ERA_IMAGES = {
  era2006: '/src/assets/images/era_2006_retro_desk_1796347130041.jpg',
  era2013: '/src/assets/images/era_2013_social_analog_1796347130313.jpg',
  era2018: '/src/assets/images/era_2018_viral_neon_1796347129692.jpg',
  era2023: '/src/assets/images/era_2023_neural_dawn_1796347130683.jpg',
  era2028: '/src/assets/images/era_2028_near_future_1796347132221.jpg',
  era2042: '/src/assets/images/era_2042_distant_future_1796347131018.jpg',
} as const;

export const EXHIBITS: ExhibitItem[] = [
  // ================= CHAPTER I: 2006 - 2010 =================
  {
    id: 'ex-2006-desk',
    accession: 'ARC-2006-01A',
    year: 2008,
    eraId: 'era-2006-2010',
    category: 'Everyday Life · Bedroom Frontier',
    title: 'After-Hours Broadband Desk',
    caption:
      'Tungsten lamp light across a boxy CRT monitor, coiled white earbuds, and a compact silver camera waiting to upload weekend photos.',
    medium: '35mm Documentary Plate · Warm Tungsten',
    isSpeculative: false,
    imageSrc: ERA_IMAGES.era2006,
    aspectRatio: '16/9',
  },
  {
    id: 'ex-2007-ipod',
    accession: 'ARC-2007-04C',
    year: 2007,
    eraId: 'era-2006-2010',
    category: 'Technology & Music',
    title: '1,000 Songs in a Brushed Aluminum Pocket',
    caption:
      'Macro view of the anodized scroll wheel and white earphone cord that turned every bus ride into a private soundtrack.',
    medium: 'Detail Study · Click-Wheel Archive',
    isSpeculative: false,
    imageSrc: ERA_IMAGES.era2006,
    imageCropClass: 'object-[56%_82%] scale-[1.85]',
    aspectRatio: '4/3',
  },
  {
    id: 'ex-2008-digicam',
    accession: 'ARC-2008-09B',
    year: 2008,
    eraId: 'era-2006-2010',
    category: 'Photography & Youth Culture',
    title: 'Direct Flash & CCD Grain',
    caption:
      'Before computational bokeh, pocket digital cameras froze late-night concerts and skateparks with unapologetic xenon flash.',
    medium: 'Detail Study · Compact CCD Optics',
    isSpeculative: false,
    imageSrc: ERA_IMAGES.era2006,
    imageCropClass: 'object-[74%_70%] scale-[1.9]',
    aspectRatio: '1/1',
  },
  {
    id: 'ex-2006-messenger',
    accession: 'ARC-2006-11F',
    year: 2006,
    eraId: 'era-2006-2010',
    category: 'Internet Culture',
    title: 'Appear Offline / Away Message Poetry',
    caption:
      'Custom fonts, lyric away statuses, and the unmistakable thrill of a friend signing in at 11:42 PM.',
    medium: 'Archival Interface Reconstruction · CRT Phosphor',
    isSpeculative: false,
    imageSrc: ERA_IMAGES.era2006,
    imageCropClass: 'object-[30%_44%] scale-[1.7]',
    aspectRatio: '4/3',
  },
  {
    id: 'ex-2009-gaming',
    accession: 'ARC-2009-14D',
    year: 2009,
    eraId: 'era-2006-2010',
    category: 'Gaming & Fashion',
    title: 'Split-Screen Couch Nights & Graphic Hoodies',
    caption:
      'Four controllers tangled across living-room carpets, shutter shades, skinny denim, and burned CD-R mixtapes labelled in marker.',
    medium: 'Archival Specimen Plate · 2009 Culture',
    isSpeculative: false,
    imageSrc: 'procedural',
    proceduralTheme: 'digicam-ccd',
    aspectRatio: '4/3',
  },
  {
    id: 'ex-2010-youtube',
    accession: 'ARC-2010-18K',
    year: 2010,
    eraId: 'era-2006-2010',
    category: 'Film & Early Video',
    title: '240p Star Ratings & Bedroom Vlogs',
    caption:
      'Low-resolution webcams made ordinary kitchens feel like broadcast studios long before algorithms curated the homepage.',
    medium: 'Archival Specimen Plate · 4:3 Broadcast',
    isSpeculative: false,
    imageSrc: 'procedural',
    proceduralTheme: 'ipod-wheel',
    aspectRatio: '4/3',
  },

  // ================= CHAPTER II: 2011 - 2015 =================
  {
    id: 'ex-2013-cafe',
    accession: 'ARC-2013-02A',
    year: 2013,
    eraId: 'era-2011-2015',
    category: 'Everyday Life · The Square Frame',
    title: 'Morning Light, Espresso & Square Memories',
    caption:
      'The world suddenly fit inside a 1:1 crop—warm window light, instant prints beside glass smartphones, and tactile nostalgia.',
    medium: 'Kodak Portra 400 · Cafe Documentary',
    isSpeculative: false,
    imageSrc: ERA_IMAGES.era2013,
    aspectRatio: '4/3',
  },
  {
    id: 'ex-2012-polaroids',
    accession: 'ARC-2012-05M',
    year: 2012,
    eraId: 'era-2011-2015',
    category: 'Photography & Social Feeds',
    title: 'Faded Vignettes & Handwritten Borders',
    caption:
      'Digital snapshots borrowed the warmth of chemical film—Valencia glows, soft shadows, and captions scribbled in white ink.',
    medium: 'Detail Study · Analog-Digital Hybrid',
    isSpeculative: false,
    imageSrc: ERA_IMAGES.era2013,
    imageCropClass: 'object-[42%_76%] scale-[1.85]',
    aspectRatio: '1/1',
  },
  {
    id: 'ex-2011-pocketglass',
    accession: 'ARC-2011-08P',
    year: 2011,
    eraId: 'era-2011-2015',
    category: 'Technology',
    title: 'Skeuomorphic Glass Icons',
    caption:
      'Stitched leather notes, glossy app tiles, and the first generation of pocket screens that replaced the family desktop.',
    medium: 'Detail Study · Mobile Hardware',
    isSpeculative: false,
    imageSrc: ERA_IMAGES.era2013,
    imageCropClass: 'object-[26%_74%] scale-[1.9]',
    aspectRatio: '4/3',
  },
  {
    id: 'ex-2014-tumblr',
    accession: 'ARC-2014-12T',
    year: 2014,
    eraId: 'era-2011-2015',
    category: 'Fashion, Music & Internet Culture',
    title: 'Indie Vinyl Sleeves & Reblogged Moodboards',
    caption:
      'Pastel grunge, flannel jackets, early streaming playlists, and late-night visual collages curated across anonymous blogs.',
    medium: 'Archival Editorial Plate · Moodboard',
    isSpeculative: false,
    imageSrc: 'procedural',
    proceduralTheme: 'tumblr-collage',
    aspectRatio: '3/4',
  },
  {
    id: 'ex-2015-cinema',
    accession: 'ARC-2015-19V',
    year: 2015,
    eraId: 'era-2011-2015',
    category: 'Streaming & Pop Culture',
    title: 'Binge-Watching Replaces Friday Video Rentals',
    caption:
      'Fiber broadband turned entire television seasons into single-weekend communal conversations across feeds.',
    medium: 'Archival Plate · Streaming Dawn',
    isSpeculative: false,
    imageSrc: 'procedural',
    proceduralTheme: 'vinyl-indie',
    aspectRatio: '16/9',
  },

  // ================= CHAPTER III: 2016 - 2020 =================
  {
    id: 'ex-2018-studio',
    accession: 'ARC-2018-03A',
    year: 2018,
    eraId: 'era-2016-2020',
    category: 'Creator Economy & Gaming',
    title: 'The Bedroom Broadcast Studio',
    caption:
      'Acoustic foam, RGB bias lighting, and condenser microphones transformed bedrooms into global live-streaming networks.',
    medium: 'Leica 35mm · Saturated Bias Light',
    isSpeculative: false,
    imageSrc: ERA_IMAGES.era2018,
    aspectRatio: '16/9',
  },
  {
    id: 'ex-2019-vertical',
    accession: 'ARC-2019-07S',
    year: 2019,
    eraId: 'era-2016-2020',
    category: 'Internet Culture & Short Video',
    title: 'Nine-by-Sixteen Rhythm',
    caption:
      'Fifteen-second loops, beat-synced jump cuts, and ephemeral stories rewired music charts and choreography worldwide.',
    medium: 'Archival Kinetic Frame · 9:16 Era',
    isSpeculative: false,
    imageSrc: 'procedural',
    proceduralTheme: 'glitch-feed',
    aspectRatio: '3/4',
  },
  {
    id: 'ex-2017-keycaps',
    accession: 'ARC-2017-10K',
    year: 2017,
    eraId: 'era-2016-2020',
    category: 'Gaming & Sound',
    title: 'Tactile Switches & Midnight Tournaments',
    caption:
      'Mechanical keyboards, battle-royale squad comms, and arena esports packed stadiums while millions watched on second screens.',
    medium: 'Detail Study · Creator Desk',
    isSpeculative: false,
    imageSrc: ERA_IMAGES.era2018,
    imageCropClass: 'object-[42%_82%] scale-[1.85]',
    aspectRatio: '4/3',
  },
  {
    id: 'ex-2020-lockdown',
    accession: 'ARC-2020-16L',
    year: 2020,
    eraId: 'era-2016-2020',
    category: 'Everyday Life & Film',
    title: 'Windows Lit From Within',
    caption:
      'In a quiet spring, concerts moved onto living-room livestreams and sourdough shared bandwidth with remote classrooms.',
    medium: 'Archival Plate · 2020 Pulse',
    isSpeculative: false,
    imageSrc: 'procedural',
    proceduralTheme: 'esports-stage',
    aspectRatio: '16/9',
  },

  // ================= CHAPTER IV: 2021 - 2024 =================
  {
    id: 'ex-2023-prism',
    accession: 'ARC-2023-01A',
    year: 2023,
    eraId: 'era-2021-2024',
    category: 'Artificial Intelligence & Design',
    title: 'Refraction of Language Into Light',
    caption:
      'Minimalist obsidian hardware met a sudden inflection point: natural language began synthesizing code, imagery, and voice.',
    medium: 'Medium Format Studio · Chiaroscuro',
    isSpeculative: false,
    imageSrc: ERA_IMAGES.era2023,
    aspectRatio: '4/3',
  },
  {
    id: 'ex-2022-optics',
    accession: 'ARC-2022-05G',
    year: 2022,
    eraId: 'era-2021-2024',
    category: 'Technology & Hardware',
    title: 'Precision Anodized Silicon',
    caption:
      'Fanless efficiency, neural co-processors, and edge computation blurred the boundary between workstation and studio instrument.',
    medium: 'Detail Study · Obsidian Hardware',
    isSpeculative: false,
    imageSrc: ERA_IMAGES.era2023,
    imageCropClass: 'object-[36%_64%] scale-[1.75]',
    aspectRatio: '16/9',
  },
  {
    id: 'ex-2024-lattice',
    accession: 'ARC-2024-09N',
    year: 2024,
    eraId: 'era-2021-2024',
    category: 'Generative Media & Culture',
    title: 'Latent Space & Real-Time Worlds',
    caption:
      'Creators began sculpting alongside generative models—sampling atmospheres, synthetic voices, and hyper-clean neo-minimal fashion.',
    medium: 'Generative Architecture Diagram · 2024',
    isSpeculative: false,
    imageSrc: 'procedural',
    proceduralTheme: 'latent-lattice',
    aspectRatio: '4/3',
  },

  // ================= CHAPTER V: 2025 - 2030 (FUTURE SPECULATION) =================
  {
    id: 'ex-2028-pavilion',
    accession: 'SPEC-2028-01F',
    year: 2028,
    eraId: 'era-2025-2030',
    category: 'Future Speculation · Intelligent Architecture',
    title: 'The Biophilic Transit Commons',
    caption:
      'Travertine terraces draped in vertical forests where silent autonomous pods glide past ambient architectural glass.',
    medium: 'Speculative Visual Forecast · 2028',
    isSpeculative: true,
    imageSrc: ERA_IMAGES.era2028,
    aspectRatio: '16/9',
  },
  {
    id: 'ex-2027-glass',
    accession: 'SPEC-2027-04A',
    year: 2027,
    eraId: 'era-2025-2030',
    category: 'Future Speculation · Ambient Interfaces',
    title: 'Interfaces Dissolved Into Architecture',
    caption:
      'Instead of glowing rectangles held in hands, wayfinding and translation shimmer softly across public glass only when needed.',
    medium: 'Speculative Detail Study · Optical Glass',
    isSpeculative: true,
    imageSrc: ERA_IMAGES.era2028,
    imageCropClass: 'object-[78%_34%] scale-[1.9]',
    aspectRatio: '4/3',
  },
  {
    id: 'ex-2029-pods',
    accession: 'SPEC-2029-08M',
    year: 2029,
    eraId: 'era-2025-2030',
    category: 'Future Speculation · Mobility & Lifestyle',
    title: 'Quiet Electric Corridors',
    caption:
      'Reclaimed asphalt turns into shaded botanical promenades as shared electric micro-transit weaves silently beneath timber canopies.',
    medium: 'Speculative Detail Study · Autonomous Transit',
    isSpeculative: true,
    imageSrc: ERA_IMAGES.era2028,
    imageCropClass: 'object-[26%_74%] scale-[1.8]',
    aspectRatio: '1/1',
  },
  {
    id: 'ex-2030-spatial',
    accession: 'SPEC-2030-12H',
    year: 2030,
    eraId: 'era-2025-2030',
    category: 'Future Speculation · Communication',
    title: 'Spatial Presence Rooms',
    caption:
      'Lightweight optical eyewear projects life-size conversational presence across continents with zero screen fatigue.',
    medium: 'Speculative Spatial Blueprint · 2030',
    isSpeculative: true,
    imageSrc: 'procedural',
    proceduralTheme: 'ambient-hud',
    aspectRatio: '16/9',
  },

  // ================= CHAPTER VI: 2031 - 2046 (FUTURE SPECULATION) =================
  {
    id: 'ex-2042-megacity',
    accession: 'SPEC-2042-01X',
    year: 2042,
    eraId: 'era-2031-2046',
    category: 'Future Speculation · Monumental Civilization',
    title: 'Pelagic Monoliths & Skybridges',
    caption:
      'Floating coastal arcologies cast in basalt and pearlescent titanium, linked by golden aerial promenades above mirror-calm seas.',
    medium: 'Speculative Architectural Vision · 2042',
    isSpeculative: true,
    imageSrc: ERA_IMAGES.era2042,
    aspectRatio: '16/9',
  },
  {
    id: 'ex-2037-bridges',
    accession: 'SPEC-2037-05S',
    year: 2037,
    eraId: 'era-2031-2046',
    category: 'Future Speculation · Transit & Energy',
    title: 'Solar-Spun Aerial Walkways',
    caption:
      'Suspended kilometers above tidal turbines, lightweight magnetic skybridges carry silent commuters through twilight mist.',
    medium: 'Speculative Detail Study · 2037',
    isSpeculative: true,
    imageSrc: ERA_IMAGES.era2042,
    imageCropClass: 'object-[50%_54%] scale-[1.85]',
    aspectRatio: '4/3',
  },
  {
    id: 'ex-2045-identity',
    accession: 'SPEC-2045-09Q',
    year: 2045,
    eraId: 'era-2031-2046',
    category: 'Future Speculation · Human-Machine Synthesis',
    title: 'Living Memory Archives',
    caption:
      'Experiences, melodies, and sensory rooms are preserved as navigable spatial echoes—each visitor leaving an imprint in light.',
    medium: 'Speculative Horizon Study · 2045',
    isSpeculative: true,
    imageSrc: 'procedural',
    proceduralTheme: 'orbital-city',
    aspectRatio: '16/9',
  },
];

export const ARTIFACT_OBJECTS: ArtifactObject[] = [
  {
    id: 'obj-ipod-2007',
    eraId: 'era-2006-2010',
    year: 2007,
    name: 'Click-Wheel Portable Player',
    category: 'Personal Audio · 2007',
    shortNote: 'Capacitive thumb wheel, 80 GB spinning hard drive.',
    story:
      'Before cloud streaming, curating your pocket library meant carefully syncing MP3 folders over USB 2.0 and protecting the mirror-chrome backplate from scratches.',
    specs: '2.5" QVGA LCD · 30-Pin Dock · White Earbuds',
    isSpeculative: false,
    glyphType: 'mp3-player',
    interactiveActionLabel: 'Spin Track Wheel',
    interactiveModes: [
      '01. Midnight City (Demo Rip).mp3',
      '02. Fluorescent Youth — 128kbps.mp3',
      '03. Summer Mixtape_FINAL2.mp3',
    ],
  },
  {
    id: 'obj-flip-2008',
    eraId: 'era-2006-2010',
    year: 2008,
    name: 'T9 Clamshell Handset',
    category: 'Mobile Hardware · 2008',
    shortNote: 'Satisfying spring hinge and tactile keypad.',
    story:
      'You could compose an entire text message inside a jacket pocket using predictive T9 keystrokes without ever glancing at the monochrome outer screen.',
    specs: '1.3 MP Lens · Polyphonic Ringtone · 160-Char SMS',
    isSpeculative: false,
    glyphType: 'flip-phone',
    interactiveActionLabel: 'Flip Hinge',
    interactiveModes: [
      'Clamshell Closed · 11:42 PM',
      '1 New SMS: "get on msn!!"',
      'T9 Draft: "omw 2 the arcade"',
    ],
  },
  {
    id: 'obj-instant-2013',
    eraId: 'era-2011-2015',
    year: 2013,
    name: 'Square Filter Darkroom',
    category: 'Social Photography · 2013',
    shortNote: 'Analog warmth simulated in pocket glass.',
    story:
      'Every coffee cup, vinyl record, and sunset passed through a digital darkroom of high-contrast vignettes and bleached borders before reaching friends.',
    specs: '1:1 Aspect · 8MP Sensor · Warm Tint Curves',
    isSpeculative: false,
    glyphType: 'instant-cam',
    interactiveActionLabel: 'Cycle 2013 Filter',
    interactiveModes: [
      'Natural Daylight (Original)',
      'Portra Warmth +18 Fade',
      '1977 Vintage Amber',
    ],
  },
  {
    id: 'obj-mic-2019',
    eraId: 'era-2016-2020',
    year: 2019,
    name: 'Cardioid Studio Condenser',
    category: 'Creator Hardware · 2019',
    shortNote: 'Broadcast clarity on a bedroom boom arm.',
    story:
      'Teenagers and independent essayists built audiences larger than cable networks using a single USB condenser mic and late-night editing timelines.',
    specs: '48kHz / 24-bit · Boom Arm · Pop Filter',
    isSpeculative: false,
    glyphType: 'studio-mic',
    interactiveActionLabel: 'Monitor Gain',
    interactiveModes: [
      'Standby · -48 dBFS Room Tone',
      'Live Stream Active · 14.2k Viewers',
      'Podcast Cut · Warm Voice EQ',
    ],
  },
  {
    id: 'obj-prism-2023',
    eraId: 'era-2021-2024',
    year: 2023,
    name: 'Optical Attention Prism',
    category: 'Generative Era · 2023',
    shortNote: 'Language tokens refracted into multimodal form.',
    story:
      'A symbolic artifact of the generative wave: human prompts split like white light through a crystal lattice into cinema, architecture, and software.',
    specs: 'Transformer Weights · Multimodal Latent Field',
    isSpeculative: false,
    glyphType: 'optical-prism',
    interactiveActionLabel: 'Refract Beam',
    interactiveModes: [
      'Prompt Vector: "Sunlit Brutalist Pavilion"',
      'Latent Step 16/32 · Form Crystallizing',
      'Synthesized Output · 4K Specular Light',
    ],
  },
  {
    id: 'obj-bioband-2028',
    eraId: 'era-2025-2030',
    year: 2028,
    name: 'Ambient Travertine Beacon',
    category: 'Future Speculation · 2028',
    shortNote: 'Screenless haptic & bone-conduction companion.',
    story:
      'Speculative urban hardware designed to whisper directions and translate street dialogue without pulling your eyes away from architecture.',
    specs: 'Solar Micro-Weave · Zero-Screen Ambient Sync',
    isSpeculative: true,
    glyphType: 'bio-band',
    interactiveActionLabel: 'Shift Ambient Mode',
    interactiveModes: [
      'Quiet Focus · Notifications Paused',
      'Transit Sync · Pod Gate B4 in 2 min',
      'Botanical Walk · Air Quality Optimal',
    ],
  },
  {
    id: 'obj-shard-2044',
    eraId: 'era-2031-2046',
    year: 2044,
    name: 'Chronosphere Memory Shard',
    category: 'Future Speculation · 2044',
    shortNote: 'Crystalline optical archive holding sensory eras.',
    story:
      'In this speculative 2040s museum exhibit, entire decades of human music, weather, and street noise are stored inside millimeter-thin photonic glass.',
    specs: 'Photonic Quartz · Multi-Sensory Recall',
    isSpeculative: true,
    glyphType: 'memory-shard',
    interactiveActionLabel: 'Resonate Shard',
    interactiveModes: [
      'Echo 2008: Rain on CRT Glass',
      'Echo 2024: First Synthetic Symphony',
      'Echo 2046: Twilight Over Pelagic City',
    ],
  },
];

export const HIDDEN_SECRETS: Record<string, HiddenSecret> = {
  'secret-2008-nudge': {
    id: 'secret-2008-nudge',
    eraId: 'era-2006-2010',
    year: 2008,
    title: 'The 11:48 PM Messenger Nudge',
    triggerHint: 'Send a classic 2008 nudge inside the Messenger terminal',
    revelation:
      'Hidden Archive Note: Before read receipts or typing bubbles, sending a Nudge rattled your friend’s entire CRT monitor across the room—an unforgettable digital knock on the door.',
    archiveDate: 'Archived Nov 14, 2008 · 23:48 Local',
  },
  'secret-2013-film': {
    id: 'secret-2013-film',
    eraId: 'era-2011-2015',
    year: 2013,
    title: 'Double-Exposed Film Roll',
    triggerHint: 'Cycle all darkroom filters on the 2013 cafe plate',
    revelation:
      'Hidden Archive Note: Between 2011 and 2014, millions carried 8-megapixel glass computers solely to recreate the imperfect light leaks of 1970s plastic film cameras.',
    archiveDate: 'Archived Jun 09, 2013 · Golden Hour',
  },
  'secret-2019-glitch': {
    id: 'secret-2016-2020',
    eraId: 'era-2016-2020',
    year: 2019,
    title: 'Signal Lost in the 15-Second Loop',
    triggerHint: 'Tune the VCR Glitch Dial in Chapter III',
    revelation:
      'Hidden Archive Note: In 2019, an obscure 1980s synth track could top global charts overnight simply by backing 400,000 synchronized bedroom dance edits.',
    archiveDate: 'Archived Oct 22, 2019 · Viral Peak',
  },
  'secret-2024-latent': {
    id: 'secret-2024-latent',
    eraId: 'era-2021-2024',
    year: 2024,
    title: 'Coordinates of the Latent Mirror',
    triggerHint: 'Inspect the refractive prism coordinates in Chapter IV',
    revelation:
      'Hidden Archive Note: For the first time in cultural history, humanity trained mathematical mirrors on its entire digitized library—forcing artists to redefine authorship itself.',
    archiveDate: 'Archived Mar 18, 2024 · Studio Log',
  },
  'secret-2046-beacon': {
    id: 'secret-2046-beacon',
    eraId: 'era-2031-2046',
    year: 2046,
    title: 'Transmission From Horizon 2046',
    triggerHint: 'Activate the Temporal Beacon in the 2046 Epilogue',
    revelation:
      'Future Speculation Note: Looking back from 2046, the screens of 2006 look like glowing campfires—small warm windows where an entire planet first learned to speak together in real time.',
    archiveDate: 'Speculative Log · Horizon 2046',
  },
};
