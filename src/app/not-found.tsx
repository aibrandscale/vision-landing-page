import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1 vs-radial-purple flex items-center justify-center px-5 py-24">
      <div className="text-center max-w-md">
        <p className="font-accent text-[88px] md:text-[128px] leading-none tracking-[-0.04em] text-[var(--color-accent-400)]">
          404
        </p>
        <h1 className="mt-4 font-display text-[26px] md:text-[36px] font-semibold tracking-[-0.03em] uppercase">
          Страницата не съществува
        </h1>
        <p className="mt-4 text-[15px] leading-[1.6] text-[var(--color-fg-muted)]">
          Възможно е линкът да е остарял или да си натиснал грешен адрес.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-[13px] font-semibold tracking-[0.04em] uppercase bg-[var(--color-accent-500)] text-white hover:bg-[var(--color-accent-400)] shadow-[0_0_28px_rgba(140,69,255,0.45)] transition-colors min-h-[48px]"
        >
          Към началната страница
        </Link>
      </div>
    </main>
  );
}
