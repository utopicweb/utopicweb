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

export function MobileNavigation({ items, labels, children }: Props) {
  const [expanded, setExpanded] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    const mobile = matchMedia(mobileViewport);
    function updateBackdrop() {
      if (mobile.matches) header.current?.toggleAttribute("data-scrolled", window.scrollY > 8);
    }

    updateBackdrop();
    window.addEventListener("scroll", updateBackdrop, { passive: true });
    window.addEventListener("resize", updateBackdrop);
    return () => {
      window.removeEventListener("scroll", updateBackdrop);
      window.removeEventListener("resize", updateBackdrop);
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
