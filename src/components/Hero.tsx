"use client";

type Props = {
  onApply: () => void;
};

export function Hero({ onApply }: Props) {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden flex flex-col items-center justify-start px-3 sm:px-6 pt-8 md:pt-12 pb-16"
    >
      <h1 className="text-[28px] sm:text-[40px] md:text-[54px] font-medium text-center w-full max-w-6xl leading-[1.08] tracking-[-0.03em] uppercase mb-6 text-white px-2">
        Помагаме на онлайн магазини да пробият €50K/месец без да сменят продукта, без огромен екип, без да горят бюджет на сляпо.
      </h1>

      <p className="text-[15px] md:text-[17px] text-center max-w-2xl leading-[1.55] tracking-[0.5px] text-white mb-6">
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
          <iframe
            src="https://fast.wistia.net/embed/iframe/pih4r5gnl9?seo=true&videoFoam=true"
            title="Vision Studios VSL"
            allow="autoplay; fullscreen"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />

          <div aria-hidden className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/[0.04] rounded-2xl" />
        </div>
      </div>

      <div className="w-full max-w-5xl relative z-10 mt-8">
        <button
          type="button"
          onClick={onApply}
          className="vs-cta-premium w-full inline-flex items-center justify-center rounded-xl h-12 text-[16px] font-semibold"
        >
          <span className="relative">Кандидатствай</span>
        </button>
      </div>
    </section>
  );
}
