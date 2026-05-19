import { SectionEyebrow } from "./SectionEyebrow";

type Metric = {
  name: string;
  role: string;
  initials: string;
  cpr: string;
  ctr: string;
  featured?: boolean;
};

const METRICS: Metric[] = [
  { name: "Лука Морети", role: "CEO, Klar Studio", initials: "ЛМ", cpr: "51%", ctr: "27%" },
  { name: "Жулиен Маршан", role: "Founder, Maison", initials: "ЖМ", cpr: "69%", ctr: "47%" },
  { name: "Елиз Лоран", role: "CMO, Arcand", initials: "ЕЛ", cpr: "80%", ctr: "68%", featured: true },
  { name: "Матео Риналди", role: "Founder, Volta", initials: "МР", cpr: "32%", ctr: "40%" },
  { name: "София Андерсон", role: "Head of Growth, Nordi", initials: "СА", cpr: "47%", ctr: "31%" },
  { name: "Уей Жанг", role: "CEO, Cinder", initials: "УЖ", cpr: "81%", ctr: "78%", featured: true },
  { name: "Клара Вайс", role: "Founder, Lume", initials: "КВ", cpr: "21%", ctr: "12%" },
  { name: "Томас Келер", role: "CMO, Halo", initials: "ТК", cpr: "51%", ctr: "27%" },
];

export function Metrics() {
  return (
    <section className="relative bg-[var(--color-bg-1)] py-20 md:py-28 border-y border-[var(--color-border-soft)] overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionEyebrow>Резултати</SectionEyebrow>

        <h2 className="mt-5 text-center font-display text-[36px] sm:text-[48px] md:text-[68px] leading-[1] tracking-[-0.04em] font-semibold uppercase vs-gradient-heading">
          Изпълнение, което<br className="md:hidden" />
          {" "}можеш да измериш
        </h2>

        <p className="mt-5 mx-auto max-w-2xl text-center text-[15px] md:text-[17px] leading-[1.6] text-[var(--color-fg-muted)]">
          Реални числа от реални партньорства. Намаление на разходите за реклама + ръст на CTR.
        </p>
      </div>

      <div className="mt-12 relative">
        <div
          aria-hidden
          className="absolute inset-y-0 left-0 w-32 z-10 bg-gradient-to-r from-[var(--color-bg-1)] to-transparent pointer-events-none"
        />
        <div
          aria-hidden
          className="absolute inset-y-0 right-0 w-32 z-10 bg-gradient-to-l from-[var(--color-bg-1)] to-transparent pointer-events-none"
        />

        <div className="vs-marquee-slow flex items-stretch gap-4 px-4">
          {[...METRICS, ...METRICS].map((m, i) => (
            <article
              key={`${m.name}-${i}`}
              aria-hidden={i >= METRICS.length}
              className="vs-card relative w-[300px] md:w-[340px] flex-shrink-0 p-5 md:p-6"
            >
              {m.featured && (
                <span className="absolute top-4 right-4 inline-flex items-center px-2 py-0.5 rounded-full text-[9px] uppercase tracking-[0.22em] bg-[var(--color-accent-500)]/20 text-[var(--color-accent-2)] border border-[var(--color-accent-500)]/40">
                  Featured
                </span>
              )}

              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-gradient-to-br from-[var(--color-accent-500)]/40 to-[var(--color-accent-800)]/40 border border-[var(--color-accent-500)]/40 font-display text-[14px] font-semibold text-white">
                  {m.initials}
                </span>
                <div className="min-w-0">
                  <div className="font-display text-[14px] font-semibold tracking-[-0.01em] text-white truncate">
                    {m.name}
                  </div>
                  <div className="text-[12px] text-[var(--color-fg-faint)] truncate">{m.role}</div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <div className="vs-stat-pill flex-col !items-start !gap-1">
                  <div className="font-accent text-[26px] leading-none tracking-[-0.04em] text-white">
                    -{m.cpr}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-fg-faint)]">
                    CPR
                  </div>
                </div>
                <div className="vs-stat-pill flex-col !items-start !gap-1">
                  <div className="font-accent text-[26px] leading-none tracking-[-0.04em] text-[var(--color-accent-400)]">
                    +{m.ctr}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-fg-faint)]">
                    CTR
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
