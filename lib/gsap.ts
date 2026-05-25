"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

// Default GSAP configuration
export const gsapConfig = {
  defaults: {
    ease: "power3.out",
    duration: 0.8,
  },
};

// Helper to sync Lenis with GSAP
export function syncLenisWithGSAP(lenis: { raf: (time: number) => void }) {
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);
}

// Helper to refresh ScrollTrigger
export function refreshScrollTrigger() {
  ScrollTrigger.refresh();
}
