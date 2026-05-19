import { SectionEyebrow } from "./SectionEyebrow";
import { BGPattern } from "./ui/bg-pattern";

const STEPS = [
  {
    n: "01",
    title: "Кандидатстване",
    body: "Събираме ключова информация, за да преценим дали има основа за силно и смислено партньорство.",
  },
  {
    n: "02",
    title: "Дискавъри",
    body: "Кратка сесия за бранда, аудиторията и целите. Излизаш с ясна посока, не с презентация.",
  },
  {
    n: "03",
    title: "Стратегия и план",
    body: "Превеждаме посоката в конкретен план за изпълнение — приоритети, ресурси, KPI и срокове.",
  },
  {
    n: "04",
    title: "Изпълнение",
    body: "Стартираме без хаос — седмични прегледи, ясна отчетност и прозрачни резултати.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="relative bg-transparent py-20 md:py-28 overflow-hidden"
    >
      <BGPattern variant="diagonal-stripes" mask="fade-y" size={28} fill="rgba(255,255,255,0.04)" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionEyebrow>Процес</SectionEyebrow>

        <h2 className="mt-5 text-center font-display text-[36px] sm:text-[48px] md:text-[68px] leading-[1] tracking-[-0.04em] font-semibold uppercase vs-gradient-heading">
          Vision Onboarding
        </h2>

        <p className="mt-5 mx-auto max-w-2xl text-center text-[15px] md:text-[17px] leading-[1.6] text-[var(--color-fg-muted)]">
          Четири стъпки от кандидатстване до старт. Прозрачно, бързо и без излишен шум.
        </p>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 relative">
          {STEPS.map((s, i) => (
            <div key={s.n} className="relative">
              {i < STEPS.length - 1 && (
                <div
                  aria-hidden
                  className="hidden lg:block absolute top-12 -right-3 w-6 h-px bg-gradient-to-r from-[var(--color-accent-500)]/60 to-transparent z-0"
                />
              )}
              <div className="vs-card vs-hover-lift p-6 md:p-7 h-full">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[var(--color-accent-500)]/15 border border-[var(--color-accent-500)]/40 text-[var(--color-accent-2)] font-accent text-[14px] font-semibold">
                    {s.n}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-fg-faint)]">
                    Стъпка {s.n}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[20px] md:text-[22px] font-semibold tracking-[-0.02em] text-white">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-[14px] md:text-[15px] leading-[1.65] text-[var(--color-fg-dim)]">
                  {s.body}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
