"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, type CSSProperties } from "react";

import type { Dictionary } from "@/lib/i18n";
import { formatText } from "@/lib/language";

const technologies = ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"];

export function HeroProfile({ copy }: { copy: Dictionary["profile"] }) {
  const { slides } = copy;
  const [index, setIndex] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const [pointerWithin, setPointerWithin] = useState(false);

  function navigate(direction: -1 | 1) {
    const nextIndex = (index + direction + slides.length) % slides.length;
    const { title, description } = slides[nextIndex];
    setIndex(nextIndex);
    setAnnouncement(`${title}. ${description}`);
  }

  return (
    <aside className="hero-widgets" aria-label={copy.group}>
      <section
        className="hero-profile"
        aria-label={copy.label}
        aria-roledescription={copy.carousel}
        data-pointer-within={pointerWithin || undefined}
        onPointerEnter={(event) => {
          if (event.pointerType !== "touch") setPointerWithin(true);
        }}
        onPointerLeave={() => setPointerWithin(false)}
      >
        <div className="hero-profile-symbol">
          <Image src="/icon.png" width={80} height={80} alt="Utopic" unoptimized />
        </div>
        <div className="hero-profile-content">
          <div className="hero-profile-slides">
            {slides.map((slide, position) => (
              <div
                key={slide.title}
                className="hero-profile-slide"
                aria-hidden={position !== index}
                role="group"
                aria-roledescription={copy.slide}
                aria-label={formatText(copy.slidePosition, { position: position + 1, total: slides.length })}
              >
                <h2>{slide.title}</h2>
                <p>{slide.description}</p>
              </div>
            ))}
          </div>
          <div className="hero-profile-controls">
            <div className="hero-profile-progress" aria-hidden="true">
              <span
                key={index}
                style={{ "--slide-progress": (index + 1) / slides.length } as CSSProperties}
                onAnimationEnd={() => setIndex((current) => (current + 1) % slides.length)}
              />
            </div>
            <button type="button" aria-label={copy.previous} onClick={() => navigate(-1)}>
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <button type="button" aria-label={copy.next} onClick={() => navigate(1)}>
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
          <span className="sr-only" role="status">{announcement}</span>
        </div>
      </section>

      <section className="hero-technologies" aria-labelledby="hero-technologies-title">
        <h2 id="hero-technologies-title">{copy.technologies}</h2>
        <ul>
          {technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </section>
    </aside>
  );
}
