import type { ExhibitItem } from '../data/museumArchive';

interface ProceduralPlateProps {
  exhibit: ExhibitItem;
}

export function ProceduralPlate({ exhibit }: ProceduralPlateProps) {
  switch (exhibit.proceduralTheme) {
    case 'digicam-ccd':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0f1f3d] via-[#13294b] to-[#081020] p-6 pb-28 text-sky-100">
          <div className="era-crt-scanlines pointer-events-none absolute inset-0 opacity-45" />
          <div className="relative z-10 flex h-full flex-col justify-between border border-sky-300/20 p-5">
            <div className="flex items-center justify-between text-[11px] font-mono-archival text-sky-300/80">
              <span>CCD 7.1MP · ISO 800</span>
              <span>XENON FLASH · 2009</span>
            </div>
            <div className="my-auto flex items-center justify-center">
              <svg viewBox="0 0 320 180" className="w-full max-w-[280px]" aria-hidden="true">
                <rect x="20" y="25" width="280" height="130" rx="18" fill="#172554" stroke="#60a5fa" strokeWidth="1.5" />
                <circle cx="96" cy="90" r="34" fill="#0f172a" stroke="#93c5fd" strokeWidth="2" />
                <path d="M96 68 V112 M74 90 H118" stroke="#e0f2fe" strokeWidth="8" strokeLinecap="round" />
                <circle cx="205" cy="74" r="9" fill="#38bdf8" />
                <circle cx="229" cy="90" r="9" fill="#f43f5e" />
                <circle cx="205" cy="106" r="9" fill="#22c55e" />
                <circle cx="181" cy="90" r="9" fill="#facc15" />
                <rect x="135" y="128" width="50" height="8" rx="4" fill="#93c5fd" opacity="0.55" />
              </svg>
            </div>
          </div>
        </div>
      );

    case 'ipod-wheel':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#1a2234] to-[#0a0f1c] p-6 pb-28 text-slate-100">
          <div className="era-crt-scanlines pointer-events-none absolute inset-0 opacity-30" />
          <div className="relative z-10 flex h-full flex-col justify-between border border-white/15 p-5">
            <div className="flex items-center justify-between text-[11px] font-mono-archival text-slate-300">
              <span>240P STREAM ARCHIVE</span>
              <span>4:3 FRAME</span>
            </div>
            <div className="my-auto flex flex-col items-center gap-3">
              <div className="w-full max-w-[250px] border border-white/20 bg-black/70 p-3">
                <div className="flex aspect-video items-center justify-center bg-gradient-to-tr from-sky-900/60 via-slate-900 to-amber-900/40">
                  <div className="flex h-11 w-14 items-center justify-center rounded-md bg-rose-600/90">
                    <div className="ml-1 h-0 w-0 border-y-[7px] border-l-[12px] border-y-transparent border-l-white" />
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-1 flex-1 bg-white/20">
                    <div className="h-full w-2/5 bg-rose-500" />
                  </div>
                  <span className="font-mono-archival text-[10px] text-slate-300">01:42</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-amber-400" aria-hidden="true">
                {'★★★★★'.split('').map((s, idx) => (
                  <span key={idx} className="text-xs">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case 'tumblr-collage':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#ebe3d5] p-6 pb-28 text-stone-900">
          <div className="grid h-full grid-cols-2 gap-3">
            <div className="flex flex-col justify-between bg-[#d8cbb8] p-4">
              <span className="font-mono-archival text-[10px] tracking-widest text-stone-700 uppercase">
                Reblog · 2014
              </span>
              <p className="font-display text-xl italic leading-snug text-stone-900">
                “Late rain on cassette plastic &amp; flannel.”
              </p>
              <span className="font-mono-archival text-[10px] text-stone-600">#35mm #indie</span>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex-1 bg-gradient-to-br from-amber-700/80 via-stone-700 to-stone-900 p-3 text-stone-100 flex flex-col justify-end">
                <span className="font-mono-archival text-[10px] text-amber-200">PORTRA 400</span>
              </div>
              <div className="flex-1 bg-stone-900 p-3 text-stone-200 flex flex-col justify-between">
                <div className="flex justify-between font-mono-archival text-[10px] text-stone-400">
                  <span>SIDE A</span>
                  <span>45 MIN</span>
                </div>
                <div className="h-6 border border-stone-600 bg-stone-800 flex items-center justify-around px-2">
                  <span className="h-3 w-3 rounded-full border border-stone-400" />
                  <span className="h-1 w-8 bg-amber-400/70" />
                  <span className="h-3 w-3 rounded-full border border-stone-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'vinyl-indie':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-r from-[#29221c] via-[#3a2f26] to-[#1e1915] p-8 pb-28 text-stone-100">
          <div className="flex h-full items-center justify-between gap-6">
            <div className="max-w-xs space-y-2">
              <span className="font-mono-archival text-[11px] tracking-widest text-amber-300 uppercase">
                Streaming Threshold · 2015
              </span>
              <h4 className="font-display text-3xl leading-tight text-stone-50">
                Endless Fiber Queues
              </h4>
            </div>
            <div className="relative hidden sm:flex h-36 w-36 shrink-0 items-center justify-center rounded-full border border-amber-300/30 bg-stone-950 shadow-2xl">
              <div className="h-24 w-24 rounded-full border border-stone-700/80 flex items-center justify-center">
                <div className="h-10 w-10 rounded-full bg-amber-600/90 flex items-center justify-center">
                  <div className="h-3 w-3 rounded-full bg-stone-950" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'glitch-feed':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#14091f] p-5 pb-28 text-fuchsia-100">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'linear-gradient(135deg, rgba(236,72,153,0.35) 0%, transparent 45%, rgba(56,189,248,0.35) 100%)',
            }}
          />
          <div className="relative z-10 flex h-full flex-col justify-between border border-fuchsia-400/30 bg-black/50 p-5">
            <div className="flex items-center justify-between font-mono-archival text-[11px] text-cyan-300">
              <span>9:16 VERTICAL LOOP</span>
              <span>00:15.00</span>
            </div>
            <div className="my-auto space-y-2.5">
              {[72, 95, 48, 84, 62, 90, 40].map((w, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="font-mono-archival text-[10px] text-fuchsia-300/80">0{i + 1}</span>
                  <div className="h-2.5 flex-1 bg-white/10">
                    <div
                      className="h-full bg-gradient-to-r from-fuchsia-500 to-cyan-400"
                      style={{ width: `${w}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'esports-stage':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#0c0814] p-7 pb-28 text-stone-100">
          <div className="flex h-full flex-col justify-between border border-violet-400/25 bg-gradient-to-br from-violet-950/60 via-[#0c0814] to-rose-950/40 p-5">
            <div className="flex items-center justify-between font-mono-archival text-xs text-violet-300">
              <span>SPRING 2020 · LIVESTREAM</span>
              <span>HOME ARENA</span>
            </div>
            <div className="grid grid-cols-3 gap-3 my-auto py-3">
              {['Studio Cam', 'Squad Voice', 'Acoustic Set'].map((label, idx) => (
                <div
                  key={label}
                  className="border border-white/15 bg-black/45 p-3 flex flex-col justify-between aspect-video"
                >
                  <span className="font-mono-archival text-[10px] text-fuchsia-300">CH 0{idx + 1}</span>
                  <span className="text-xs font-medium text-white">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'latent-lattice':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#0b0d12] p-6 pb-28 text-stone-100">
          <div className="relative flex h-full flex-col justify-between border border-amber-400/20 p-5">
            <div className="flex items-center justify-between font-mono-archival text-[11px] text-amber-300/90">
              <span>LATENT DIFFUSION FIELD</span>
              <span>2024</span>
            </div>
            <div className="my-auto flex items-center justify-center">
              <svg viewBox="0 0 280 140" className="w-full max-w-[260px]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, r) =>
                  Array.from({ length: 10 }).map((__, c) => (
                    <circle
                      key={`${r}-${c}`}
                      cx={28 + c * 25}
                      cy={22 + r * 22}
                      r={((r + c) % 3) + 1.5}
                      fill={(r + c) % 4 === 0 ? '#f59e0b' : '#94a3b8'}
                      opacity={0.35 + ((r * c) % 5) * 0.14}
                    />
                  ))
                )}
                <polygon
                  points="140,22 192,110 88,110"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="1.2"
                  opacity="0.75"
                />
              </svg>
            </div>
          </div>
        </div>
      );

    case 'ambient-hud':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#dedad0] via-[#eae7df] to-[#cfd6d3] p-7 pb-28 text-stone-900">
          <div className="flex h-full flex-col justify-between border border-stone-900/15 bg-white/45 p-5">
            <div className="flex items-center justify-between font-mono-archival text-[11px] text-teal-800 uppercase">
              <span>Spatial Glass Blueprint</span>
              <span>2030</span>
            </div>
            <div className="my-auto grid grid-cols-1 sm:grid-cols-3 gap-4 py-3">
              {[
                { label: 'Acoustic Glass', metric: '0 dB Hum' },
                { label: 'Optical Layer', metric: 'Zero Screens' },
                { label: 'Solar Facade', metric: 'Net Positive' },
              ].map((cell) => (
                <div key={cell.label} className="border border-stone-900/15 bg-white/75 p-4">
                  <div className="font-mono-archival text-[10px] text-stone-500 uppercase">{cell.label}</div>
                  <div className="font-display mt-1 text-2xl text-stone-900">{cell.metric}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'orbital-city':
    default:
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#070b17] via-[#0b1326] to-[#04060c] p-7 pb-28 text-stone-100">
          <div className="flex h-full flex-col justify-between border border-amber-400/25 p-5">
            <div className="flex items-center justify-between font-mono-archival text-[11px] text-amber-300 uppercase">
              <span>Photonic Archive Node</span>
              <span>2045</span>
            </div>
            <div className="my-auto flex items-center justify-center">
              <svg viewBox="0 0 320 130" className="w-full max-w-[300px]" aria-hidden="true">
                <ellipse cx="160" cy="65" rx="124" ry="38" fill="none" stroke="#f59e0b" strokeOpacity="0.4" />
                <ellipse cx="160" cy="65" rx="84" ry="25" fill="none" stroke="#93c5fd" strokeOpacity="0.5" />
                <circle cx="160" cy="65" r="13" fill="#fbbf24" opacity="0.88" />
                <circle cx="72" cy="65" r="4" fill="#93c5fd" />
                <circle cx="242" cy="52" r="5" fill="#fcd34d" />
                <circle cx="195" cy="90" r="3.5" fill="#e2e8f0" />
              </svg>
            </div>
          </div>
        </div>
      );
  }
}
