"use client";

import { useInView } from "framer-motion";
import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";

const poster = "/assets/portal-utopic.webp";
const motionQuery = "(prefers-reduced-motion: no-preference)";

function subscribeToMotion(onChange: () => void) {
  const query = matchMedia(motionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function ContactBackground({ videoSrc, alt }: { videoSrc?: string; alt: string }) {
  const layer = useRef<HTMLDivElement>(null);
  const inView = useInView(layer, { margin: "120px" });
  const allowsMotion = useSyncExternalStore(
    subscribeToMotion,
    () => matchMedia(motionQuery).matches,
    () => false,
  );
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <div ref={layer} className="contact-background">
      <Image src={poster} alt={alt} fill unoptimized loading="lazy" fetchPriority="low" />
      {videoSrc && allowsMotion && inView && !videoFailed && (
        <video
          src={videoSrc}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          onError={() => setVideoFailed(true)}
        />
      )}
    </div>
  );
}
