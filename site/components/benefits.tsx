"use client";

import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Clock, Globe, Laptop, MousePointer2, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { AnimatedSmoke } from "@/components/animated-smoke";

import type { Dictionary } from "@/lib/i18n";

export function Benefits({ copy }: { copy: Dictionary["benefits"] }) {
  const benefits = [
    { ...copy.credibility, icon: ShieldCheck },
    { ...copy.availability, icon: Clock },
    { ...copy.acquisition, icon: MousePointer2 },
    { ...copy.presence, icon: Globe },
  ];
  const section = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "start start"] });
  const notebookY = useTransform(scrollYProgress, [0, 0.9], [160, 0]);
  const notebookOpacity = useTransform(scrollYProgress, [0.06, 0.85], [0, 1]);
  const benefitsOpacity = useTransform(scrollYProgress, [0.28, 0.92], [0, 1]);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    const target = section.current;
    if (!hero || !target) return;

    const updateHeight = () => {
      target.style.setProperty("--benefits-hero-height", `${hero.getBoundingClientRect().height}px`);
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="benefits" ref={section} aria-labelledby="benefits-title">
      <AnimatedSmoke />
      <div className="benefits-inner">
        <header className="benefits-heading">
          <Laptop size={26} strokeWidth={1.5} aria-hidden="true" />
          <p className="eyebrow" data-text-reveal="copy">{copy.label}</p>
          <h2 id="benefits-title" className="section-title" data-text-reveal="title">{copy.title}<br /><em>{copy.emphasis}</em></h2>
        </header>

        <div className="benefits-stage">
          <div className="benefits-notebook-frame">
            <m.figure
              className="benefits-notebook"
              style={{ y: reducedMotion ? 0 : notebookY, opacity: reducedMotion ? 1 : notebookOpacity }}
            >
              <picture>
                <source
                  media="(max-width: 899px)"
                  srcSet="/beneficios/notebook-mobile-512.webp 512w, /beneficios/notebook-mobile-672.webp 672w, /beneficios/notebook-mobile.webp 768w"
                  sizes="(max-width: 639px) calc(100vw - 2.25rem), 39rem"
                />
                <Image
                  src="/beneficios/notebook.webp"
                  alt={copy.image}
                  width={1536}
                  height={1024}
                  unoptimized
                  loading="lazy"
                />
              </picture>
            </m.figure>
          </div>

          <m.ul className="benefits-list" style={{ opacity: reducedMotion ? 1 : benefitsOpacity }}>
            {benefits.map(({ name, icon: Icon, description }) => (
              <li className="benefits-card" key={name}>
                <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
                <h3 data-text-reveal="copy">{name}</h3>
                <p data-text-reveal="copy" data-text-delay="60">{description}</p>
              </li>
            ))}
          </m.ul>
        </div>
      </div>
    </section>
  );
}
