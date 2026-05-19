import { SectionEyebrow } from "./SectionEyebrow";
import { IconArrowUpRight } from "./icons";

const PROJECTS = [
  { name: "Brightstock", category: "E-commerce", color: "from-[#8c45ff] to-[#3f0fc9]" },
  { name: "Minimart", category: "Retail", color: "from-[#df7afe] to-[#8c45ff]" },
  { name: "Ice Pro", category: "DTC бранд", color: "from-[#5a1fb8] to-[#190d2e]" },
  { name: "Hyperclothing", category: "Fashion", color: "from-[#a366ff] to-[#5a1fb8]" },
  { name: "Lixr", category: "SaaS", color: "from-[#8c45ff] to-[#190d2e]" },
  { name: "Nuvita", category: "Wellness", color: "from-[#df7afe] to-[#5a1fb8]" },
];

export function CaseStudies() {
  return (
    <section className="relative bg-[var(--color-bg-0)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionEyebrow>Проекти</SectionEyebrow>

        <h2 className="mt-5 text-center font-display text-[36px] sm:text-[48px] md:text-[68px] leading-[1] tracking-[-0.04em] font-semibold uppercase vs-gradient-heading">
          Изпълнение, което<br className="md:hidden" />
          {" "}се вижда
        </h2>

        <p className="mt-5 mx-auto max-w-2xl text-center text-[15px] md:text-[17px] leading-[1.6] text-[var(--color-fg-muted)]">
          Брандове, които работят с нас. Малък избор от партньорствата ни през последните години.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p) => (
            <article
              key={p.name}
              className="vs-card vs-hover-lift group relative overflow-hidden aspect-[4/3] cursor-pointer"
            >
              <div
                aria-hidden
                className={`absolute inset-0 bg-gradient-to-br ${p.color} opacity-90`}
              />
              <div aria-hidden className="absolute inset-0 vs-grid-mask opacity-30" />
              <div aria-hidden className="vs-image-overlay" />

              <div className="relative h-full flex flex-col justify-between p-5 md:p-6">
                <span className="self-start inline-flex items-center px-2.5 py-1 rounded-full text-[10px] uppercase tracking-[0.22em] bg-black/30 backdrop-blur text-white border border-white/15">
                  {p.category}
                </span>

                <div className="flex items-end justify-between gap-3">
                  <h3 className="font-display text-[22px] md:text-[26px] font-semibold tracking-[-0.02em] text-white">
                    {p.name}
                  </h3>
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 backdrop-blur border border-white/20 text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <IconArrowUpRight size={16} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
