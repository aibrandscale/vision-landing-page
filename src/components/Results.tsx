import { SectionEyebrow } from "./SectionEyebrow";

const STATS = [
  { value: "30+", label: "активни партньорства" },
  { value: "4.9", label: "средна оценка от клиенти" },
  { value: "8", label: "години опит в маркетинга" },
  { value: "100%", label: "in-house екип" },
];

const QUOTES = [
  {
    quote:
      "Преди работехме с 4 различни доставчика. Сега имаме един екип, една посока и резултати, които се виждат всеки месец.",
    name: "Основател",
    role: "B2B SaaS, България",
  },
  {
    quote:
      "Първата агенция, която не ни продаде шаблон. Разбраха бизнеса ни преди да отворят Meta Ads.",
    name: "CMO",
    role: "Е-commerce бранд",
  },
];

export function Results() {
  return (
    <section className="relative bg-[var(--color-bg-0)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionEyebrow>Резултати</SectionEyebrow>

        <h2 className="mt-5 text-center font-display text-[36px] sm:text-[48px] md:text-[68px] leading-[1] tracking-[-0.04em] font-semibold uppercase vs-gradient-heading">
          Резултати, които<br className="md:hidden" />
          {" "}говорят сами
        </h2>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-[var(--color-border-soft)] bg-[var(--color-surface-1)] p-6 text-center"
            >
              <div className="font-accent text-[40px] md:text-[56px] leading-none tracking-[-0.04em] text-white">
                {s.value}
              </div>
              <div className="mt-3 text-[11px] uppercase tracking-[0.18em] text-[var(--color-fg-faint)]">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {QUOTES.map((q, i) => (
            <figure
              key={i}
              className="rounded-2xl border border-[var(--color-border-soft)] bg-[var(--color-surface-2)] p-7 md:p-8"
            >
              <svg aria-hidden width="28" height="28" viewBox="0 0 28 28" className="text-[var(--color-accent-400)]/60">
                <path
                  d="M10 8c-3.3 0-6 2.7-6 6v6h6v-6H6c0-2.2 1.8-4 4-4V8zm12 0c-3.3 0-6 2.7-6 6v6h6v-6h-4c0-2.2 1.8-4 4-4V8z"
                  fill="currentColor"
                />
              </svg>
              <blockquote className="mt-4 font-display text-[17px] md:text-[20px] leading-[1.4] tracking-[-0.02em] text-white">
                {q.quote}
              </blockquote>
              <figcaption className="mt-5 text-[13px] text-[var(--color-fg-dim)]">
                <span className="text-white font-medium">{q.name}</span>
                <span className="mx-2 text-[var(--color-fg-faint)]">·</span>
                {q.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
