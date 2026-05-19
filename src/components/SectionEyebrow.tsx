type Props = { children: React.ReactNode };

export function SectionEyebrow({ children }: Props) {
  return (
    <div className="flex justify-center">
      <span className="vs-eyebrow-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.22em] text-white/85">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-400)] shadow-[0_0_10px_rgba(163,102,255,0.9)]" />
        {children}
      </span>
    </div>
  );
}
