"use client";

import { IconArrowUpRight } from "./icons";

type Props = {
  onApply: () => void;
};

export function Hero({ onApply }: Props) {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden flex flex-col items-center justify-start px-3 sm:px-6 pt-32 md:pt-40 pb-16"
    >
      <h1 className="text-[28px] sm:text-[40px] md:text-[54px] font-medium text-center w-full max-w-6xl leading-[1.08] tracking-[-0.03em] uppercase mb-6 text-white px-2">
        Помагаме на онлайн магазини да пробият €50K/месец без да сменят продукта, без огромен екип, без да горят бюджет на сляпо.
      </h1>

      <p className="text-[16px] md:text-[19px] text-center max-w-3xl leading-[1.55] tracking-[1px] text-white mb-12">
        Работим само с онлайн магазини, готови да пробият от €15K до над €50К. Ако не си там не сме подходящи един за друг. Ако си изгледай видеото.
      </p>

      <div className="w-full max-w-5xl relative">
        <div
          aria-hidden
          className="absolute left-1/2 -translate-x-1/2 -top-[40%] w-[120%] h-[120%] pointer-events-none z-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 45% at 50% 50%, rgba(163,102,255,0.55), transparent 60%)",
            filter: "blur(20px)",
          }}
        />

        <div className="relative z-10 rounded-2xl border border-white/10 bg-[#0a0712] shadow-[0_30px_80px_-20px_rgba(140,69,255,0.45)] overflow-hidden aspect-video">
          <video
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/hero-poster.jpg"
          >
            <source src="/hero.mp4" type="video/mp4" />
            <source src="/hero.webm" type="video/webm" />
          </video>

          <div aria-hidden className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/[0.04] rounded-2xl" />
        </div>
      </div>

      <div className="flex items-center gap-3 relative z-10 mt-12">
        <button
          type="button"
          onClick={onApply}
          className="group inline-flex items-center justify-center gap-2.5 rounded-xl h-16 px-10 text-[18px] font-semibold text-black bg-gradient-to-b from-white via-white/95 to-white/60 hover:scale-[1.03] active:scale-[0.97] transition-transform shadow-[0_10px_40px_-10px_rgba(255,255,255,0.4)]"
        >
          Кандидатствай
          <IconArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </section>
  );
}
