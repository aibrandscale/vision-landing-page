"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { lockBodyScroll, unlockBodyScroll } from "@/lib/scrollLock";
import { IconArrowUpRight, IconClose } from "./icons";

type Props = {
  onApply: () => void;
};

const LINKS = [
  { h: "#top", l: "Начало" },
  { h: "#services", l: "Услуги" },
  { h: "#process", l: "Процес" },
  { h: "#faq", l: "ЧЗВ" },
];

function VMark({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden
      className="relative z-[1]"
    >
      <defs>
        <linearGradient id="vmark-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#e6dcff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#a366ff" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <path
        d="M9 9.5 L16 22 L23 9.5"
        fill="none"
        stroke="url(#vmark-stroke)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Nav({ onApply }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [indicator, setIndicator] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) lockBodyScroll();
    else unlockBodyScroll();
    return () => unlockBodyScroll();
  }, [menuOpen]);

  const sectionIds = useMemo(() => LINKS.map((l) => l.h.replace("#", "")), []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const idx = sectionIds.indexOf(visible.target.id);
          if (idx !== -1) setActiveIdx(idx);
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [sectionIds]);

  const targetIdx = hoverIdx ?? activeIdx;

  useLayoutEffect(() => {
    const el = linkRefs.current[targetIdx];
    const nav = navRef.current;
    if (!el || !nav) {
      setIndicator((p) => ({ ...p, opacity: 0 }));
      return;
    }
    const navBox = nav.getBoundingClientRect();
    const elBox = el.getBoundingClientRect();
    setIndicator({
      left: elBox.left - navBox.left,
      width: elBox.width,
      opacity: 1,
    });
  }, [targetIdx]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onResize = () => {
      const el = linkRefs.current[targetIdx];
      const nav = navRef.current;
      if (!el || !nav) return;
      const navBox = nav.getBoundingClientRect();
      const elBox = el.getBoundingClientRect();
      setIndicator({
        left: elBox.left - navBox.left,
        width: elBox.width,
        opacity: 1,
      });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [targetIdx]);

  return (
    <>
      <header className="hidden lg:flex fixed top-3 md:top-5 inset-x-0 z-40 justify-center px-3 md:px-6 pointer-events-none">
        <div
          className={`vs-nav-shell pointer-events-auto vs-nav-in relative flex items-center gap-1.5 md:gap-2 pl-2 pr-2 md:pl-2.5 md:pr-2 py-1.5 md:py-1.5 rounded-full transition-all duration-500 ease-out ${
            scrolled ? "vs-nav-shell--scrolled" : ""
          }`}
        >
          <span aria-hidden className="vs-nav-halo" />

          <a
            href="#top"
            aria-label="Vision Studios"
            className="group flex items-center gap-2.5 px-2 md:px-2.5 py-1 rounded-full transition-colors"
          >
            <span className="vs-vmark relative inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-[10px]">
              <VMark size={20} />
            </span>
            <span className="hidden sm:flex items-center gap-2">
              <span className="font-display text-[16px] md:text-[17px] font-semibold tracking-[-0.02em] text-white">
                Vision Studios
              </span>
              <span aria-hidden className="vs-status-dot" />
            </span>
          </a>

          <span aria-hidden className="hidden md:inline-block w-px h-5 bg-white/10 mx-1" />

          <nav
            ref={navRef as React.RefObject<HTMLElement>}
            onMouseLeave={() => setHoverIdx(null)}
            className="hidden md:flex relative items-center gap-0.5 text-[15px]"
          >
            <span
              aria-hidden
              className="vs-nav-indicator"
              style={{
                left: indicator.left,
                width: indicator.width,
                opacity: indicator.opacity,
              }}
            />
            {LINKS.map((it, i) => (
              <a
                key={it.h}
                href={it.h}
                ref={(el) => {
                  linkRefs.current[i] = el;
                }}
                onMouseEnter={() => setHoverIdx(i)}
                onFocus={() => setHoverIdx(i)}
                onBlur={() => setHoverIdx(null)}
                data-active={activeIdx === i}
                className="vs-nav-link relative inline-flex items-center px-3.5 lg:px-4 py-2 rounded-full font-medium"
              >
                <span className="relative">{it.l}</span>
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Меню"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-white/85 hover:text-white hover:bg-white/[0.06] transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
              <path d="M3 5h12M3 9h12M3 13h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>

          <button
            onClick={onApply}
            className="vs-nav-cta group relative ml-0.5 md:ml-1 hidden md:inline-flex items-center justify-center gap-2 rounded-full pl-5 pr-1.5 py-1 text-[14px] font-semibold tracking-[0.04em] uppercase text-black min-h-[42px] overflow-hidden"
          >
            <span aria-hidden className="absolute inset-0 bg-gradient-to-b from-white to-[#e6e6ea]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-b from-white to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative">
              Кандидатствай
            </span>
            <span
              aria-hidden
              className="relative inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/90 transition-colors duration-300"
            >
              <IconArrowUpRight size={14} className="text-white transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
            </span>
          </button>
        </div>
      </header>

      <div
        aria-hidden={!menuOpen}
        className={`md:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-black/70 backdrop-blur-md"
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`absolute top-3 right-3 left-3 max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-3xl vs-nav-shell vs-nav-shell--scrolled p-4 transition-transform duration-400 ease-out ${
            menuOpen ? "translate-y-0" : "-translate-y-3"
          }`}
        >
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2.5">
              <span className="vs-vmark relative inline-flex items-center justify-center w-9 h-9 rounded-[10px]">
                <VMark size={22} />
              </span>
              <span className="font-display text-[15px] font-semibold tracking-[-0.02em] text-white">
                Vision Studios
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Затвори"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-white/85 hover:text-white hover:bg-white/[0.08] transition-colors"
            >
              <IconClose size={16} />
            </button>
          </div>

          <nav className="mt-3 flex flex-col gap-0.5">
            {LINKS.map((it) => (
              <a
                key={it.h}
                href={it.h}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between px-4 py-3.5 rounded-2xl text-[15px] text-white/85 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                <span>{it.l}</span>
                <IconArrowUpRight size={14} className="text-white/40" />
              </a>
            ))}
          </nav>

          <button
            onClick={() => {
              setMenuOpen(false);
              onApply();
            }}
            className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-4 text-[13px] font-semibold tracking-[0.04em] uppercase bg-white text-black hover:bg-[#f1f1f5] shadow-[0_10px_40px_-10px_rgba(255,255,255,0.35),inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(0,0,0,0.06)] transition-colors min-h-[52px]"
          >
            Кандидатствай
            <IconArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </>
  );
}
