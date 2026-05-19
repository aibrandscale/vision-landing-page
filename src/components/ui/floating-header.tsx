"use client";

import React from "react";
import { MenuIcon } from "lucide-react";
import { Sheet, SheetContent, SheetFooter } from "@/components/ui/sheet";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { IconArrowUpRight } from "@/components/icons";

function VMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className="relative z-[1]">
      <defs>
        <linearGradient id="fh-vmark-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#e6dcff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#a366ff" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <path
        d="M9 9.5 L16 22 L23 9.5"
        fill="none"
        stroke="url(#fh-vmark-stroke)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type Props = {
  onApply: () => void;
};

const LINKS = [
  { label: "Начало", href: "#top" },
  { label: "Услуги", href: "#services" },
  { label: "Процес", href: "#process" },
  { label: "ЧЗВ", href: "#faq" },
];

export function FloatingHeader({ onApply }: Props) {
  const [open, setOpen] = React.useState(false);

  return (
    <header
      className={cn(
        "fixed top-4 z-50 left-1/2 -translate-x-1/2",
        "w-[calc(100%-1.5rem)] max-w-3xl rounded-2xl border border-white/10",
        "bg-[var(--color-bg-1)]/80 supports-[backdrop-filter]:bg-[var(--color-bg-1)]/60 backdrop-blur-lg",
        "shadow-[0_8px_32px_-12px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.06)]"
      )}
    >
      <nav className="mx-auto flex items-center justify-between p-1.5">
        <a
          href="#top"
          aria-label="Vision Studios"
          className="flex items-center gap-2 rounded-xl px-2.5 py-1.5 hover:bg-white/[0.05] transition-colors"
        >
          <span className="vs-vmark relative inline-flex items-center justify-center w-8 h-8 rounded-[10px]">
            <VMark size={20} />
          </span>
          <p className="font-display text-[15px] font-semibold tracking-[-0.02em] text-white">
            Vision Studios
          </p>
          <span aria-hidden className="vs-status-dot ml-1" />
        </a>

        <div className="hidden items-center gap-0.5 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "text-[14px] font-medium rounded-full px-3.5"
              )}
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={onApply}
            size="sm"
            className="rounded-full px-4 gap-2 text-[13px] tracking-[0.02em]"
          >
            Кандидатствай
            <span className="relative inline-flex items-center justify-center w-6 h-6 rounded-full bg-black/85">
              <IconArrowUpRight size={12} className="text-white" />
            </span>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <Button
              size="icon"
              variant="outline"
              onClick={() => setOpen(!open)}
              className="lg:hidden rounded-full w-9 h-9"
              aria-label="Меню"
            >
              <MenuIcon className="size-4" />
            </Button>
            <SheetContent
              className="border-l border-white/10 gap-0 backdrop-blur-lg"
              showClose
              side="right"
            >
              <div className="flex items-center gap-2 px-4 pt-6">
                <span className="vs-vmark relative inline-flex items-center justify-center w-9 h-9 rounded-[10px]">
                  <VMark size={22} />
                </span>
                <span className="font-display text-[15px] font-semibold tracking-[-0.02em] text-white">
                  Vision Studios
                </span>
              </div>
              <div className="grid gap-y-1 overflow-y-auto px-4 pt-6 pb-5">
                {LINKS.map((link) => (
                  <a
                    key={link.href}
                    className={cn(
                      buttonVariants({ variant: "ghost" }),
                      "justify-start text-[15px] font-medium rounded-xl"
                    )}
                    href={link.href}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <SheetFooter>
                <Button
                  onClick={() => {
                    setOpen(false);
                    onApply();
                  }}
                  className="rounded-xl"
                >
                  Кандидатствай
                </Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
