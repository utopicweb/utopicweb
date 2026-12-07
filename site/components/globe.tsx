"use client";

import { useEffect, useRef } from "react";
import { palette } from "@/lib/brand";

const sphere: { angle: number; width: number; y: number }[] = [];

for (let row = 0; row < 29; row++) {
  const lat = ((row + 1) / 30 - 0.5) * Math.PI;
  const count = Math.max(4, Math.round(75 * Math.cos(lat)));

  for (let column = 0; column < count; column++) {
    sphere.push({
      angle: (column / count) * Math.PI * 2,
      width: Math.cos(lat),
      y: Math.sin(lat),
    });
  }
}

export function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const dimension = 400;
    const radius = 174;
    const inclination = -0.23;
    let visible = false;
    let request = 0;
    let last = 0;
    let rotation = 0;

    function draw(time: number) {
      if (!ctx) return;
      if (visible && !motion.matches && last) rotation += Math.min(time - last, 50) * 0.00032;
      last = time;
      ctx.clearRect(0, 0, dimension, dimension);
      ctx.beginPath();
      ctx.arc(200, 200, radius + 7, 0, 2 * Math.PI);
      ctx.strokeStyle = palette.electric;
      ctx.globalAlpha = 0.18;
      ctx.stroke();
      ctx.fillStyle = palette.electric;

      for (const point of sphere) {
        const longitude = point.angle + rotation;
        const x = point.width * Math.sin(longitude);
        const z = point.width * Math.cos(longitude);
        const y = point.y * Math.cos(inclination) - z * Math.sin(inclination);
        const depth = z * Math.cos(inclination) + point.y * Math.sin(inclination);
        if (depth < 0) continue;

        ctx.globalAlpha = 0.18 + 0.78 * depth;
        ctx.beginPath();
        ctx.arc(200 + x * radius, 200 + y * radius, 0.7 + 1.18 * depth, 0, 2 * Math.PI);
        ctx.fill();
      }
      if (visible && !motion.matches) request = requestAnimationFrame(draw);
    }

    function refresh() {
      cancelAnimationFrame(request);
      last = 0;
      if (!visible) return;
      draw(performance.now());
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(canvas);
    motion.addEventListener("change", refresh);
    refresh();

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", refresh);
      cancelAnimationFrame(request);
    };
  }, []);

  return <canvas ref={ref} className="globe" width={400} height={400} aria-hidden="true" />;
}
