"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRightIcon } from "@radix-ui/react-icons";
import { FlickeringGrid, useMediaQuery } from "@/components/ui/flickering-grid";

const COLUMNS = [
  {
    title: "Навигация",
    links: [
      { id: 1, title: "Начало", url: "#top" },
      { id: 2, title: "Услуги", url: "#services" },
      { id: 3, title: "Защо нас", url: "#why-us" },
      { id: 4, title: "Процес", url: "#process" },
      { id: 5, title: "Отзиви", url: "#testimonials" },
      { id: 6, title: "ЧЗВ", url: "#faq" },
      { id: 7, title: "Контакт", url: "mailto:agency@visionstudios.services" },
    ],
  },
  {
    title: "Поверителност и условия",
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
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logos/logo-square.png"
                alt="Vision Studios"
                width={44}
                height={44}
                className="h-11 w-11 object-contain"
                priority
              />
              <p className="font-display text-[20px] font-semibold tracking-[-0.02em] text-white">
                Vision Studios
              </p>
            </Link>
            <p className="text-[14px] leading-[1.65] text-white/55 tracking-tight">
              Бранд маркетинг агенция. Един екип за стратегия, бранд, перформънс и съдържание под един покрив.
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
                  {column.links.map((link) => {
                    const isHash = link.url.startsWith("#");
                    const isMail = link.url.startsWith("mailto:");
                    const inner = (
                      <>
                        <span>{link.title}</span>
                        <span className="flex size-4 items-center justify-center border border-white/15 rounded translate-x-0 transform opacity-0 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:opacity-100">
                          <ChevronRightIcon className="h-3 w-3 text-white/70" />
                        </span>
                      </>
                    );
                    return (
                      <li
                        key={link.id}
                        className="text-[14px] text-white/55 hover:text-white transition-colors"
                      >
                        {isHash || isMail ? (
                          <a
                            href={link.url}
                            className="group inline-flex items-center gap-1.5"
                          >
                            {inner}
                          </a>
                        ) : (
                          <Link
                            href={link.url}
                            className="group inline-flex items-center gap-1.5"
                          >
                            {inner}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 px-8 md:px-10 pb-6 text-[12px] text-white/40">
          <p>© {new Date().getFullYear()} Вижън Студиос ЕООД. Всички права запазени.</p>
        </div>
      </div>

      <div className="w-full h-48 md:h-64 relative mt-12 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-transparent to-[var(--color-bg-0)] z-10 from-40% pointer-events-none" />
        <div className="absolute inset-0">
          <FlickeringGrid
            text={tablet ? "VS" : "VISION STUDIOS"}
            fontSize={tablet ? 110 : 120}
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
