import Image from "next/image";
import { AnimatedSmoke } from "@/components/animated-smoke";
import { Benefits } from "@/components/benefits";
import { ContactAction } from "@/components/contact-action";
import { Globe } from "@/components/globe";
import { HeroProfile } from "@/components/hero-profile";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Portfolio } from "@/components/portfolio";
import { Process } from "@/components/process";
import { ActionLink } from "@/components/ui/action-link";
import { AnimatedNavFramer } from "@/components/ui/animated-nav-framer";
import BeamWordmarkFooter, { type FooterSocial } from "@/components/ui/beam-wordmark-footer";
import Faq from "@/components/ui/faq";
import { FeaturesSection } from "@/components/ui/interactive-feature-section";
import Pricing6 from "@/components/ui/pricing-6";
import { navAnchors, palette, serviceIds } from "@/lib/brand";
import { dictionaries } from "@/lib/i18n";
import type { Language } from "@/lib/language";

function socialProfile(value: string | undefined, domain: string) {
  if (!value) return;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && [domain, `www.${domain}`].includes(url.hostname) && url.pathname.length > 1) {
      return url.href;
    }
  } catch {
    return;
  }
}

export function Home({ language }: { language: Language }) {
  const copy = dictionaries[language];
  const navItems = navAnchors.map((href, index) => ({ name: copy.nav.links[index], href }));
  const services = serviceIds.map((id) => ({ id, name: copy.pricing.plans[id].name }));
  const phone = process.env.UTOPIC_WHATSAPP?.replace(/\D/g, "");
  const whatsapp = phone && /^[1-9]\d{9,14}$/.test(phone) ? phone : undefined;
  const address = process.env.UTOPIC_EMAIL?.trim();
  const email = address && /^[^\s?&%#@]+@[^\s?&%#@]+\.[^\s?&%#@]+$/.test(address) ? address : undefined;
  const socials: FooterSocial[] = [];
  const instagram = socialProfile(process.env.UTOPIC_INSTAGRAM, "instagram.com");
  const linkedin = socialProfile(process.env.UTOPIC_LINKEDIN, "linkedin.com");
  if (instagram) socials.push({ label: "Instagram", icon: "instagram", href: instagram });
  if (linkedin) socials.push({ label: "LinkedIn", icon: "linkedin", href: linkedin });

  return (
    <>
      <a className="skip-link" href="#inicio">{copy.skipLink}</a>
      <AnimatedNavFramer items={navItems} labels={copy.nav} />
      <main>
        <section id="inicio" className="hero" aria-labelledby="hero-title">
          <LanguageSwitcher language={language} label={copy.languageSelector} />
          <div className="hero-inner">
            <div className="hero-main">
              <h1 id="hero-title">{copy.hero.title}<br className="wide-break" /> <em>{copy.hero.emphasis}</em></h1>
              <p className="hero-description">{copy.hero.description}</p>
              <p className="hero-availability"><span aria-hidden="true" />{copy.hero.availability}</p>
              <div className="action-row">
                <ActionLink href="#contato">{copy.contact.quote}</ActionLink>
                <ActionLink href="#projetos" tone="outline">{copy.hero.projects}</ActionLink>
              </div>
            </div>
            <div className="hero-portrait">
              <Image className="hero-image" src="/hero.png" alt="" fill preload unoptimized />
              <AnimatedSmoke className="hero-smoke" />
            </div>
            <div className="hero-secondary">
              <p className="hero-note-title">{copy.hero.secondaryTitle}<br /><em>{copy.hero.secondaryEmphasis}</em></p>
              <p>{copy.hero.secondaryLine}<br className="hero-secondary-break" /> {copy.hero.secondaryContinuation}</p>
            </div>
            <HeroProfile copy={copy.profile} />
          </div>
        </section>

        <div className="hero-marquee">
          <div className="hero-marquee-track">
            {Array.from({ length: 12 }, (_, index) => (
              <span key={index} aria-hidden={index > 0 || undefined}>{copy.marquee}</span>
            ))}
          </div>
        </div>

        <section className="value section-pad" aria-labelledby="value-title">
          <div className="value-grid">
            <Globe />
            <div className="value-title">
              <h2 id="value-title" className="section-title">
                <span>{copy.value.firstLine}</span>{" "}
                <span>{copy.value.lead} <em>{copy.value.emphasis}</em></span>
              </h2>
            </div>
            <div className="value-copy">
              <p>{copy.value.description}</p>
              <ActionLink href="#contato">{copy.contact.quote}</ActionLink>
            </div>
          </div>
        </section>

        <Benefits copy={copy.benefits} />
        <Portfolio copy={copy.portfolio} />
        <Process copy={copy.process} />
        <FeaturesSection copy={copy.features} />
        <Pricing6 copy={copy.pricing} quote={copy.contact.quote} />
        <Faq id="faq" aria-labelledby="faq-title" title={<span id="faq-title">{copy.faq.title} <em>{copy.faq.emphasis}</em></span>} items={copy.faq.items} eyebrow={copy.faq.label} />

        <section id="contato" className="contact section-pad" aria-labelledby="contact-title">
          <div className="wrap contact-grid">
            <div>
              <h2 id="contact-title" className="section-title">{copy.contact.title}<br /> <em>{copy.contact.emphasis}</em></h2>
              <p>{copy.contact.description}</p>
              <ContactAction copy={copy.contact} services={services} whatsapp={whatsapp} email={email} />
            </div>
            <div className="contact-placeholder" role="img" aria-label={copy.contact.placeholderLabel}>
              <span>{copy.contact.placeholder}</span>
            </div>
          </div>
        </section>
      </main>
      <BeamWordmarkFooter
        brand="Utopic"
        wordmark="utopic."
        company="Utopic"
        year={Number(new Intl.DateTimeFormat("en", { year: "numeric", timeZone: "America/Sao_Paulo" }).format())}
        background={palette.dark}
        ink={palette.white}
        muted={palette.muted}
        accent={palette.electric}
        wordTop="#3B72FF"
        wordFoot={palette.deep}
        fontSans="var(--font-sans)"
        wordWeight={700}
        credits={[]}
        socials={socials}
        columns={[
          { title: copy.footer.navigation, links: navItems.map(({ name, href }) => ({ label: name, href })) },
          { title: copy.footer.services, links: services.map(({ name, id }) => ({ label: name, href: `#${id}` })) },
        ]}
      />
    </>
  );
}
