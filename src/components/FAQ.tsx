"use client";

import { useState } from "react";
import { SectionEyebrow } from "./SectionEyebrow";
import { CornerFrame } from "./ui/corner-frame";
import { IconChevron } from "./icons";

const ITEMS = [
  {
    q: "Колко ще ми струва?",
    a: "Директен отговор: зависи от рекламния ти бюджет и обхвата на услугите. Работим с онлайн магазини, чийто рекламен бюджет е минимум €2,000/месец. Нашето management fee започва от €800/месец. Но ето как да мислиш за това: ако сегашната ти агенция ти прави 2x ROAS, а ние ти правим 4x, колко „скъпи“ сме всъщност?",
  },
  {
    q: "Мога ли да платя в края на месеца?",
    a: "Да, за клиенти, с които имаме активно партньорство поне 60 дни. За нови клиенти работим с авансово плащане, защото инвестираме сериозно ресурс в стратегия и онбординг от ден едно.",
  },
  {
    q: "Какъв е минималният срок на партньорство?",
    a: "3 месеца. Не защото сме ограничени, а защото знаем, че под 90 дни не можем да ти дадем честен резултат. Рекламите имат нужда от данни, оптимизация и тестове. Всеки, който ти обещава explosive growth за 30 дни, или лъже, или ще изгори бюджета ти в процеса.",
  },
  {
    q: "Защо Vision Studios?",
    a: "Защото не сме агенция, която „управлява реклами“. Ние сме growth партньор за ecom бизнеси, които вече продават и искат да скалират. Нашият екип идва от реалния ecom свят, работили сме отвътре на магазини с €30K-€200K/месец оборот. Знаем какво значи да отговаряш за резултата, не само за процеса.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-[var(--color-bg-1)] py-20 md:py-28 border-y border-[var(--color-border-soft)]">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <SectionEyebrow>Често задавани</SectionEyebrow>

        <h2 className="mt-5 text-center font-display text-[36px] sm:text-[48px] md:text-[64px] leading-[1] tracking-[-0.04em] font-semibold uppercase vs-gradient-heading">
          Често задавани въпроси
        </h2>

        <CornerFrame className="mt-12 rounded-lg divide-y divide-[var(--color-border-soft)]">
          {ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left min-h-[64px] hover:bg-white/[0.02] transition-colors"
                >
                  <span className="font-display text-[18px] md:text-[20px] font-semibold tracking-[-0.01em] text-white">
                    {item.q}
                  </span>
                  <span
                    aria-hidden
                    data-open={isOpen}
                    className="vs-chevron flex-shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[var(--color-accent-500)]/15 border border-[var(--color-accent-500)]/30 text-[var(--color-accent-2)]"
                  >
                    <IconChevron size={16} />
                  </span>
                </button>
                <div className="vs-accordion-content" data-open={isOpen}>
                  <div>
                    <p className="px-6 pb-6 text-[16px] md:text-[17px] leading-[1.7] text-[var(--color-fg-dim)]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </CornerFrame>
      </div>
    </section>
  );
}
