import type { Language } from "@/lib/language";
import type { CSSProperties } from "react";
import localFont from "next/font/local";
import { palette } from "@/lib/brand";
import { introBootstrap } from "@/lib/intro";
import "@/app/globals.css";

const manrope = localFont({
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  style: "normal",
  display: "swap",
  preload: true,
  variable: "--font-manrope",
});

const tokens = {
  "--blue": palette.electric,
  "--deep": palette.deep,
  "--dark": palette.dark,
  "--white": palette.white,
  "--muted": palette.muted,
} as CSSProperties;

export function SiteDocument({ language, children }: { language: Language; children: React.ReactNode }) {
  return (
    <html lang={language} className={manrope.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introBootstrap }} />
      </head>
      <body style={tokens}>{children}</body>
    </html>
  );
}
