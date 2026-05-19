import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Условия за ползване",
  description: "Общи условия за ползване на сайта на Vision Studios.",
};

export default function TermsPage() {
  return (
    <main className="flex-1 bg-[var(--color-bg-0)]">
      <article className="mx-auto max-w-3xl px-5 md:px-8 py-24 md:py-32">
        <Link href="/" className="text-[12px] uppercase tracking-[0.22em] text-[var(--color-fg-faint)] hover:text-white">
          ← Vision Studios
        </Link>
        <h1 className="mt-8 font-display text-[36px] md:text-[52px] font-semibold tracking-[-0.04em] leading-[1.05]">
          Условия за ползване
        </h1>
        <p className="mt-3 text-[13px] text-[var(--color-fg-faint)]">
          Последна актуализация: {new Date().toLocaleDateString("bg-BG")}.
        </p>

        <Section title="1. Общи положения">
          Този сайт се администрира от Vision Studios. С използването му се съгласяваш с настоящите условия. Ако не си съгласен — не използвай сайта.
        </Section>

        <Section title="2. Съдържание">
          Цялото съдържание на сайта (текст, графики, лога, дизайн) е защитено от авторско право и принадлежи на Vision Studios или съответните им собственици. Забранено е възпроизвеждане без писмено разрешение.
        </Section>

        <Section title="3. Кандидатстване">
          Подаването на формата за кандидатстване не представлява обвързваща оферта. Vision Studios си запазва правото да приеме или откаже всяка кандидатура без обяснение.
        </Section>

        <Section title="4. Отговорност">
          Информацията на сайта е представена „както е“. Vision Studios не носи отговорност за бизнес решения, взети въз основа на съдържанието на сайта.
        </Section>

        <Section title="5. Промени">
          Условията могат да бъдат променяни без предизвестие. Актуалната версия е винаги достъпна на тази страница.
        </Section>

        <Section title="6. Контакт">
          Запитвания: <a href="mailto:agency@visionstudios.services" className="underline">agency@visionstudios.services</a>.
        </Section>
      </article>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-[22px] md:text-[26px] font-semibold tracking-[-0.02em] text-white">
        {title}
      </h2>
      <p className="mt-3 text-[15px] leading-[1.7] text-[var(--color-fg-muted)]">
        {children}
      </p>
    </section>
  );
}
