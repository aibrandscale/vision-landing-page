"use client";

import Link from "next/link";
import { ChevronRightIcon } from "@radix-ui/react-icons";
import { FlickeringGrid, useMediaQuery } from "@/components/ui/flickering-grid";

function VMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className="relative">
      <defs>
        <linearGradient id="footer-vmark-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#e6dcff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#a366ff" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <path
        d="M9 9.5 L16 22 L23 9.5"
        fill="none"
        stroke="url(#footer-vmark-stroke)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const COLUMNS = [
  {
    title: "Компания",
    links: [
      { id: 1, title: "Начало", url: "#top" },
      { id: 2, title: "Услуги", url: "#services" },
      { id: 3, title: "Защо нас", url: "#why-us" },
      { id: 4, title: "Отзиви", url: "#testimonials" },
    ],
  },
  {
    title: "Партньорство",
    links: [
      { id: 5, title: "Кандидатствай", url: "mailto:agency@visionstudios.services" },
      { id: 6, title: "ЧЗВ", url: "#faq" },
      { id: 7, title: "Контакт", url: "mailto:agency@visionstudios.services" },
    ],
  },
  {
    title: "Полезно",
    links: [
      { id: 8, title: "Поверителност", url: "/privacy" },
      { id: 9, title: "Условия", url: "/terms" },
    ],
  },
];

export function Footer() {
  const tablet = useMediaQuery("(max-width: 1024px)");

  return (
    <footer id="footer" className="relative w-full pb-0 pt-10 bg-transparent">
      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between p-8 md:p-10 gap-10">
          <div className="flex flex-col items-start gap-y-5 max-w-xs">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="vs-vmark relative inline-flex items-center justify-center w-9 h-9 rounded-[10px]">
                <VMark size={22} />
              </span>
              <p className="font-display text-[20px] font-semibold tracking-[-0.02em] text-white">
                Vision Studios
              </p>
            </Link>
            <p className="text-[14px] leading-[1.65] text-white/55 tracking-tight">
              Бранд маркетинг агенция. Един екип за стратегия, бранд, перформънс и съдържание — под един покрив.
            </p>
            <a
              href="mailto:agency@visionstudios.services"
              className="text-[13px] text-white/85 hover:text-white transition-colors"
            >
              agency@visionstudios.services
            </a>
          </div>

          <div className="pt-2 md:w-1/2">
            <div className="flex flex-col items-start gap-y-8 md:flex-row md:items-start md:justify-between md:gap-x-8 lg:pl-10">
              {COLUMNS.map((column, columnIndex) => (
                <ul key={columnIndex} className="flex flex-col gap-y-2.5">
                  <li className="mb-2 text-[12px] uppercase tracking-[0.22em] font-semibold text-white/85">
                    {column.title}
                  </li>
                  {column.links.map((link) => (
                    <li
                      key={link.id}
                      className="group inline-flex cursor-pointer items-center justify-start gap-1 text-[14px] text-white/55 hover:text-white transition-colors"
                    >
                      <Link href={link.url}>{link.title}</Link>
                      <div className="flex size-4 items-center justify-center border border-white/15 rounded translate-x-0 transform opacity-0 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:opacity-100">
                        <ChevronRightIcon className="h-3 w-3 text-white/70" />
                      </div>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 px-8 md:px-10 pb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-[12px] text-white/40">
          <p>© {new Date().getFullYear()} Вижън Студиос ЕООД. Всички права запазени.</p>
          <p className="font-mono">v · vision studios</p>
        </div>
      </div>

      <div className="w-full h-48 md:h-64 relative mt-12 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-transparent to-[var(--color-bg-0)] z-10 from-40% pointer-events-none" />
        <div className="absolute inset-0 mx-4 md:mx-6">
          <FlickeringGrid
            text={tablet ? "VISION" : "VISION STUDIOS"}
            fontSize={tablet ? 80 : 120}
            fontWeight={700}
            className="h-full w-full"
            squareSize={2}
            gridGap={tablet ? 2 : 3}
            color="#a366ff"
            maxOpacity={0.35}
            flickerChance={0.1}
          />
        </div>
      </div>
    </footer>
  );
}
