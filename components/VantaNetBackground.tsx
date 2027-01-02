"use client";

import { useEffect, useRef } from "react";
import type { VantaEffectInstance } from "vanta/dist/vanta.net.min";

interface VantaNetBackgroundProps {
  /** Node & line color in hex number format (defaults to sky-400 #38BDF8 to harmonize with #004CD3 footer) */
  color?: number;
  /** Canvas background color in hex number format (defaults to footer cobalt blue #004CD3) */
  backgroundColor?: number;
  points?: number;
  maxDistance?: number;
  spacing?: number;
  showDots?: boolean;
  className?: string;
}

/**
 * Full-bleed decorative Vanta.js NET WebGL background.
 * Dynamically loads Three.js + vanta.net on the client, tracks container resizes,
 * respects `prefers-reduced-motion`, and disposes WebGL resources on unmount.
 */
export default function VantaNetBackground({
  color = 0x38bdf8,
  backgroundColor = 0x004cd3,
  points = 10,
  maxDistance = 20,
  spacing = 16,
  showDots = true,
  className = "",
}: VantaNetBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const effectRef = useRef<VantaEffectInstance | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let cancelled = false;
    let resizeObserver: ResizeObserver | null = null;

    async function initVanta() {
      try {
        const [THREE, vantaModule] = await Promise.all([
          import("three"),
          import("vanta/dist/vanta.net.min"),
        ]);

        if (cancelled || !containerRef.current) return;

        // Vanta inspects window.THREE internally as a fallback alongside options.THREE
        (window as unknown as { THREE?: typeof THREE }).THREE = THREE;
        const NET = vantaModule.default;

        effectRef.current = NET({
          el: containerRef.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          scale: 1,
          scaleMobile: 1,
          color,
          backgroundColor,
          backgroundAlpha: 1,
          points,
          maxDistance,
          spacing,
          showDots,
        });

        resizeObserver = new ResizeObserver(() => {
          effectRef.current?.resize();
        });
        resizeObserver.observe(containerRef.current);
      } catch {
        // Fallback silently to the parent CSS backgroundColor if WebGL is unavailable
      }
    }

    initVanta();

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      effectRef.current?.destroy();
      effectRef.current = null;
    };
  }, [color, backgroundColor, points, maxDistance, spacing, showDots]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none ${className}`}
    />
  );
}
