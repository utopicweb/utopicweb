"use client";

import { useEffect } from "react";

const entrance = "cubic-bezier(.16, 1, .3, 1)";
const easeOut = "cubic-bezier(.23, 1, .32, 1)";
const selector = "[data-text-reveal]";
const observers = {
  standard: { threshold: .08, rootMargin: "0px 0px -25px 0px" },
  pricing: { threshold: .15, rootMargin: "0px 0px -12% 0px" },
  service: { threshold: .12, rootMargin: "0px 0px -30px 0px" },
  faq: { threshold: .12, rootMargin: "0px 0px -10% 0px" },
  question: { threshold: .12, rootMargin: "0px 0px -20px 0px" },
} satisfies Record<string, IntersectionObserverInit>;

type ObserverPreset = keyof typeof observers;

function revealCharacters(target: HTMLElement, delay: number) {
  const layer = document.createElement("span");
  layer.className = "text-reveal-layer";
  layer.setAttribute("aria-hidden", "true");
  const bounds = target.getBoundingClientRect();
  const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const parts: { glyph: HTMLElement; delay: number }[] = [];
  const lineIndices = new Map<number, number>();

  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    const parent = node.parentElement;
    if (!parent || parent.closest('[aria-hidden="true"]')) continue;
    const style = getComputedStyle(parent);
    const line = Number(parent.closest<HTMLElement>("[data-text-line]")?.dataset.textLine ?? 0);

    for (const word of node.data.matchAll(/\S+/gu)) {
      let offset = word.index;
      for (const text of Array.from(word[0])) {
        range.setStart(node, offset);
        offset += text.length;
        range.setEnd(node, offset);
        const rect = range.getBoundingClientRect();
        if (!rect.width || !rect.height) continue;

        const mask = document.createElement("span");
        mask.className = "text-reveal-part text-reveal-mask";
        mask.style.left = `${rect.left - bounds.left - target.clientLeft}px`;
        mask.style.top = `${rect.top - bounds.top - target.clientTop}px`;
        mask.style.width = `${rect.width}px`;
        mask.style.height = `${rect.height}px`;

        const glyph = document.createElement("span");
        glyph.textContent = text;
        Object.assign(glyph.style, {
          color: style.color,
          fontFamily: style.fontFamily,
          fontStyle: style.fontStyle,
          fontWeight: style.fontWeight,
          fontSize: style.fontSize,
          fontKerning: style.fontKerning,
          fontFeatureSettings: style.fontFeatureSettings,
          fontVariationSettings: style.fontVariationSettings,
          letterSpacing: style.letterSpacing,
          lineHeight: `${rect.height}px`,
          textTransform: style.textTransform,
        });
        mask.append(glyph);
        layer.append(mask);

        const index = lineIndices.get(line) ?? 0;
        lineIndices.set(line, index + 1);
        parts.push({ glyph, delay: delay + index * 18 + line * 120 });
      }
    }
  }

  if (!parts.length) return { animations: [], layer };
  target.dataset.textState = "split";
  target.append(layer);
  const animations: Animation[] = [];
  for (const { glyph, delay: animationDelay } of parts) {
    animations.push(
      glyph.animate({ transform: ["translate3d(0,115%,0) rotate(2deg)", "none"] }, {
        delay: animationDelay, fill: "both", duration: 800, easing: entrance,
      }),
      glyph.animate({ opacity: [0, 1] }, {
        delay: animationDelay, fill: "both", duration: 420, easing: "ease",
      }),
    );
  }
  return { animations, layer };
}

function revealBlock(target: HTMLElement, effect: string, delay: number) {
  const withDelay = { delay, fill: "both" } as const;
  if (effect === "blur") {
    return [target.animate({ filter: ["blur(5px)", "blur(0px)"], opacity: [0, 1] }, {
      ...withDelay, duration: 700, easing: easeOut,
    })];
  }
  const hero = effect === "hero-copy";
  const animations = [
    target.animate({ transform: [`translate3d(0,${hero ? 18 : 24}px,0)`, "none"] }, {
      ...withDelay, duration: hero ? 750 : 850, easing: hero ? easeOut : entrance,
    }),
    target.animate({ opacity: [0, 1] }, { ...withDelay, duration: hero ? 650 : 700, easing: hero ? "ease-out" : "ease" }),
  ];
  if (effect === "title") {
    animations.push(target.animate({ filter: ["blur(3px)", "none"] }, { ...withDelay, duration: 700, easing: "ease" }));
  }
  return animations;
}

export function TextReveals() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches || !("IntersectionObserver" in window) || !Element.prototype.animate) return;

    const registered = new WeakSet<HTMLElement>();
    const pending = new Set<HTMLElement>();
    const active = new Map<HTMLElement, () => void>();
    const triggers = new Map<ObserverPreset, IntersectionObserver>();
    const groups = new WeakMap<HTMLElement, Set<HTMLElement>>();
    let introObserver: MutationObserver | undefined;
    let stopped = false;

    function reveal(target: HTMLElement) {
      if (!pending.delete(target)) return;
      const effect = target.dataset.textReveal ?? "copy";
      const delay = Number(target.dataset.textDelay ?? 0);
      delete target.dataset.textState;
      const split = effect === "characters" ? revealCharacters(target, delay) : null;
      const animations = split?.animations ?? revealBlock(target, effect, delay);
      const finish = () => {
        if (!active.delete(target)) return;
        split?.layer.remove();
        delete target.dataset.textState;
        animations.forEach(animation => animation.cancel());
      };
      active.set(target, finish);
      void Promise.allSettled(animations.map(animation => animation.finished)).then(finish);
    }

    function register(target: HTMLElement) {
      if (registered.has(target)) return;
      registered.add(target);
      pending.add(target);
      target.dataset.textState = "waiting";
      const group = target.dataset.textObserver ? null : target.closest<HTMLElement>("[data-text-trigger]");
      const anchor = group?.querySelector<HTMLElement>("[data-text-anchor]") ?? group ?? target;
      const preset = (group?.dataset.textTrigger ?? target.dataset.textObserver ?? "standard") as ObserverPreset;
      if (group) {
        const members = groups.get(anchor) ?? new Set<HTMLElement>();
        members.add(target);
        groups.set(anchor, members);
      }
      let observer = triggers.get(preset);
      if (!observer) {
        observer = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const element = entry.target as HTMLElement;
            observer?.unobserve(element);
            const members = groups.get(element);
            if (members) {
              members.forEach(reveal);
              groups.delete(element);
            } else reveal(element);
          }
        }, observers[preset]);
        triggers.set(preset, observer);
      }
      observer.observe(anchor);
    }

    const mutations = new MutationObserver(records => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (!(node instanceof HTMLElement) || node.classList.contains("text-reveal-layer")) continue;
          if (node.matches(selector)) register(node);
          node.querySelectorAll<HTMLElement>(selector).forEach(register);
        }
        for (const node of record.removedNodes) {
          if (!(node instanceof HTMLElement)) continue;
          const discard = (target: HTMLElement) => {
            if (target.isConnected) return;
            pending.delete(target);
            triggers.forEach(observer => observer.unobserve(target));
            active.get(target)?.();
          };
          if (node.matches(selector)) discard(node);
          node.querySelectorAll<HTMLElement>(selector).forEach(discard);
        }
      }
    });

    // Complete reveals when reading through a focused control or resizing an active text layer.
    function showFocusedText(event: FocusEvent) {
      if (!(event.target instanceof HTMLElement)) return;
      event.target.querySelectorAll<HTMLElement>(selector).forEach(target => {
        pending.delete(target);
        delete target.dataset.textState;
        active.get(target)?.();
      });
    }
    function clearSplitLayers() {
      for (const [target, finish] of active) {
        if (target.dataset.textState === "split") finish();
      }
    }
    function stop() {
      stopped = true;
      introObserver?.disconnect();
      mutations.disconnect();
      triggers.forEach(observer => observer.disconnect());
      pending.forEach(target => delete target.dataset.textState);
      pending.clear();
      active.forEach(finish => finish());
      document.removeEventListener("focusin", showFocusedText);
      window.removeEventListener("resize", clearSplitLayers);
    }
    function onPreferenceChange() {
      if (reduce.matches) stop();
    }

    const root = document.documentElement;
    const introIsBlocking = () => root.hasAttribute("data-utopic-intro") && root.dataset.utopicIntro !== "revealing";
    function start() {
      if (stopped || reduce.matches || introIsBlocking()) return;
      introObserver?.disconnect();
      document.querySelectorAll<HTMLElement>(selector).forEach(register);
      mutations.observe(document.body, { childList: true, subtree: true });
      document.addEventListener("focusin", showFocusedText);
      window.addEventListener("resize", clearSplitLayers);
    }

    void document.fonts.ready.then(() => {
      if (stopped || reduce.matches) return;
      if (introIsBlocking()) {
        introObserver = new MutationObserver(start);
        introObserver.observe(root, { attributeFilter: ["data-utopic-intro"] });
      }
      start();
    });
    reduce.addEventListener("change", onPreferenceChange);
    return () => {
      reduce.removeEventListener("change", onPreferenceChange);
      stop();
    };
  }, []);

  return null;
}
