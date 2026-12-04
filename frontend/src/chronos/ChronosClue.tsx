interface ChronosClueProps {
  id: string;
  eyebrow: string;
  title: string;
  children: string;
  discovered: boolean;
  onDiscover: (id: string) => void;
  className?: string;
}

export function ChronosClue({ id, eyebrow, title, children, discovered, onDiscover, className = '' }: ChronosClueProps) {
  return (
    <aside className={`border-y border-current/15 py-4 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono-archival text-[9px] tracking-[0.2em] opacity-60 uppercase">{eyebrow}</p>
          <h3 className="mt-1 text-sm font-medium">{title}</h3>
        </div>
        <button type="button" onClick={() => onDiscover(id)} className="font-mono-archival border border-current/25 px-3 py-2 text-[9px] tracking-[0.12em] transition-colors hover:bg-current/10">
          {discovered ? 'IN FIELD NOTES ✓' : 'ADD FIELD NOTE ↗'}
        </button>
      </div>
      <p className="mt-2 max-w-3xl text-xs leading-relaxed opacity-75">{children}</p>
    </aside>
  );
}
