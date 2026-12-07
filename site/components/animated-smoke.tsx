"use client";

import { useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export function AnimatedSmoke({ className }: { className?: string }) {
  const layer = useRef<HTMLDivElement>(null);
  const inView = useInView(layer);

  return (
    <div ref={layer} className={cn("animated-smoke", className)} aria-hidden="true" data-smoke-active={inView || undefined}>
      <Image
        className="animated-smoke-image"
        src="/beneficios/background.webp"
        alt=""
        fill
        unoptimized
        loading={className === "hero-smoke" ? "eager" : "lazy"}
        fetchPriority="low"
      />
    </div>
  );
}
