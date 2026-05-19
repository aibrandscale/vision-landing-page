"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import { lockBodyScroll, unlockBodyScroll } from "@/lib/scrollLock";
import { track } from "@/lib/tracker";

type Props = {
  open: boolean;
  onClose: () => void;
};

type Status = "idle" | "submitting" | "success" | "error";

export function ApplyModal({ open, onClose }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const firstFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    lockBodyScroll();
    track("Modal_Open", { modal: "apply" });
    const t = setTimeout(() => firstFieldRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
      unlockBodyScroll();
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !email.trim()) {
      setStatus("error");
      setErrorMsg("Моля, попълни име и имейл.");
      track("Modal_Submit_ValidationError", { reason: "missing_fields" });
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      setStatus("error");
      setErrorMsg("Имейлът не изглежда валиден.");
      track("Modal_Submit_ValidationError", { reason: "invalid_email" });
      return;
    }

    setStatus("submitting");
    track("Modal_Submit_Attempt", { modal: "apply" });

    try {
      const res = await fetch("/api/optin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, website, source: "apply_modal" }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `HTTP ${res.status}`);
      }
      setStatus("success");
      track("Modal_Submit_Success", { modal: "apply" });
      track("Lead", { source: "apply_modal" });
      track("CompleteRegistration", { source: "apply_modal", currency: "EUR" });
    } catch (err) {
      setStatus("error");
      const isNetwork = err instanceof TypeError;
      setErrorMsg(
        isNetwork
          ? "Връзката пропадна. Опитай пак."
          : "Нещо се обърка. Опитай пак след малко."
      );
      track(isNetwork ? "Modal_Submit_NetworkError" : "Modal_Submit_Error", {
        message: err instanceof Error ? err.message : String(err),
      });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-title"
      className="fixed inset-0 z-50 flex items-center justify-center px-4 py-10 overflow-y-auto"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-black/85 backdrop-blur-md"
        onClick={onClose}
      />

      <button
        type="button"
        onClick={onClose}
        aria-label="Затвори"
        className="fixed top-4 right-4 md:top-6 md:right-6 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-[var(--color-border-strong)] text-white transition-colors"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
          <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>

      <div className="relative w-full max-w-md">
        <div
          aria-hidden
          className="absolute -inset-px rounded-3xl bg-gradient-to-b from-[var(--color-accent-500)]/40 via-transparent to-[var(--color-accent-800)]/40 blur-sm"
        />
        <div className="relative rounded-3xl border border-[var(--color-accent-500)]/30 bg-gradient-to-b from-[var(--color-accent-900)]/60 to-[var(--color-bg-1)] p-7 md:p-8 overflow-hidden">
          <div
            aria-hidden
            className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[var(--color-accent-500)]/30 blur-3xl pointer-events-none"
          />

          {status === "success" ? (
            <div className="relative text-center py-8">
              <div className="mx-auto w-14 h-14 rounded-full bg-[var(--color-accent-500)]/15 border border-[var(--color-accent-400)]/40 flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 22 22" className="text-[var(--color-accent-400)]" aria-hidden>
                  <path d="M5 11.2l4 4L17 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h2 id="apply-title" className="mt-5 font-display text-[22px] font-semibold tracking-[-0.02em] uppercase">
                Получихме кандидатурата
              </h2>
              <p className="mt-3 text-[14px] leading-[1.6] text-[var(--color-fg-muted)]">
                Връщаме се с отговор до 48 часа на посочения имейл.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex items-center justify-center rounded-full px-5 py-3 text-[13px] font-semibold tracking-[0.04em] uppercase bg-white text-black hover:bg-[var(--color-fg-muted)] transition-colors"
              >
                Затвори
              </button>
            </div>
          ) : (
            <>
              <div className="relative">
                <span className="inline-block px-2.5 py-1 rounded-full text-[10px] uppercase tracking-[0.22em] bg-[var(--color-accent-500)]/15 text-[var(--color-accent-2)] border border-[var(--color-accent-500)]/30">
                  Партньорство
                </span>
                <h2
                  id="apply-title"
                  className="mt-4 font-display text-[26px] md:text-[30px] font-semibold tracking-[-0.03em] leading-[1.05] uppercase"
                >
                  Кандидатствай
                </h2>
                <p className="mt-2 text-[13px] leading-[1.6] text-[var(--color-fg-dim)]">
                  Връщаме се до 48 часа. Без търговски натиск.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="relative mt-6 space-y-3">
                <Field
                  ref={firstFieldRef}
                  label="Име"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(v) => setName(v)}
                />
                <Field
                  label="Имейл"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(v) => setEmail(v)}
                />
                <Field
                  label="Телефон (по желание)"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(v) => setPhone(v)}
                />
                <Field
                  label="Линк към бранда (по желание)"
                  type="url"
                  autoComplete="url"
                  value={website}
                  onChange={(v) => setWebsite(v)}
                />

                {errorMsg && (
                  <p className="text-[12px] text-[var(--color-accent-pink,#ff8299)] text-[#ff8299]">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full mt-2 inline-flex items-center justify-center rounded-full px-6 py-4 text-[14px] font-semibold tracking-[0.04em] uppercase bg-[var(--color-accent-500)] text-white hover:bg-[var(--color-accent-400)] shadow-[0_0_28px_rgba(140,69,255,0.45)] transition-colors disabled:opacity-60 disabled:cursor-not-allowed min-h-[52px]"
                >
                  {status === "submitting" ? "Изпращаме..." : "Изпрати кандидатурата"}
                </button>

                <p className="text-center text-[11px] text-[var(--color-fg-faint)] mt-3">
                  С изпращането се съгласяваш с{" "}
                  <a href="/privacy" className="underline hover:text-white">политиката за поверителност</a>.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

type FieldProps = {
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  autoComplete?: string;
};

const Field = forwardRef<HTMLInputElement, FieldProps>(function Field(
  { label, type, value, onChange, required, autoComplete },
  ref
) {
  return (
    <label className="block">
      <span className="block text-[11px] uppercase tracking-[0.18em] text-[var(--color-fg-faint)] mb-1.5">
        {label}
        {required && <span className="text-[var(--color-accent-2)]"> *</span>}
      </span>
      <input
        ref={ref}
        type={type}
        autoComplete={autoComplete}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-[var(--color-border-strong)] bg-black/40 px-4 py-3.5 text-[15px] text-white placeholder-[var(--color-fg-faint)] outline-none focus:border-[var(--color-accent-400)] focus:ring-2 focus:ring-[var(--color-accent-500)]/30 transition-colors min-h-[48px]"
      />
    </label>
  );
});
