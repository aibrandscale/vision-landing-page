"use client";

import { CTAPill } from "./CTAPill";
import { IconArrowUpRight } from "./icons";

type Props = { onApply: () => void };

export function FinalCTA({ onApply }: Props) {
  return (
    <section className="relative overflow-hidden bg-[var(--color-bg-0)] py-24 md:py-36">
      <div aria-hidden className="vs-light-beam" />
      <div aria-hidden className="absolute inset-0 -z-10 vs-grid-mask" />

      <div className="relative mx-auto max-w-3xl px-5 md:px-8 text-center">
        <span className="inline-block px-3 py-1 rounded-full vs-frosted text-[11px] uppercase tracking-[0.22em] text-[var(--color-fg-dim)]">
          Започни тук
        </span>

        <h2 className="mt-6 font-display text-[40px] sm:text-[56px] md:text-[80px] leading-[0.98] tracking-[-0.04em] font-semibold uppercase vs-gradient-heading">
          Готов да стартираш
          <br className="md:hidden" />
          {" "}със<br className="hidden md:inline" />
          {" "}реално изпълнение?
        </h2>

        <p className="mt-6 mx-auto max-w-xl text-[15px] md:text-[17px] leading-[1.6] text-[var(--color-fg-muted)]">
          Работим с малък брой брандове. Кандидатствай сега. Връщаме се с отговор до 48 часа.
        </p>

        <div className="mt-9 flex flex-col items-center gap-3">
          <CTAPill onClick={onApply} pulse>
            Кандидатствай тук
            <IconArrowUpRight className="ml-1" />
          </CTAPill>
          <span className="text-[12px] text-[var(--color-fg-faint)]">
            Без ангажимент. Без търговски натиск.
          </span>
        </div>
      </div>
    </section>
  );
}
