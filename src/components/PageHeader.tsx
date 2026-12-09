export function PageHeader({
  eyebrow,
  title,
  accent,
  sub,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  sub?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
      <div className="max-w-3xl">
        <p className="font-mono-tech text-[11px] tracking-[0.35em] text-amber-300/85 uppercase mb-3 flex items-center gap-3">
          <span className="inline-block h-px w-8 bg-amber-400/70" />
          {eyebrow}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-800 text-white leading-[0.95] tracking-tight">
          {title}
          {accent ? <> <span className="liquid-text">{accent}</span></> : null}
        </h1>
        {sub && <p className="mt-5 text-white/65 text-base sm:text-lg leading-relaxed">{sub}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-3">{children}</div>}
    </div>
  );
}
