"use client";

import Image from "next/image";
import { InfiniteSlider } from "@/components/ui/infinite-slider";

const PARTNERS = [
  { src: "/logos/partners/partner-1.png", alt: "Partner 1" },
  { src: "/logos/partners/partner-2.png", alt: "Partner 2" },
  { src: "/logos/partners/partner-3.png", alt: "Partner 3" },
  { src: "/logos/partners/partner-4.png", alt: "Partner 4" },
  { src: "/logos/partners/partner-5.png", alt: "Partner 5" },
  { src: "/logos/partners/partner-6.png", alt: "Partner 6" },
  { src: "/logos/partners/partner-7.png", alt: "Partner 7" },
  { src: "/logos/partners/partner-8.png", alt: "Partner 8" },
  { src: "/logos/partners/partner-9.png", alt: "Partner 9" },
  { src: "/logos/partners/partner-10.png", alt: "Partner 10" },
];

export function PartnersStrip() {
  return (
    <section
      aria-label="Партньори"
      className="relative overflow-hidden bg-transparent pt-16 md:pt-24 pb-0"
    >
      <div className="mx-auto w-full max-w-5xl px-5 md:px-8">
        <div className="text-center">
          <h2 className="font-display text-[40px] sm:text-[52px] md:text-[68px] leading-[1.02] tracking-[-0.04em] font-semibold uppercase text-white">
            Довериха ни се
            <br />
            над 30 бизнеса
          </h2>
        </div>

        <div
          className="relative mt-12 h-[160px] md:h-[200px] w-full"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, #000 18%, #000 82%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, #000 18%, #000 82%, transparent 100%)",
          }}
        >
          <InfiniteSlider
            className="flex h-full w-full items-center"
            duration={42}
            gap={24}
          >
            {PARTNERS.map((p) => (
              <div
                key={p.src}
                className="relative h-[120px] md:h-[160px] w-[200px] md:w-[260px] flex items-center justify-center shrink-0"
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 768px) 260px, 200px"
                  className="object-contain opacity-85 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </InfiniteSlider>
        </div>
      </div>

      <div
        aria-hidden
        className="relative mt-8 md:mt-12 h-24 md:h-32 w-full pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, #000 100%)",
        }}
      />
    </section>
  );
}
