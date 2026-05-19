import { SectionEyebrow } from "./SectionEyebrow";
import { CornerFrame } from "./ui/corner-frame";
import { IconCheck, IconClose } from "./icons";

const ROWS: Array<{ them: string; us: string }> = [
  {
    them: "Таксуват те независимо от резултатите. Плащаш дори когато губиш.",
    us: "Работим на performance model. Нашият успех е обвързан с твоя ROAS.",
  },
  {
    them: "Пращат ти PDF отчет с красиви графики, но без реален бизнес смисъл.",
    us: "Получаваш седмично ревю с конкретни числа: CPP, ROAS, revenue impact.",
  },
  {
    them: "Използват едни и същи реклами за всички клиенти. „Copy-paste стратегия“.",
    us: "Всеки клиент получава custom creative strategy, базирана на неговата аудитория и оферта.",
  },
  {
    them: "Отнема 4-6 седмици докато видиш първи резултати. Ако въобще ги видиш.",
    us: "Първи резултати в първите 14 дни. Измерими и проследими до продажба.",
  },
  {
    them: "Изчезват след onboarding-а. Отговарят с дни на имейлите ти.",
    us: "Директен достъп до екипа в Slack. Отговор в рамките на часове, не дни.",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="relative bg-transparent py-20 md:py-28 border-y border-[var(--color-border-soft)] overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionEyebrow>Сравнение</SectionEyebrow>

        <h2 className="mt-5 text-center font-display text-[36px] sm:text-[48px] md:text-[68px] leading-[1] tracking-[-0.04em] font-semibold uppercase vs-gradient-heading">
          Защо да избереш нас?
        </h2>

        <p className="mt-5 mx-auto max-w-2xl text-center text-[17px] md:text-[19px] leading-[1.6] text-[var(--color-fg-muted)]">
          Повечето агенции изяждат бюджета ти. Ние го умножаваме.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <CornerFrame className="rounded-lg p-6 md:p-8">
            <h3 className="text-[12px] uppercase tracking-[0.22em] text-[var(--color-fg-faint)]">
              Повечето
            </h3>
            <ul className="mt-6 space-y-4">
              {ROWS.map((r, i) => (
                <li key={i} className="flex items-start gap-3 text-[16px] md:text-[17px] leading-[1.55] text-[var(--color-fg-dim)]">
                  <span className="mt-0.5 flex-shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/[0.04] border border-[var(--color-border-strong)] text-[var(--color-fg-faint)]">
                    <IconClose size={14} />
                  </span>
                  <span>{r.them}</span>
                </li>
              ))}
            </ul>
          </CornerFrame>

          <CornerFrame className="rounded-lg p-6 md:p-8 bg-[var(--color-accent-500)]/[0.06]">
            <h3 className="text-[12px] uppercase tracking-[0.22em] text-[var(--color-accent-2)]">
              Vision Studios
            </h3>
            <ul className="mt-6 space-y-4">
              {ROWS.map((r, i) => (
                <li key={i} className="flex items-start gap-3 text-[16px] md:text-[17px] leading-[1.55] text-white">
                  <span className="mt-0.5 flex-shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-accent-500)]/25 border border-[var(--color-accent-400)]/50 text-[var(--color-accent-400)]">
                    <IconCheck size={14} />
                  </span>
                  <span>{r.us}</span>
                </li>
              ))}
            </ul>
          </CornerFrame>
        </div>
      </div>
    </section>
  );
}
