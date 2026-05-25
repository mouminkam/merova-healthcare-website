"use client";

import { useEffect, useRef } from "react";
import { initLenis, destroyLenis, getLenis } from "@/lib/lenis";
import { gsap, ScrollTrigger, syncLenisWithGSAP, refreshScrollTrigger } from "@/lib/gsap";

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    // Initialize Lenis
    const lenis = initLenis();

    // Sync Lenis with GSAP
    syncLenisWithGSAP(lenis);

    // Update ScrollTrigger on Lenis scroll
    lenis.on("scroll", ScrollTrigger.update);

    // Refresh ScrollTrigger after initialization
    setTimeout(() => {
      refreshScrollTrigger();
    }, 100);

    return () => {
      // Cleanup on unmount
      gsap.ticker.remove((time: number) => {
        const currentLenis = getLenis();
        if (currentLenis) {
          currentLenis.raf(time * 1000);
        }
      });
      destroyLenis();
    };
  }, []);

  return <>{children}</>;
}
