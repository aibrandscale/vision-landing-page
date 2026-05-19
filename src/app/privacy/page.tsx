import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Политика за поверителност",
  description: "Политика за поверителност на Vision Studios.",
};

export default function PrivacyPage() {
  return (
    <main className="flex-1 bg-[var(--color-bg-0)]">
      <article className="mx-auto max-w-3xl px-5 md:px-8 py-24 md:py-32 prose-vs">
        <Link href="/" className="text-[12px] uppercase tracking-[0.22em] text-[var(--color-fg-faint)] hover:text-white">
          ← Vision Studios
        </Link>
        <h1 className="mt-8 font-display text-[36px] md:text-[52px] font-semibold tracking-[-0.04em] leading-[1.05]">
          Политика за поверителност
        </h1>
        <p className="mt-3 text-[13px] text-[var(--color-fg-faint)]">
          Последна актуализация: {new Date().toLocaleDateString("bg-BG")}.
        </p>

        <Section title="1. Кои сме ние">
          Vision Studios е дигитална маркетинг агенция със седалище в България.
          Контакт: <a href="mailto:agency@visionstudios.services">agency@visionstudios.services</a>.
        </Section>

        <Section title="2. Какви данни събираме">
          Когато попълниш формата за кандидатстване, събираме име, имейл, телефон (по желание) и линк към твоя бранд (по желание).
          Когато посетиш сайта, събираме технически данни: IP адрес, тип браузър, държава, поведение на страницата (scroll, кликове), за да подобряваме сайта и рекламните си кампании.
        </Section>

        <Section title="3. Защо обработваме тези данни">
          За да отговорим на запитването ти. За да измерваме ефективността на маркетинговите си канали (Meta Ads, Google Ads, други). За да подобряваме съдържанието и потребителското изживяване.
        </Section>

        <Section title="4. С кого споделяме данните">
          Споделяме хеширани данни с Meta (Facebook/Instagram) през Conversions API за измерване на реклами.
          Използваме Microsoft Clarity за анализ на поведението на сайта.
          Използваме Resend и Google Workspace за обработка на кандидатурите.
          Не продаваме лични данни на трети страни.
        </Section>

        <Section title="5. Колко време пазим данните">
          Кандидатурите пазим до 24 месеца от подаването, освен ако не станеш клиент — тогава следваме правилата за бизнес кореспонденция (до 5 години).
        </Section>

        <Section title="6. Твоите права (GDPR)">
          Имаш право на достъп, корекция, изтриване, ограничаване и преносимост на личните си данни. Имаш право да оттеглиш съгласието си по всяко време.
          За упражняване на права: <a href="mailto:agency@visionstudios.services">agency@visionstudios.services</a>.
          Можеш също да подадеш жалба до Комисията за защита на личните данни (КЗЛД).
        </Section>

        <Section title="7. Бисквитки">
          Използваме функционални бисквитки (за работа на сайта) и аналитични бисквитки (Meta Pixel, Microsoft Clarity). Можеш да ги контролираш от настройките на браузъра си.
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
