import type { Language } from "@/lib/language";
import type { CSSProperties } from "react";
import "@fontsource-variable/manrope/wght.css";
import { palette } from "@/lib/brand";
import { introBootstrap } from "@/lib/intro";
import "@/app/globals.css";

const tokens = {
  "--blue": palette.electric,
  "--deep": palette.deep,
  "--dark": palette.dark,
  "--white": palette.white,
  "--muted": palette.muted,
} as CSSProperties;

export function SiteDocument({ language, children }: { language: Language; children: React.ReactNode }) {
  return (
    <html lang={language} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introBootstrap }} />
      </head>
      <body style={tokens}>{children}</body>
    </html>
  );
}
