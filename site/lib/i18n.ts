import type { Metadata } from "next";
import { headers } from "next/headers";
import { languagePaths, type Language } from "./language";
import { enUS } from "./locales/en-us";
import { ptBR } from "./locales/pt-br";

export type Dictionary = typeof ptBR;

export const dictionaries: Record<Language, Dictionary> = { "pt-BR": ptBR, "en-US": enUS };

async function getMetadataBase() {
  if (process.env.UTOPIC_SITE_URL) return new URL(process.env.UTOPIC_SITE_URL);
  const request = await headers();
  const host = request.get("host") || "localhost:3000";
  const local = /^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/.test(host);
  const protocol = request.get("x-forwarded-proto") === "https" || !local ? "https" : "http";
  return new URL(`${protocol}://${host}`);
}

export async function getSiteMetadata(language: Language): Promise<Metadata> {
  const { title, description } = dictionaries[language].metadata;
  const isPortuguese = language === "pt-BR";

  return {
    metadataBase: await getMetadataBase(),
    title,
    description,
    alternates: {
      canonical: languagePaths[language],
      languages: { ...languagePaths, "x-default": languagePaths["pt-BR"] },
    },
    openGraph: {
      title,
      description,
      siteName: "Utopic",
      type: "website",
      locale: isPortuguese ? "pt_BR" : "en_US",
      alternateLocale: isPortuguese ? "en_US" : "pt_BR",
    },
  };
}
