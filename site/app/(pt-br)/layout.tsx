import { SiteDocument } from "@/components/site-document";
import { getSiteMetadata } from "@/lib/i18n";

export function generateMetadata() {
  return getSiteMetadata("pt-BR");
}

export default function PortugueseLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument language="pt-BR">{children}</SiteDocument>;
}
