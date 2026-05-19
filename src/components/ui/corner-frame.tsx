import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import DotPattern from "./dot-pattern-1";

type Props = {
  children: ReactNode;
  className?: string;
  dotWidth?: number;
  dotHeight?: number;
  cornerSize?: number;
};

export function CornerFrame({
  children,
  className,
  dotWidth = 6,
  dotHeight = 6,
  cornerSize = 10,
}: Props) {
  return (
    <div
      className={cn(
        "relative border border-[var(--color-accent-400)]/30 bg-[var(--color-bg-1)]/40 backdrop-blur-sm",
        className
      )}
    >
      <DotPattern width={dotWidth} height={dotHeight} className="opacity-50" />

      <span
        aria-hidden
        style={{ width: cornerSize, height: cornerSize, top: -cornerSize / 2, left: -cornerSize / 2 }}
        className="absolute bg-[var(--color-accent-400)] shadow-[0_0_12px_rgba(163,102,255,0.7)]"
      />
      <span
        aria-hidden
        style={{ width: cornerSize, height: cornerSize, top: -cornerSize / 2, right: -cornerSize / 2 }}
        className="absolute bg-[var(--color-accent-400)] shadow-[0_0_12px_rgba(163,102,255,0.7)]"
      />
      <span
        aria-hidden
        style={{ width: cornerSize, height: cornerSize, bottom: -cornerSize / 2, left: -cornerSize / 2 }}
        className="absolute bg-[var(--color-accent-400)] shadow-[0_0_12px_rgba(163,102,255,0.7)]"
      />
      <span
        aria-hidden
        style={{ width: cornerSize, height: cornerSize, bottom: -cornerSize / 2, right: -cornerSize / 2 }}
        className="absolute bg-[var(--color-accent-400)] shadow-[0_0_12px_rgba(163,102,255,0.7)]"
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}
