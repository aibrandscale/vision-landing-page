"use client";

import { motion } from "motion/react";
import { SectionEyebrow } from "./SectionEyebrow";
import { TestimonialsColumn, type Testimonial } from "./ui/testimonials-columns-1";

const testimonials: Testimonial[] = [
  {
    text: "За три месеца минахме от хаотични кампании до ясна стратегия и реален растеж в заявките. Екипът работи като продължение на нашия.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Иван Петров",
    role: "Founder · SaaS",
  },
  {
    text: "Първи път работим с агенция, която говори числа, а не презентации. Седмичните прегледи са най-стойностните срещи в календара ни.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Мария Колева",
    role: "Marketing Director",
  },
  {
    text: "Перформънс кампаниите ни не само се ускориха, но и станаха по-евтини. ROAS е двойно по-висок за същия бюджет.",
    image: "https://randomuser.me/api/portraits/men/12.jpg",
    name: "Георги Илиев",
    role: "E-commerce CEO",
  },
  {
    text: "Personal branding-ът на основателя промени всичко. Inbound заявките вече идват от хора, които ни искат конкретно нас.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    name: "Елена Стоянова",
    role: "Founder · Agency",
  },
  {
    text: "Стратегия, изпълнение и съдържание под един покрив. Спестихме си жонгльорството между четирима доставчика.",
    image: "https://randomuser.me/api/portraits/men/65.jpg",
    name: "Стефан Николов",
    role: "Co-founder · D2C",
  },
  {
    text: "UGC системата им е на следващо ниво. Получаваме седмично готови креативи, без да губим време в брифове и одобрения.",
    image: "https://randomuser.me/api/portraits/women/22.jpg",
    name: "Виктория Димитрова",
    role: "Head of Brand",
  },
  {
    text: "Очаквах поредната агенция с обещания. Получих партньор, който отказа да започне, преди да види, че има реална основа.",
    image: "https://randomuser.me/api/portraits/men/41.jpg",
    name: "Калоян Тодоров",
    role: "Founder · Local Services",
  },
  {
    text: "Контент стратегията им подреди гласа на бранда ни за първи път от години. Виждаме това и в продажбите, и в наемането.",
    image: "https://randomuser.me/api/portraits/women/15.jpg",
    name: "Деница Маркова",
    role: "Head of Marketing",
  },
  {
    text: "Получаваме точна отчетност всяка седмица. Знам какво се случва с парите ми — нещо, което три предишни агенции не дадоха.",
    image: "https://randomuser.me/api/portraits/men/85.jpg",
    name: "Александър Костов",
    role: "Founder · B2B",
  },
];

const first = testimonials.slice(0, 3);
const second = testimonials.slice(3, 6);
const third = testimonials.slice(6, 9);

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative bg-[var(--color-bg-1)] py-20 md:py-28 border-y border-[var(--color-border-soft)] overflow-hidden"
    >
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[640px] mx-auto text-center"
        >
          <SectionEyebrow>Отзиви</SectionEyebrow>

          <h2 className="mt-5 font-display text-[36px] sm:text-[48px] md:text-[64px] leading-[1] tracking-[-0.04em] font-semibold uppercase vs-gradient-heading">
            Какво казват партньорите ни
          </h2>

          <p className="mt-5 text-[15px] md:text-[17px] leading-[1.6] text-[var(--color-fg-muted)]">
            Реални резултати от хората, с които работим всеки ден.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mt-12 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] max-h-[680px] overflow-hidden">
          <TestimonialsColumn testimonials={first} duration={20} />
          <TestimonialsColumn testimonials={second} duration={26} className="hidden md:block" />
          <TestimonialsColumn testimonials={third} duration={22} className="hidden lg:block" />
        </div>
      </div>
    </section>
  );
}
