"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Clock, Globe, Laptop, MousePointer2, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { AnimatedSmoke } from "@/components/animated-smoke";

import type { Dictionary } from "@/lib/i18n";

export function Benefits({ copy }: { copy: Dictionary["benefits"] }) {
  const benefits = [
    { side: "left", items: [{ ...copy.credibility, icon: ShieldCheck }, { ...copy.availability, icon: Clock }] },
    { side: "right", items: [{ ...copy.acquisition, icon: MousePointer2 }, { ...copy.presence, icon: Globe }] },
  ];
  const section = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "start start"] });
  const notebookY = useTransform(scrollYProgress, [0, 0.9], [160, 0]);
  const notebookOpacity = useTransform(scrollYProgress, [0.06, 0.85], [0, 1]);
  const benefitsOpacity = useTransform(scrollYProgress, [0.28, 0.92], [0, 1]);
  const guidesOpacity = useTransform(scrollYProgress, [0.23, 0.95], [0, 1]);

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
          <p className="eyebrow">{copy.label}</p>
          <h2 id="benefits-title" className="section-title">{copy.title}<br /><em>{copy.emphasis}</em></h2>
        </header>

        <div className="benefits-stage">
          <motion.div
            className="benefits-guides"
            aria-hidden="true"
            style={{ opacity: reducedMotion ? 1 : guidesOpacity }}
          >
            <div className="benefits-guides-center"><span /><span /></div>
          </motion.div>

          <motion.figure
            className="benefits-notebook"
            style={{ y: reducedMotion ? 0 : notebookY, opacity: reducedMotion ? 1 : notebookOpacity }}
          >
            <Image
              src="/beneficios/notebook.png"
              alt={copy.image}
              width={1536}
              height={1024}
              unoptimized
            />
          </motion.figure>

          {benefits.map(({ side, items }) => (
            <motion.ul
              key={side}
              className={`benefits-list benefits-list-${side}`}
              style={{ opacity: reducedMotion ? 1 : benefitsOpacity }}
            >
              {items.map(({ name, icon: Icon, description }) => (
                <li key={name}>
                  <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                  <h3>{name}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </motion.ul>
          ))}
        </div>
      </div>
    </section>
  );
}
