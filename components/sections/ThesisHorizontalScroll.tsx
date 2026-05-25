"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const slides = [
  {
    id: "problem",
    title: "The Problem",
    content: (
      <div className="flex flex-col gap-8">
        <div className="grid gap-6 md:grid-cols-3">
          <StatBlock value="85%" label="of GCC medical products are imported" />
          <StatBlock value="Fragmented" label="Ecosystem with misaligned incentives" />
          <StatBlock value="Dual Need" label="Investors want cash flow AND venture returns" />
        </div>
      </div>
    ),
  },
  {
    id: "opportunity",
    title: "The Opportunity",
    content: <GCCMapVisualization />,
  },
  {
    id: "solution",
    title: "Our Solution",
    content: <MerovaTriangle />,
  },
  {
    id: "returns",
    title: "The Dual Return Model",
    content: <DualReturnCards />,
  },
  {
    id: "edge",
    title: "The Edge",
    content: <ROVAAcronym />,
  },
];

export function ThesisHorizontalScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !panelRef.current) return;

    const panels = gsap.utils.toArray<HTMLElement>(".thesis-slide");
    const totalWidth = panels.length * window.innerWidth;

    const ctx = gsap.context(() => {
      gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          end: () => `+=${totalWidth}`,
          anticipatePin: 1,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="thesis"
      className="relative overflow-hidden bg-[#1A1825]"
    >
      <div
        ref={panelRef}
        className="flex"
        style={{ width: `${slides.length * 100}vw` }}
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="thesis-slide flex h-screen w-screen flex-shrink-0 flex-col items-center justify-center px-6 md:px-16"
          >
            <div className="mx-auto w-full max-w-6xl">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-label mb-4 inline-block text-[#E8927C]"
              >
                The Thesis
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-display mb-12 text-4xl font-bold text-white md:text-6xl"
              >
                {slide.title}
              </motion.h2>
              {slide.content}
            </div>
          </div>
        ))}
      </div>

      {/* Progress indicator */}
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className="h-1.5 w-12 rounded-full bg-white/20"
          />
        ))}
      </div>
    </section>
  );
}

function StatBlock({ value, label }: { value: string; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-xl border border-white/10 bg-[#2E2B3D] p-6"
    >
      <span className="font-display block text-4xl font-bold text-[#E8927C]">
        {value}
      </span>
      <span className="mt-2 block text-base text-white/70">{label}</span>
    </motion.div>
  );
}

function GCCMapVisualization() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="relative flex items-center justify-center"
    >
      <svg
        viewBox="0 0 600 400"
        className="h-auto w-full max-w-3xl"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Abstract representation of GCC region */}
        <defs>
          <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E8927C" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#E8927C" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* UAE - Central hub */}
        <motion.circle
          cx="320"
          cy="200"
          r="20"
          fill="#E8927C"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, type: "spring" }}
        />
        <motion.circle
          cx="320"
          cy="200"
          r="40"
          fill="url(#nodeGlow)"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        />
        <text x="320" y="260" textAnchor="middle" className="fill-white text-sm font-medium">
          UAE
        </text>

        {/* Saudi Arabia */}
        <motion.circle
          cx="220"
          cy="180"
          r="14"
          fill="#7B1F35"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        />
        <text x="220" y="215" textAnchor="middle" className="fill-white/70 text-xs">
          KSA
        </text>

        {/* Qatar */}
        <motion.circle
          cx="380"
          cy="160"
          r="10"
          fill="#7B1F35"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        />
        <text x="380" y="185" textAnchor="middle" className="fill-white/70 text-xs">
          Qatar
        </text>

        {/* Kuwait */}
        <motion.circle
          cx="280"
          cy="120"
          r="10"
          fill="#7B1F35"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        />
        <text x="280" y="145" textAnchor="middle" className="fill-white/70 text-xs">
          Kuwait
        </text>

        {/* Bahrain */}
        <motion.circle
          cx="350"
          cy="140"
          r="8"
          fill="#7B1F35"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        />
        <text x="350" y="162" textAnchor="middle" className="fill-white/70 text-xs">
          Bahrain
        </text>

        {/* Oman */}
        <motion.circle
          cx="420"
          cy="220"
          r="10"
          fill="#7B1F35"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        />
        <text x="420" y="250" textAnchor="middle" className="fill-white/70 text-xs">
          Oman
        </text>

        {/* India connection */}
        <motion.line
          x1="320"
          y1="200"
          x2="500"
          y2="280"
          stroke="#E8927C"
          strokeWidth="2"
          strokeDasharray="4 4"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.8 }}
        />
        <motion.circle
          cx="500"
          cy="280"
          r="12"
          fill="#3D3B5C"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2 }}
        />
        <text x="500" y="310" textAnchor="middle" className="fill-white/70 text-xs">
          India
        </text>

        {/* Connection lines */}
        <motion.path
          d="M320 200 L220 180 M320 200 L380 160 M320 200 L280 120 M320 200 L350 140 M320 200 L420 220"
          stroke="#7B1F35"
          strokeWidth="1.5"
          strokeOpacity="0.4"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9, duration: 0.6 }}
        />
      </svg>

      <div className="absolute bottom-0 left-0 right-0 text-center">
        <p className="text-lg text-white/70">
          Direct access to <span className="text-[#E8927C]">$60B+ GCC market</span> with
          expansion into India & MENA
        </p>
      </div>
    </motion.div>
  );
}

function MerovaTriangle() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="flex flex-col items-center"
    >
      <svg
        viewBox="0 0 400 350"
        className="h-auto w-full max-w-md"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Triangle connecting lines */}
        <motion.path
          d="M200 50 L350 280 L50 280 Z"
          stroke="#E8927C"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />

        {/* Ventures node */}
        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, type: "spring" }}
        >
          <circle cx="200" cy="50" r="30" fill="#7B1F35" />
          <text x="200" y="55" textAnchor="middle" className="fill-white text-xs font-semibold">
            Ventures
          </text>
        </motion.g>

        {/* CMO node */}
        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, type: "spring" }}
        >
          <circle cx="350" cy="280" r="30" fill="#E8927C" />
          <text x="350" y="285" textAnchor="middle" className="fill-[#1A1A2E] text-xs font-semibold">
            CMO
          </text>
        </motion.g>

        {/* Care Solutions node */}
        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, type: "spring" }}
        >
          <circle cx="50" cy="280" r="30" fill="#3D3B5C" />
          <text x="50" y="280" textAnchor="middle" className="fill-white text-[10px] font-semibold">
            Care
          </text>
          <text x="50" y="292" textAnchor="middle" className="fill-white text-[10px] font-semibold">
            Solutions
          </text>
        </motion.g>

        {/* Central integration point */}
        <motion.circle
          cx="200"
          cy="200"
          r="15"
          fill="#E8927C"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9, type: "spring" }}
        />
      </svg>

      {/* Formula */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 1.1 }}
        className="mt-8 rounded-lg border border-white/10 bg-[#2E2B3D] px-6 py-4"
      >
        <p className="text-center text-lg text-white">
          <span className="text-[#E8927C]">Growth Capital</span> +{" "}
          <span className="text-[#E8927C]">Revenue Expansion</span> +{" "}
          <span className="text-[#E8927C]">Cost Reduction</span> ={" "}
          <span className="font-semibold text-white">Faster Path to Profitability</span>
        </p>
      </motion.div>
    </motion.div>
  );
}

function DualReturnCards() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="rounded-xl border border-[#7B1F35]/30 bg-[#2E2B3D] p-8"
      >
        <div className="mb-4 inline-block rounded-lg bg-[#7B1F35] px-3 py-1">
          <span className="text-label text-white">Equity Returns</span>
        </div>
        <h3 className="mb-2 font-display text-2xl font-bold text-white">
          Venture Upside
        </h3>
        <p className="mb-6 text-white/70">
          Portfolio exits through strategic acquisitions and public offerings
        </p>
        <div className="flex gap-6 border-t border-white/10 pt-6">
          <div>
            <span className="font-display block text-3xl font-bold text-[#E8927C]">
              3–5×
            </span>
            <span className="text-sm text-white/50">ROI Target</span>
          </div>
          <div>
            <span className="font-display block text-3xl font-bold text-[#E8927C]">
              30–40%
            </span>
            <span className="text-sm text-white/50">IRR Target</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="rounded-xl border border-[#E8927C]/30 bg-[#2E2B3D] p-8"
      >
        <div className="mb-4 inline-block rounded-lg bg-[#E8927C] px-3 py-1">
          <span className="text-label text-[#1A1A2E]">Operating Returns</span>
        </div>
        <h3 className="mb-2 font-display text-2xl font-bold text-white">
          Annual Dividends
        </h3>
        <p className="mb-6 text-white/70">
          Recurring income from CMO manufacturing and Care Solutions distribution
        </p>
        <div className="flex gap-6 border-t border-white/10 pt-6">
          <div>
            <span className="font-display block text-3xl font-bold text-[#E8927C]">
              15%
            </span>
            <span className="text-sm text-white/50">IRR (Operating)</span>
          </div>
          <div>
            <span className="font-display block text-3xl font-bold text-[#E8927C]">
              10%
            </span>
            <span className="text-sm text-white/50">Preferred Return</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ROVAAcronym() {
  const letters = [
    { letter: "R", meaning: "Regional Leadership" },
    { letter: "O", meaning: "Optimised Market Access" },
    { letter: "V", meaning: "Value Creation Model" },
    { letter: "A", meaning: "Integrated Approach" },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-4">
      {letters.map((item, index) => (
        <motion.div
          key={item.letter}
          initial={{ opacity: 0, rotateY: 90 }}
          whileInView={{ opacity: 1, rotateY: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.15, duration: 0.5 }}
          className="flex flex-col items-center rounded-xl border border-white/10 bg-[#2E2B3D] p-6"
          style={{ perspective: "1000px" }}
        >
          <span className="font-display text-6xl font-bold text-[#E8927C]">
            {item.letter}
          </span>
          <span className="mt-4 text-center text-sm font-medium text-white">
            {item.meaning}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
