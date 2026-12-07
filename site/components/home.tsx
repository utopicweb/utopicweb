import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { Fragment } from "react";
import { AnimatedSmoke } from "@/components/animated-smoke";
import { Benefits } from "@/components/benefits";
import { CinematicIntro } from "@/components/cinematic-intro";
import { ContactAction } from "@/components/contact-action";
import { ContactBackground } from "@/components/contact-background";
import { Globe } from "@/components/globe";
import { HeroProfile } from "@/components/hero-profile";
import { LanguagePreference, LanguageSwitcher } from "@/components/language-switcher";
import { Portfolio } from "@/components/portfolio";
import { Process } from "@/components/process";
import { TextReveals } from "@/components/text-reveals";
import { ActionLink } from "@/components/ui/action-link";
import { AnimatedNavFramer } from "@/components/ui/animated-nav-framer";
import BeamWordmarkFooter, { type FooterSocial } from "@/components/ui/beam-wordmark-footer";
import Faq from "@/components/ui/faq";
import { FeaturesSection } from "@/components/ui/interactive-feature-section";
import { MobileNavigation } from "@/components/ui/mobile-navigation";
import { MotionProvider } from "@/components/ui/motion-provider";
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
  const marqueeParts = copy.marquee.split("✳").slice(0, -1);
  const portalVideo = "/assets/portal-utopic.mp4";
  const hasPortalVideo = existsSync(join(process.cwd(), "public", portalVideo));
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
    <MotionProvider>
    <>
      <CinematicIntro copy={copy.intro} />
      <LanguagePreference language={language} />
      <TextReveals />
      <a className="skip-link" href="#inicio">{copy.skipLink}</a>
      <AnimatedNavFramer items={navItems} labels={copy.nav} />
      <MobileNavigation items={navItems} labels={copy.nav}>
        <LanguageSwitcher language={language} label={copy.languageSelector} />
      </MobileNavigation>
      <main>
        <section id="inicio" className="hero" aria-labelledby="hero-title">
          <LanguageSwitcher language={language} label={copy.languageSelector} />
          <div className="hero-inner">
            <div className="hero-main" data-text-trigger="standard">
              <h1 id="hero-title">{copy.hero.title}<br className="wide-break" /> <em>{copy.hero.emphasis}</em></h1>
              <p className="hero-description" data-text-reveal="hero-copy" data-text-delay="290">{copy.hero.description}</p>
              <div className="action-row">
                <ActionLink href="#contato">{copy.contact.quote}</ActionLink>
                <ActionLink href="#projetos" tone="outline">{copy.hero.projects}</ActionLink>
              </div>
              <p className="hero-availability"><span aria-hidden="true" />{copy.hero.availability}</p>
            </div>
            <div className="hero-portrait">
              <Image
                className="hero-image"
                src="/hero.webp"
                alt=""
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 899px) 280vw, 100vw"
              />
              <AnimatedSmoke className="hero-smoke" />
            </div>
            <div className="hero-secondary" data-text-trigger="standard">
              <p className="hero-note-title" data-text-reveal="characters">{copy.hero.secondaryTitle}<br /><em data-text-line="1">{copy.hero.secondaryEmphasis}</em></p>
              <p data-text-reveal="hero-copy" data-text-delay="290">{copy.hero.secondaryLine}<br className="hero-secondary-break" /> {copy.hero.secondaryContinuation}</p>
            </div>
            <HeroProfile copy={copy.profile} />
          </div>
        </section>

        <div className="hero-marquee">
          <div className="hero-marquee-track">
            {Array.from({ length: 12 }, (_, index) => (
              <span key={index} aria-hidden={index > 0 || undefined}>
                <span className="hero-marquee-desktop">{copy.marquee}</span>
                <span className="hero-marquee-mobile">
                  {marqueeParts.map(part => (
                    <Fragment key={part}>
                      {part}
                      <svg className="hero-marquee-star" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                        <path d="M12 1.5v21M1.5 12h21M4.58 4.58l14.84 14.84m0-14.84L4.58 19.42" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                      </svg>
                    </Fragment>
                  ))}
                </span>
              </span>
            ))}
          </div>
        </div>

        <section className="value section-pad" aria-labelledby="value-title">
          <div className="value-grid">
            <Globe />
            <div className="value-title">
              <h2 id="value-title" className="section-title" data-text-reveal="title">
                <span>{copy.value.firstLine}<br className="value-mobile-break" />{" "}{copy.value.secondLine}</span><br className="value-english-break" />{" "}
                <span>{copy.value.lead}<br className="value-mobile-break value-portuguese-break" /> <em>{copy.value.emphasis}</em></span>
              </h2>
            </div>
            <div className="value-copy">
              <p data-text-reveal="copy" data-text-delay="60">{copy.value.description}</p>
              <ActionLink href="#contato">{copy.contact.quote}</ActionLink>
            </div>
          </div>
        </section>

        <Benefits copy={copy.benefits} />
        <Portfolio copy={copy.portfolio} />
        <Process copy={copy.process} />
        <FeaturesSection copy={copy.features} />
        <Pricing6 copy={copy.pricing} quote={copy.contact.quote} />
        <Faq id="faq" aria-labelledby="faq-title" title={<span id="faq-title">{copy.faq.title}<br /> <em>{copy.faq.emphasis}</em></span>} items={copy.faq.items} eyebrow={copy.faq.label} />

        <section id="contato" className="contact section-pad" aria-labelledby="contact-title">
          <ContactBackground videoSrc={hasPortalVideo ? portalVideo : undefined} alt={copy.contact.portalImage} />
          <div className="wrap contact-grid">
            <div className="contact-copy">
              <h2 id="contact-title" className="section-title" data-text-reveal="title">{copy.contact.title}<br /> <em>{copy.contact.emphasis}</em></h2>
              <p data-text-reveal="copy" data-text-delay="60">{copy.contact.description}</p>
              <ContactAction copy={copy.contact} services={services} whatsapp={whatsapp} email={email} />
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
    </MotionProvider>
  );
}
