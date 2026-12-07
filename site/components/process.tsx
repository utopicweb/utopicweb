"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

import type { Dictionary } from "@/lib/i18n";
import { formatText } from "@/lib/language";

const stepImages = [
  { src: "/processo/metodologia.webp", width: 1672, height: 941 },
  { src: "/processo/identidadevisual.webp", width: 1671, height: 941 },
  { src: "/processo/sitemap.webp", width: 1672, height: 941 },
  { src: "/processo/wireframe.webp", width: 1672, height: 941 },
  { src: "/processo/organizacao.webp", width: 1670, height: 942 },
  { src: "/processo/desenvolvimento.webp", width: 1670, height: 941 },
  { src: "/processo/seo.webp", width: 1671, height: 941 },
];

export function Process({ copy }: { copy: Dictionary["process"] }) {
  const { steps } = copy;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const step = steps[selectedIndex];
  const image = stepImages[selectedIndex];
  const transition = { duration: useReducedMotion() ? 0 : 0.4 };

  return (
    <section id="processo" className="process section-pad" aria-labelledby="process-title">
      <div className="wrap process-grid">
        <div className="process-intro">
          <p className="eyebrow" data-text-reveal="copy">{copy.label}</p>
          <h2 id="process-title" className="section-title" data-text-reveal="title">{copy.title}<br /> <em>{copy.emphasis}</em></h2>
          <div id="process-panel" aria-live="polite" aria-atomic="true">
            <AnimatePresence initial={false}>
              <motion.div
                key={step.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={transition}
              >
                {image ? (
                  <div className="process-media">
                    <Image src={image.src} alt={step.name} width={image.width} height={image.height} loading="lazy" sizes="(max-width: 899px) 90vw, 50vw" />
                  </div>
                ) : (
                  <div className="process-media process-placeholder">
                    <span>{formatText(copy.photoPending, { step: step.name })}</span>
                  </div>
                )}
                <div className="process-detail">
                  <h3 data-text-reveal="copy">{step.name}. {step.detailTitle}</h3>
                  <p data-text-reveal="copy" data-text-delay="60">{step.detail}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <ol className="process-list">
          {steps.map(({ name, description }, index) => {
            const selected = index === selectedIndex;
            const descriptionId = `process-step-description-${index}`;

            return (
              <li key={name}>
                <button
                  type="button"
                  aria-label={name}
                  aria-describedby={descriptionId}
                  aria-pressed={selected}
                  aria-controls="process-panel"
                  onClick={() => setSelectedIndex(index)}
                >
                  <span className="process-step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="process-step-title" data-text-reveal="copy">{name}</span>
                    <motion.span
                      id={descriptionId}
                      className="process-step-description"
                      initial={false}
                      animate={{ opacity: selected ? 1 : 0.45, filter: selected ? "blur(0px)" : "blur(1.5px)" }}
                      transition={transition}
                    >
                      {description}
                    </motion.span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
