import { SiteDocument } from "@/components/site-document";
import { getSiteMetadata } from "@/lib/i18n";

export function generateMetadata() {
  return getSiteMetadata("en-US");
}

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument language="en-US">{children}</SiteDocument>;
}
