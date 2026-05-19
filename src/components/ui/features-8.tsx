import { CornerFrame } from "@/components/ui/corner-frame";
import { BGPattern } from "@/components/ui/bg-pattern";

function VisualApply() {
  return (
    <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden>
      <defs>
        <linearGradient id="vapply-paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
        </linearGradient>
      </defs>
      <rect x="60" y="18" width="120" height="104" rx="10" fill="url(#vapply-paper)" stroke="rgba(255,255,255,0.14)" />
      <rect x="74" y="36" width="80" height="6" rx="3" fill="rgba(255,255,255,0.55)" />
      <rect x="74" y="50" width="64" height="4" rx="2" fill="rgba(255,255,255,0.25)" />
      <rect x="74" y="64" width="92" height="4" rx="2" fill="rgba(255,255,255,0.18)" />
      <rect x="74" y="74" width="72" height="4" rx="2" fill="rgba(255,255,255,0.18)" />
      <rect x="74" y="92" width="50" height="16" rx="6" fill="rgba(163,102,255,0.25)" stroke="rgba(163,102,255,0.55)" />
      <path d="M134 100 l4 4 l8 -8" stroke="#a366ff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function VisualCall() {
  return (
    <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden>
      <rect x="22" y="36" width="118" height="44" rx="14" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)" />
      <circle cx="40" cy="58" r="3" fill="rgba(255,255,255,0.35)" />
      <circle cx="52" cy="58" r="3" fill="rgba(255,255,255,0.35)" />
      <circle cx="64" cy="58" r="3" fill="rgba(255,255,255,0.35)" />
      <path d="M40 80 L34 92 L50 82 Z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)" />

      <rect x="100" y="74" width="118" height="44" rx="14" fill="rgba(163,102,255,0.16)" stroke="rgba(163,102,255,0.45)" />
      <circle cx="118" cy="96" r="3" fill="#a366ff" />
      <circle cx="130" cy="96" r="3" fill="#a366ff" />
      <circle cx="142" cy="96" r="3" fill="#a366ff" />
      <path d="M200 118 L206 130 L190 120 Z" fill="rgba(163,102,255,0.16)" stroke="rgba(163,102,255,0.45)" />
    </svg>
  );
}

function VisualStrategy() {
  return (
    <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden>
      <path
        d="M20 110 C 60 110, 70 40, 110 40 S 180 110, 220 60"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="2"
        strokeDasharray="4 5"
        fill="none"
      />
      <g>
        <circle cx="20" cy="110" r="9" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.4)" />
        <text x="20" y="113" fontSize="9" fill="rgba(255,255,255,0.85)" textAnchor="middle" fontFamily="sans-serif">1</text>
      </g>
      <g>
        <circle cx="110" cy="40" r="9" fill="rgba(163,102,255,0.2)" stroke="rgba(163,102,255,0.6)" />
        <text x="110" y="43" fontSize="9" fill="#fff" textAnchor="middle" fontFamily="sans-serif">2</text>
      </g>
      <g>
        <circle cx="220" cy="60" r="11" fill="rgba(163,102,255,0.35)" stroke="#a366ff" />
        <path d="M215 60 l4 4 l7 -8" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

function VisualExecute() {
  return (
    <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden>
      <defs>
        <linearGradient id="vexec-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(163,102,255,0.45)" />
          <stop offset="100%" stopColor="rgba(163,102,255,0)" />
        </linearGradient>
      </defs>
      <g stroke="rgba(255,255,255,0.06)">
        <line x1="20" y1="40" x2="220" y2="40" />
        <line x1="20" y1="70" x2="220" y2="70" />
        <line x1="20" y1="100" x2="220" y2="100" />
      </g>
      <path
        d="M20 110 L60 90 L100 95 L140 65 L180 55 L220 25 L220 120 L20 120 Z"
        fill="url(#vexec-area)"
      />
      <path
        d="M20 110 L60 90 L100 95 L140 65 L180 55 L220 25"
        stroke="#a366ff"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="220" cy="25" r="5" fill="#fff" />
      <circle cx="220" cy="25" r="9" fill="none" stroke="rgba(255,255,255,0.35)" />
    </svg>
  );
}

const STEPS = [
  {
    num: "01",
    visual: <VisualApply />,
    title: "Кандидатстване",
    description:
      "Попълваш кратка форма. Ние преглеждаме. Ако смятаме, че можем да ти помогнем реално, се свързваме. Ако не, казваме го директно.",
  },
  {
    num: "02",
    visual: <VisualCall />,
    title: "Дълбок разговор",
    description:
      "45 минути, в които разбираме бизнеса ти отвътре: какво работи, какво не, къде изтичат парите. Излизаш с яснота, дори да не продължим заедно.",
  },
  {
    num: "03",
    visual: <VisualStrategy />,
    title: "Стратегия и план",
    description:
      "Получаваш конкретен план, не презентация с красиви слайдове. Приоритети, KPI, срокове и точно какво правим първо за да видиш резултат бързо.",
  },
  {
    num: "04",
    visual: <VisualExecute />,
    title: "Изпълнение",
    description:
      "Стартираме. Седмични прегледи, прозрачни числа, ясна отчетност. Знаеш винаги къде сме, какво правим и какъв резултат носи всяко действие.",
  },
];

export function Features() {
  return (
    <section
      id="process"
      className="relative bg-black py-20 md:py-28 overflow-hidden"
    >
      <BGPattern variant="horizontal-lines" mask="fade-y" size={42} fill="rgba(255,255,255,0.06)" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 z-[1]"
        style={{
          background:
            "linear-gradient(to bottom, var(--background) 0%, rgba(7,4,15,0.6) 50%, transparent 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 z-[1]"
        style={{
          background:
            "linear-gradient(to top, var(--background) 0%, rgba(7,4,15,0.6) 50%, transparent 100%)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center mb-12 md:mb-16">
          <div className="flex justify-center">
            <span className="vs-eyebrow-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.22em] text-white/85">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-400)] shadow-[0_0_10px_rgba(163,102,255,0.9)]" />
              Процес
            </span>
          </div>
          <h2 className="mt-5 font-display text-[34px] sm:text-[44px] md:text-[56px] leading-[1.05] tracking-[-0.04em] font-semibold uppercase vs-gradient-heading">
            От първия разговор до първите резултати, ето точно как изглежда
          </h2>
          <p className="mt-5 text-[17px] md:text-[19px] leading-[1.6] text-[var(--color-fg-muted)]">
            Никакви изненади. Никакъв хаос. Знаеш какво се случва на всяка стъпка.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {STEPS.map((s) => (
            <CornerFrame key={s.num} className="relative rounded-lg p-6 md:p-7">
              <span className="font-display text-[12px] font-semibold tracking-[0.22em] text-[var(--color-accent-2)]">
                {s.num}
              </span>
              <div className="mt-4 relative aspect-[16/7] w-full">
                {s.visual}
              </div>
              <h3 className="mt-5 font-display text-[22px] md:text-[24px] font-semibold tracking-[-0.02em] text-white">
                {s.title}
              </h3>
              <p className="mt-3 text-[16px] md:text-[17px] leading-[1.6] text-[var(--color-fg-dim)]">
                {s.description}
              </p>
            </CornerFrame>
          ))}
        </div>
      </div>
    </section>
  );
}
