import type { Metadata, Viewport } from "next";
import { Inter_Tight, Sora, Geist } from "next/font/google";
import { TrackerInit } from "./_tracker-init";
import { BGPattern } from "@/components/ui/bg-pattern";
import "./globals.css";

const display = Geist({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const body = Inter_Tight({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const accent = Sora({
  variable: "--font-accent",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://visionstudios.services"),
  title: {
    default: "Vision Studios — създаваме търсене, което превръщаме в клиенти",
    template: "%s · Vision Studios",
  },
  description:
    "Дигитална агенция за бранд маркетинг. Превръщаме вниманието в избор. Кандидатствай за партньорство.",
  openGraph: {
    type: "website",
    locale: "bg_BG",
    siteName: "Vision Studios",
    url: "https://visionstudios.services",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="bg"
      className={`${display.variable} ${body.variable} ${accent.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#07050d] text-[var(--color-fg)]">
        <div aria-hidden className="vs-bg-base" />
        <div aria-hidden className="vs-bg-aurora-top" />
        <div aria-hidden className="vs-bg-aurora-bottom" />
        <div
          aria-hidden
          className="fixed inset-0 pointer-events-none"
          style={{ zIndex: -25 }}
        >
          <BGPattern
            variant="dots"
            mask="fade-center"
            size={26}
            fill="rgba(255,255,255,0.14)"
          />
        </div>
        <div aria-hidden className="vs-bg-vignette" />
        <div aria-hidden className="vs-bg-grain" />
        {children}
        <TrackerInit />
      </body>
    </html>
  );
}
