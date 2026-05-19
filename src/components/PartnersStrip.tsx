"use client";

import { Sparkles } from "@/components/ui/sparkles";
import { InfiniteSlider } from "@/components/ui/infinite-slider";

const PARTNERS = [
  "ALINO",
  "BRIGHTSTOCK",
  "MINIMART",
  "ICE PRO",
  "HYPERCLOTHING",
  "LIXR",
  "NUVITA",
  "NOSEWAY",
  "ICE DOUT",
];

export function PartnersStrip() {
  return (
    <section
      aria-label="Партньори"
      className="relative overflow-hidden bg-transparent pt-16 md:pt-24 pb-0"
    >
      <div className="mx-auto w-full max-w-3xl px-5 md:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.22em] text-white/80 vs-eyebrow-pill">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-400)] shadow-[0_0_10px_rgba(163,102,255,0.9)]" />
            Доверието им
          </span>
          <h2 className="mt-5 font-display text-[28px] sm:text-[36px] md:text-[44px] leading-[1.05] tracking-[-0.03em] font-semibold uppercase text-white">
            Довериха ни се над 30 партньора
            <br className="hidden md:inline" />
            <span className="text-[var(--color-fg-muted)] normal-case font-normal tracking-tight text-[16px] md:text-[18px] block mt-3">
              Брандове, които избраха един екип вместо четирима доставчика.
            </span>
          </h2>
        </div>

        <div
          className="relative mt-12 h-[120px] md:h-[140px] w-full"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, #000 18%, #000 82%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, #000 18%, #000 82%, transparent 100%)",
          }}
        >
          <InfiniteSlider
            className="flex h-full w-full items-center"
            duration={36}
            gap={72}
          >
            {PARTNERS.map((name) => (
              <span
                key={name}
                className="font-display text-[28px] md:text-[38px] lg:text-[44px] tracking-[0.04em] font-semibold text-white/70 whitespace-nowrap"
              >
                {name}
              </span>
            ))}
          </InfiniteSlider>
        </div>
      </div>

      <div className="relative -mt-20 h-96 w-full overflow-hidden [mask-image:radial-gradient(50%_50%,white,transparent)]">
        <div className="absolute inset-0 before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_bottom_center,#8350e8,transparent_70%)] before:opacity-50" />
        <div className="absolute -left-1/2 top-1/2 aspect-[1/0.7] z-10 w-[200%] rounded-[100%] border-t border-white/20 bg-[var(--color-bg-1)]" />
        <Sparkles
          density={1200}
          className="absolute inset-x-0 bottom-0 h-full w-full [mask-image:radial-gradient(50%_50%,white,transparent_85%)]"
          color="#ffffff"
        />
      </div>
    </section>
  );
}
