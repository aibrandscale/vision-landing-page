import { SectionEyebrow } from "./SectionEyebrow";

const PROBLEMS = [
  {
    title: "Много реклами. Никакъв бранд.",
    body: "Изливаш бюджет в performance, но никой не помни името ти. Спреш ли рекламите — продажбите спират.",
  },
  {
    title: "Конкуренция, която не вижда разлика.",
    body: "Цената те води в надолна спирала. Клиентите сравняват само числа, защото не виждат стойност.",
  },
  {
    title: "Растеж, който не мащабира.",
    body: "Постоянно гасиш пожари. Няма система. Всеки нов канал е експеримент с непредвидим резултат.",
  },
];

export function Problem() {
  return (
    <section className="relative bg-[var(--color-bg-0)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionEyebrow>Проблемът</SectionEyebrow>

        <h2 className="mt-5 text-center font-display text-[36px] sm:text-[48px] md:text-[68px] leading-[1.02] tracking-[-0.04em] font-semibold uppercase vs-gradient-heading">
          Растежът не е в още реклами
        </h2>

        <p className="mt-5 mx-auto max-w-2xl text-center text-[15px] md:text-[17px] leading-[1.55] text-[var(--color-fg-muted)]">
          Брандовете, които печелят, не са с по-голям бюджет. Те имат по-ясна позиция, по-добро съдържание и по-стегнат поток от внимание към продажба.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {PROBLEMS.map((p) => (
            <div
              key={p.title}
              className="relative rounded-2xl border border-[var(--color-border-soft)] bg-[var(--color-surface-2)] p-7 transition-colors hover:border-[var(--color-border-strong)]"
            >
              <div className="absolute -top-px left-7 right-7 h-px bg-gradient-to-r from-transparent via-[var(--color-accent-400)]/40 to-transparent" />
              <h3 className="font-display text-[20px] md:text-[22px] font-semibold tracking-[-0.02em]">
                {p.title}
              </h3>
              <p className="mt-3 text-[14px] md:text-[15px] leading-[1.6] text-[var(--color-fg-dim)]">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
