"use client";

import Image from "next/image";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { Dictionary } from "@/lib/i18n";
import { introSessionKey } from "@/lib/intro";
import styles from "./cinematic-intro.module.css";

const covers = ["sp-talentos", "silva-manutencao", "fcsk"];
const prefersReducedMotion = "(prefers-reduced-motion: reduce)";
const perspectiveStep = Math.PI * 40 / 180;
const millisecondsPerCover = 4350;

function playCarousel(carousel: HTMLDivElement) {
  const cards = Array.from(carousel.children) as HTMLElement[];
  const start = performance.now();
  let radius = 0;
  let frame = 0;

  function measure() {
    const width = Math.max(560, carousel.clientWidth);
    const cardWidth = width * .222;
    const gap = width * .009;
    radius = (cardWidth + gap) / (2 * Math.tan(perspectiveStep / 2));
    carousel.style.setProperty("--card-width", `${cardWidth}px`);
    carousel.style.setProperty("--card-radius", `${Math.max(4, width * .0065)}px`);
    carousel.style.setProperty("--carousel-perspective", `${width * .354}px`);
  }

  function render(time: number) {
    const offset = ((time - start) / millisecondsPerCover) % cards.length;
    cards.forEach((card, index) => {
      const relativeSlot = index - offset + cards.length / 2;
      const slot = (relativeSlot + cards.length) % cards.length - cards.length / 2;
      const visible = Math.abs(slot) < 1.92;
      card.style.visibility = visible ? "visible" : "hidden";
      if (!visible) return;

      const angle = slot * perspectiveStep;
      const x = radius * Math.sin(angle);
      const z = radius * (1 - Math.cos(angle));
      card.style.transform = `translate(-50%, -50%) translate3d(${x}px, 0, ${z}px) rotateY(${-angle}rad)`;
    });
    frame = requestAnimationFrame(render);
  }

  const resize = new ResizeObserver(measure);
  resize.observe(carousel);
  measure();
  render(start);
  return () => {
    resize.disconnect();
    cancelAnimationFrame(frame);
  };
}

function wait(milliseconds: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      signal.removeEventListener("abort", cancel);
      resolve();
    }, milliseconds);
    function cancel() {
      window.clearTimeout(timer);
      reject(signal.reason);
    }
    if (signal.aborted) cancel();
    else signal.addEventListener("abort", cancel, { once: true });
  });
}

async function decode(image: HTMLImageElement | null) {
  if (!image) return false;
  if (typeof image.decode !== "function") return image.complete && image.naturalWidth > 0;
  try {
    await image.decode();
    return true;
  } catch {
    return false;
  }
}

type IntroCopy = Dictionary["intro"];

function IntroSequence({ copy, onDone }: { copy: IntroCopy; onDone: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const skip = useRef<HTMLButtonElement>(null);
  const reel = useRef<HTMLDivElement>(null);
  const carousel = useRef<HTMLDivElement>(null);
  const device = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const status = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const overlay = dialog.current;
    const skipButton = skip.current;
    const gallery = carousel.current;
    const reelLayer = reel.current;
    const camera = device.current;
    const deviceScreen = screen.current;
    const reduced = matchMedia(prefersReducedMotion);

    if (!overlay || !skipButton || !gallery || !reelLayer || !camera || !deviceScreen ||
        reduced.matches || !overlay.showModal || !overlay.animate || !("ResizeObserver" in window)) {
      delete root.dataset.utopicIntro;
      onDone();
      return;
    }

    overlay.dataset.phase = "preparing";
    overlay.showModal();
    root.dataset.utopicIntro = "running";
    try { sessionStorage.setItem(introSessionKey, "1"); } catch {}

    const stage = overlay;
    const signalController = new AbortController();
    const { signal } = signalController;
    const animations: Animation[] = [];
    let stopCarousel: (() => void) | undefined;
    let closing = false;
    let mounted = true;

    function complete() {
      if (!mounted) return;
      stage.close();
      delete root.dataset.utopicIntro;
      onDone();
    }

    function exit(mode: "curtain" | "fade" | "immediate" = "fade") {
      if (closing) {
        if (mode === "immediate") complete();
        return;
      }
      closing = true;
      signalController.abort();
      stage.dataset.exiting = "true";
      if (mode === "immediate") {
        complete();
        return;
      }
      if (mode === "curtain") {
        const timing = { duration: 900, easing: "cubic-bezier(.66, 0, .24, 1)", fill: "forwards" } as const;
        const curtain = stage.animate({ transform: ["translateY(0)", "translateY(-100%)"] }, timing);
        animations.push(curtain);
        const portrait = document.querySelector(".hero-portrait");
        if (portrait) {
          animations.push(portrait.animate({
            transform: ["scale(1.035)", "scale(1)"],
            transformOrigin: ["50% 0%", "50% 0%"],
          }, timing));
        }
        const title = document.getElementById("hero-title");
        if (title) animations.push(title.animate({ filter: ["blur(4px)", "blur(0px)"], opacity: [0, 1] }, timing));
        const controls = document.querySelectorAll(".floating-header, .mobile-header, .hero > .language-switcher, .hero-main .action-row");
        controls.forEach(control => animations.push(control.animate({ opacity: [0, 1] }, timing)));
        root.dataset.utopicIntro = "revealing";
        void curtain.finished.then(complete, () => {});
        return;
      }
      delete root.dataset.utopicIntro;
      const fade = stage.animate({ opacity: [1, 0] }, { duration: 620, easing: "ease-in-out", fill: "forwards" });
      animations.push(fade);
      void fade.finished.then(complete, () => {});
    }

    function dismiss() {
      exit();
    }

    function cancel(event: Event) {
      event.preventDefault();
      dismiss();
    }

    function checkReducedMotion() {
      if (reduced.matches) exit("immediate");
    }

    let stageWidth = 0;
    let stageHeight = 0;
    let screenWidth = 0;
    let screenHeight = 0;
    const mobileViewport = matchMedia("(max-width: 899px)");

    function updateZoom() {
      if (!camera || !stageWidth || !stageHeight || !screenWidth || !screenHeight) return;
      const scale = Math.max(stageWidth / screenWidth, stageHeight / screenHeight);
      const overscan = mobileViewport.matches ? 1.16 : 1.035;
      camera.style.setProperty("--screen-zoom", String(scale * overscan));
    }

    const resize = new ResizeObserver(entries => {
      for (const entry of entries) {
        if (entry.target === stage) {
          stageWidth = entry.contentRect.width;
          stageHeight = entry.contentRect.height;
        } else if (entry.target === deviceScreen) {
          screenWidth = entry.contentRect.width;
          screenHeight = entry.contentRect.height;
        }
      }
      updateZoom();
    });
    resize.observe(stage);
    resize.observe(deviceScreen);
    skipButton.addEventListener("click", dismiss);
    stage.addEventListener("cancel", cancel);
    reduced.addEventListener("change", checkReducedMotion);

    const criticalMedia = Promise.allSettled([
      document.fonts.ready,
      decode(document.querySelector<HTMLImageElement>(".hero-image")),
      decode(stage.querySelector<HTMLImageElement>("[data-intro-logo]")),
    ]);

    async function run(gallery: HTMLDivElement, camera: HTMLDivElement, reelLayer: HTMLDivElement) {
      const media = Array.from(stage.querySelectorAll<HTMLImageElement>("[data-intro-stage-image]"));
      const uniqueMedia = [...new Map(media.map(image => [image.currentSrc || image.src, image])).values()];
      const decoded = await Promise.race([
        Promise.all(uniqueMedia.map(decode)).then(results => results.every(Boolean)),
        wait(1600, signal).then(() => false),
      ]);
      if (!decoded) {
        exit();
        return;
      }
      stopCarousel = playCarousel(gallery);
      stage.dataset.phase = "carousel";
      await wait(1720, signal);

      stage.dataset.phase = "device";
      const rise = camera.animate([
        { transform: "translate3d(0, 100dvh, 0)" },
        { transform: "translate3d(0, 0, 0)" },
      ], { duration: 1100, easing: "cubic-bezier(.2, .76, .24, 1)", fill: "both" });
      animations.push(rise);
      await rise.finished;
      await wait(120, signal);

      updateZoom();
      stage.dataset.phase = "zoom";
      const zoom = camera.animate([
        { transform: "scale(1)" },
        { transform: "scale(var(--screen-zoom))" },
      ], { duration: 1360, easing: "cubic-bezier(.54, .03, .27, 1)", fill: "both" });
      const pushReel = reelLayer.animate({
        transform: ["scale(1)", "scale(1.12)"],
      }, { duration: 1360, easing: "cubic-bezier(.54, .03, .27, 1)", fill: "both" });
      animations.push(zoom, pushReel);
      await zoom.finished;
      if (signal.aborted) return;

      stage.dataset.phase = "loading";
      stopCarousel?.();
      if (status.current) status.current.textContent = copy.loading;
      await Promise.all([wait(680, signal), Promise.race([criticalMedia, wait(3600, signal)])]);
      exit("curtain");
    }

    void run(gallery, camera, reelLayer).catch(() => {
      if (!signal.aborted) exit();
    });

    return () => {
      mounted = false;
      signalController.abort();
      stopCarousel?.();
      resize.disconnect();
      animations.forEach(animation => animation.cancel());
      skipButton.removeEventListener("click", dismiss);
      stage.removeEventListener("cancel", cancel);
      reduced.removeEventListener("change", checkReducedMotion);
      stage.close();
      delete root.dataset.utopicIntro;
    };
  }, [copy.loading, onDone]);

  return (
    <dialog ref={dialog} className={styles.intro} aria-label={copy.label} data-cinematic-intro>
      <div ref={reel} className={styles.reel} aria-hidden="true">
        <div ref={carousel} className={styles.carousel}>
          {[...covers, ...covers].map((project, index) => (
            <div className={styles.card} key={`${project}-${index}`}>
              <picture>
                <source media="(max-width: 899px)" srcSet={`/intro/${project}-mobile.webp`} />
                <Image src={`/intro/${project}.webp`} alt="" fill unoptimized loading="eager" data-intro-stage-image />
              </picture>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.deviceAnchor} aria-hidden="true">
        <div ref={device} className={styles.device}>
          <picture>
            <source media="(max-width: 899px)" srcSet="/intro/smartphone.webp" width={887} height={1774} />
            <Image src="/intro/notebook.webp" alt="" width={1684} height={934} unoptimized loading="eager" data-intro-stage-image />
          </picture>
          <div ref={screen} className={styles.screen} data-intro-screen />
        </div>
      </div>
      <div className={styles.loader} aria-hidden="true" data-intro-loader>
        <Image src="/icon.png" alt="" width={156} height={156} unoptimized loading="eager" className={styles.logo} data-intro-logo />
        <div className={styles.progress} />
      </div>
      <span ref={status} className="sr-only" role="status" />
      <button ref={skip} type="button" className={styles.skip}>{copy.skip}</button>
    </dialog>
  );
}

export function CinematicIntro({ copy }: { copy: IntroCopy }) {
  const [playing, setPlaying] = useState(false);
  const onDone = useCallback(() => setPlaying(false), []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    if (root.dataset.utopicIntro !== "pending") return;
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const reloading = navigation?.type === "reload";
    if (matchMedia(prefersReducedMotion).matches || (!reloading && (location.hash || window.scrollY > 16))) {
      delete root.dataset.utopicIntro;
      return;
    }
    setPlaying(true);
  }, []);

  return playing ? <IntroSequence copy={copy} onDone={onDone} /> : null;
}
