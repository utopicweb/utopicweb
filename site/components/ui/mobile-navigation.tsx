"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

import type { Dictionary } from "@/lib/i18n";

type Props = {
  items: { name: string; href: string }[];
  labels: Omit<Dictionary["nav"], "links">;
  children: ReactNode;
};

const mobileViewport = "(max-width: 899px)";
const darkSections = ".hero, .hero-marquee, .benefits, .features-section, .contact, .bwf";

export function MobileNavigation({ items, labels, children }: Props) {
  const [expanded, setExpanded] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    const mobile = matchMedia(mobileViewport);
    let frame: number | undefined;

    function updateContrast() {
      frame = undefined;
      const button = toggle.current;
      if (!mobile.matches || !button) return;
      const { top, height } = button.getBoundingClientRect();
      const section = document.elementFromPoint(window.innerWidth / 2, top + height / 2)?.closest("main > *, footer.bwf");
      if (section) button.toggleAttribute("data-light-surface", !section.matches(darkSections));
    }

    function scheduleContrast() {
      if (mobile.matches && frame === undefined) frame = requestAnimationFrame(updateContrast);
    }

    updateContrast();
    window.addEventListener("scroll", scheduleContrast, { passive: true });
    window.addEventListener("resize", scheduleContrast);
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleContrast);
      window.removeEventListener("resize", scheduleContrast);
    };
  }, []);

  useEffect(() => {
    if (!expanded) return;

    function closeOutside(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setExpanded(false);
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setExpanded(false);
      toggle.current?.focus();
    }

    const mobile = matchMedia(mobileViewport);
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (!event.matches) setExpanded(false);
    }

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    mobile.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
      mobile.removeEventListener("change", closeOnDesktop);
    };
  }, [expanded]);

  return (
    <header className="mobile-header" ref={header}>
      <button
        ref={toggle}
        type="button"
        className="mobile-menu-toggle"
        aria-label={expanded ? labels.collapse : labels.expand}
        aria-expanded={expanded}
        aria-controls={menuId}
        onClick={() => setExpanded(open => !open)}
      >
        {expanded ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
      </button>
      <nav id={menuId} className="mobile-menu" aria-label={labels.label} hidden={!expanded}>
        <a href="#inicio" className="nav-mark" aria-label={labels.homeLabel} onClick={() => setExpanded(false)}>
          utopic<span>.</span>
        </a>
        {items.map(({ name, href }) => (
          <a key={href} href={href} onClick={() => setExpanded(false)}>{name}</a>
        ))}
      </nav>
      {children}
    </header>
  );
}
