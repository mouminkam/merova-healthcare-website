"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { HeroScene, HeroSceneMobile } from "@/components/3d/HeroScene";
import { fadeUp, staggerContainer, staggerItem, viewportOptions } from "@/lib/animations";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);
        setScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToNext = () => {
    const nextSection = document.getElementById("platform");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-hero-gradient"
    >
      {/* 3D Background - Desktop */}
      <HeroScene scrollProgress={scrollProgress} />

      {/* Static SVG Background - Mobile */}
      <HeroSceneMobile />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex flex-col items-center gap-8"
        >
          {/* Label */}
          <motion.div variants={staggerItem}>
            <span className="text-label inline-block rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[#E8927C]">
              Abu Dhabi · GCC · MENA
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={staggerItem}
            className="font-display text-display-xl max-w-5xl font-bold text-white"
          >
            <span className="block">The Future of</span>
            <span className="block text-[#E8927C]">MedTech Investment</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={staggerItem}
            className="max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl"
          >
            Merova Healthcare is the first integrated MedTech investment,
            manufacturing, and marketing platform in the GCC — delivering dual
            equity and operating returns.
          </motion.p>

          {/* Stats Row */}
          <motion.div
            variants={staggerItem}
            className="mt-8 flex flex-wrap items-center justify-center gap-8 md:gap-12"
          >
            <StatItem value="$110M" label="Target Raise" />
            <StatItem value="3-5×" label="ROI Target" />
            <StatItem value=">40%" label="Cumulative IRR" />
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={staggerItem}
            className="mt-8 flex flex-col gap-4 sm:flex-row"
          >
            <button
              onClick={() => {
                const contact = document.getElementById("contact");
                if (contact) contact.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-lg bg-[#E8927C] px-8 py-4 text-base font-semibold text-[#1A1A2E] transition-all duration-300 hover:bg-[#F0B5A0] hover:shadow-glow"
            >
              Request Investment Materials
            </button>
            <button
              onClick={scrollToNext}
              className="rounded-lg border border-white/20 bg-transparent px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:border-white/40 hover:bg-white/5"
            >
              Explore Platform
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <button
          onClick={scrollToNext}
          className="flex flex-col items-center gap-2 text-white/50 transition-colors hover:text-white"
          aria-label="Scroll to next section"
        >
          <span className="text-label text-xs">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-5 w-5" />
          </motion.div>
        </button>
      </motion.div>

      {/* Gradient Overlay at Bottom */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1A1825] to-transparent" />
    </section>
  );
}

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-display text-3xl font-bold text-white md:text-4xl">
        {value}
      </span>
      <span className="text-label mt-1 text-xs text-[#6B6B8A]">{label}</span>
    </div>
  );
}
