"use client";

import * as React from "react";
import { motion, useScroll, useMotionValueEvent, useReducedMotion, type Variants } from "framer-motion";
import { Menu } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";

const EXPAND_SCROLL_THRESHOLD = 80;

const containerVariants: Variants = {
  expanded: {
    y: 0,
    opacity: 1,
    width: "auto",
    transition: {
      y: { type: "spring", damping: 18, stiffness: 250 },
      opacity: { duration: 0.3 },
      type: "spring",
      damping: 20,
      stiffness: 300,
      staggerChildren: 0.07,
      delayChildren: 0.2,
    },
  },
  collapsed: {
    y: 0,
    opacity: 1,
    width: "3rem",
    transition: {
      type: "spring",
      damping: 20,
      stiffness: 300,
      when: "afterChildren",
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

const logoVariants: Variants = {
  expanded: { opacity: 1, x: 0, rotate: 0, transition: { type: "spring", damping: 15 } },
  collapsed: { opacity: 0, x: -25, rotate: -180, transition: { duration: 0.3 } },
};

const itemVariants: Variants = {
  expanded: { opacity: 1, x: 0, scale: 1, transition: { type: "spring", damping: 15 } },
  collapsed: { opacity: 0, x: -20, scale: 0.95, transition: { duration: 0.2 } },
};

const collapsedIconVariants: Variants = {
    expanded: { opacity: 0, scale: 0.8, transition: { duration: 0.2 } },
    collapsed: { 
      opacity: 1, 
      scale: 1,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 300,
        delay: 0.15,
      }
    },
}

export function AnimatedNavFramer({ items, labels }: {
  items: { name: string; href: string }[];
  labels: Omit<Dictionary["nav"], "links">;
}) {
  const [isExpanded, setExpanded] = React.useState(true);
  const reduced = useReducedMotion();
  const content = React.useRef<HTMLDivElement>(null);
  const openOnNextRender = React.useRef(false);
  const state = isExpanded ? "expanded" : "collapsed";

  React.useEffect(() => {
    if (isExpanded && openOnNextRender.current) {
      openOnNextRender.current = false;
      content.current?.querySelector<HTMLAnchorElement>("#nav-links a")?.focus();
    }
  }, [isExpanded]);
  
  const { scrollY } = useScroll();
  const lastScrollY = React.useRef(0);
  const scrollPositionOnCollapse = React.useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY.current;
    
    const activeElement = document.activeElement;
    const hasKeyboardFocus = activeElement?.matches(":focus-visible") && content.current?.contains(activeElement);

    if (isExpanded && !hasKeyboardFocus && latest > previous && latest > 150) {
      setExpanded(false);
      scrollPositionOnCollapse.current = latest; 
    } 
    else if (!isExpanded && latest < previous && (scrollPositionOnCollapse.current - latest > EXPAND_SCROLL_THRESHOLD)) {
      setExpanded(true);
    }
    
    lastScrollY.current = latest;
  });

  return (
    <header className="floating-header">
      <motion.nav
        aria-label={labels.label}
        initial={false}
        animate={state}
        variants={reduced ? { expanded: { width: "auto" }, collapsed: { width: "3rem" } } : containerVariants}
        transition={reduced ? { duration: 0 } : undefined}
        whileHover={!isExpanded && !reduced ? { scale: 1.1 } : undefined}
        whileTap={!isExpanded && !reduced ? { scale: 0.95 } : undefined}
        className="floating-nav"
      >
        <div className="floating-nav-content" ref={content} inert={!isExpanded}>
          <motion.a href="#inicio" className="nav-mark" aria-label={labels.homeLabel} variants={reduced ? undefined : logoVariants}>
            utopic<span>.</span>
          </motion.a>
          <div id="nav-links" className="nav-links">
            {items.map((item) => (
              <motion.a key={item.name} href={item.href} variants={reduced ? undefined : itemVariants}>
                {item.name}
              </motion.a>
            ))}
          </div>
        </div>
        <motion.button
          type="button"
          className="nav-toggle"
          aria-label={labels.expand}
          aria-expanded={isExpanded}
          aria-controls="nav-links"
          inert={isExpanded}
          variants={reduced ? undefined : collapsedIconVariants}
          style={reduced ? { opacity: isExpanded ? 0 : 1 } : undefined}
          onClick={(event) => {
            openOnNextRender.current = event.detail === 0;
            setExpanded(true);
          }}
        >
          <Menu size={21} aria-hidden="true" />
        </motion.button>
      </motion.nav>
    </header>
  );
}
