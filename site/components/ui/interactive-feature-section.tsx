"use client";

import { useState, type PointerEvent } from "react";
import { motion, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { palette } from "@/lib/brand";

import type { Dictionary } from "@/lib/i18n";

export function FeaturesSection({ copy }: { copy: Dictionary["features"] }) {
  const features = copy.items;
  const [activeSection, setActiveSection] = useState(0);
  const reduced = useReducedMotion();
  const spring = { damping: 25, stiffness: 120 };
  const mouseXSpring = useSpring(0.5, spring);
  const mouseYSpring = useSpring(0.5, spring);
  const gradientX = useTransform(mouseXSpring, [0, 1], ["0%", "100%"]);
  const gradientY = useTransform(mouseYSpring, [0, 1], ["0%", "100%"]);
  const active = features[activeSection];

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseXSpring.set((event.clientX - rect.left) / rect.width);
    mouseYSpring.set((event.clientY - rect.top) / rect.height);
  }

  return (
    <section className="features-section" aria-labelledby="features-title">
      <div className="wrap">
        <h2 id="features-title" className="eyebrow" data-text-reveal="copy">{copy.label}</h2>
        <div
          className="features-stage"
          onPointerMove={handlePointerMove}
          onPointerLeave={() => { mouseXSpring.set(0.5); mouseYSpring.set(0.5); }}
        >
          <motion.div
            className="features-glow"
            aria-hidden="true"
            style={{
              left: gradientX,
              top: gradientY,
              background: `radial-gradient(circle, ${palette.electric}, transparent 63%)`,
            }}
          />
          <div className="features-grid" id="diferencial-ativo" aria-live="polite" aria-atomic="true">
            <div className="features-line" aria-hidden="true" />
            <motion.div
              key={active.label}
              className="features-detail"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduced ? 0 : 0.3 }}
            >
              <h3 data-text-reveal="title">{active.title}</h3>
              <p data-text-reveal="copy" data-text-delay="60">{active.description}</p>
            </motion.div>
          </div>
          <div className="features-controls" role="group" aria-label={copy.select}>
            {features.map((feature, index) => (
              <button
                key={feature.label}
                type="button"
                aria-controls="diferencial-ativo"
                aria-pressed={index === activeSection}
                onClick={() => setActiveSection(index)}
              >
                <span className="features-dots" aria-hidden="true" />
                {feature.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
