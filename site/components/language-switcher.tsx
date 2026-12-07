"use client";

import { useEffect } from "react";
import { languagePaths, type Language } from "@/lib/language";

const preferenceKey = "utopic-language";
const options = [
  { language: "pt-BR", text: "PT", name: "Português do Brasil" },
  { language: "en-US", text: "EN", name: "American English" },
] as const;

function Flag({ language }: { language: Language }) {
  if (language === "pt-BR") {
    return (
      <svg viewBox="0 0 32 22" aria-hidden="true">
        <path fill="#009b3a" d="M0 0h32v22H0z" />
        <path fill="#ffdf00" d="m16 2.5 13.2 8.5L16 19.5 2.8 11Z" />
        <circle cx="16" cy="11" r="5.4" fill="#002776" />
        <path fill="none" stroke="#fff" strokeWidth="1.2" d="M10.9 10q5-1.7 10 3" />
        <path fill="none" stroke="#fff" strokeWidth=".7" strokeLinecap="round" d="M14 13h.1m2.5 1.2h.1m2.4-.5h.1m-1.4-4h.1" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 22" aria-hidden="true">
      <path fill="#fff" d="M0 0h32v22H0z" />
      <path fill="none" stroke="#b22234" strokeWidth="1.7" d="M0 .85h32M0 4.23h32M0 7.62h32M0 11h32M0 14.38h32M0 17.77h32M0 21.15h32" />
      <path fill="#3c3b6e" d="M0 0h13v11.85H0z" />
      <path fill="none" stroke="#fff" strokeWidth=".8" strokeLinecap="round" d="M2 2.4h.1m2.8 0h.1m2.8 0h.1m2.8 0h.1M3.4 4.7h.1m2.8 0h.1m2.8 0h.1M2 7h.1m2.8 0h.1m2.8 0h.1m2.8 0h.1M3.4 9.3h.1m2.8 0h.1m2.8 0h.1" />
    </svg>
  );
}

export function LanguagePreference({ language }: { language: Language }) {
  useEffect(() => {
    if (language !== "pt-BR") return;
    try {
      if (localStorage.getItem(preferenceKey) === "en-US") {
        window.location.replace(languagePaths["en-US"] + window.location.search + window.location.hash);
      }
    } catch {
      // The language links still work when storage is disabled.
    }
  }, [language]);

  return null;
}

export function LanguageSwitcher({ language, label }: { language: Language; label: string }) {
  return (
    <nav className="language-switcher" aria-label={label}>
      {options.map((option) => (
        <a
          key={option.language}
          href={languagePaths[option.language]}
          hrefLang={option.language}
          lang={option.language}
          aria-label={option.name}
          aria-current={language === option.language ? "page" : undefined}
          onClick={() => {
            try {
              localStorage.setItem(preferenceKey, option.language);
            } catch {
              // Storage is optional for navigation.
            }
          }}
        >
          <Flag language={option.language} />
          {option.text}
        </a>
      ))}
    </nav>
  );
}
