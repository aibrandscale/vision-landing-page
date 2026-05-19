"use client";

import {
  Target,
  Filter,
  Sparkles,
  Bot,
  MousePointerClick,
  Handshake,
} from "lucide-react";

import { FeatureSection } from "./ui/feature-section-1";
import { SectionEyebrow } from "./SectionEyebrow";

type Props = {
  onApply?: () => void;
};

const FEATURES = [
  {
    icon: <Target className="h-5 w-5" strokeWidth={1.5} />,
    title: "Performance-based marketing",
    description:
      "Реклама, която не носи директна продажба, е неуспешна реклама. Точка. Ние не правим „brand awareness“ кампании с неясен резултат. Правим реклами, при които всяко вложено евро се проследява до реална продажба.",
  },
  {
    icon: <Filter className="h-5 w-5" strokeWidth={1.5} />,
    title: "Funnel architecture",
    description:
      "Не работим само върху рекламите. Работим по цялостната ти фуния, от първото докосване до покупката и след нея. Ако нещо в процеса губи клиенти, намираме го и го оправяме.",
  },
  {
    icon: <Sparkles className="h-5 w-5" strokeWidth={1.5} />,
    title: "Creative systems",
    description:
      "Криейтивите са горивото на рекламата. Изграждаме система за непрекъснато производство и тестване на съдържание, така че винаги да имаш печеливши криейтиви, не само когато имаш вдъхновение.",
  },
  {
    icon: <Bot className="h-5 w-5" strokeWidth={1.5} />,
    title: "AI автоматизации",
    description:
      "Заменяме ръчни процеси с AI системи: имейл последователности, follow-up, сегментиране, репортинг. Бизнесът ти работи по-умно без да наемаш повече хора.",
  },
  {
    icon: <MousePointerClick className="h-5 w-5" strokeWidth={1.5} />,
    title: "Оптимизация на сайт и оферта",
    description:
      "Трафикът е безполезен ако сайтът не конвертира. Преглеждаме офертата ти, страниците ти и потребителското изживяване, и оправяме точно там, където губиш клиенти преди да са купили.",
  },
  {
    icon: <Handshake className="h-5 w-5" strokeWidth={1.5} />,
    title: "Business care",
    description:
      "Не работим с всеки. Подбираме внимателно бизнесите, с които влизаме в партньорство, защото се отнасяме към твоя бизнес като към наш собствен. Твоят растеж е наш растеж. Твоите проблеми са наши проблеми.",
  },
];

export function Services({ onApply }: Props = {}) {
  return (
    <div
      id="services"
      className="relative bg-black"
      style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)`,
        backgroundSize: "22px 22px",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 z-[1]"
        style={{
          background:
            "linear-gradient(to top, var(--background) 0%, rgba(7,4,15,0.6) 50%, transparent 100%)",
        }}
      />
      <div className="relative z-10">
      <FeatureSection
        eyebrow={<SectionEyebrow>Услуги</SectionEyebrow>}
        title={"Какво се случва когато работиш с Vision Studios"}
        subtitle="Не продаваме услуги. Изграждаме система, която превръща непознати в клиенти и ги задържа."
        features={FEATURES}
        callToAction={
          onApply
            ? {
                title: (
                  <>
                    Готов ли си да увеличиш
                    <br />
                    продажбите си?
                  </>
                ),
                primaryLabel: "Кандидатствай",
                primaryAction: onApply,
              }
            : undefined
        }
      />
      </div>
    </div>
  );
}
