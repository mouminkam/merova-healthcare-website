"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem, viewportOptions } from "@/lib/animations";

const competitiveEdges = [
  {
    title: "Exclusive Rights",
    description: "Exclusive GCC + MENA Product Rights",
  },
  {
    title: "In-House Manufacturing",
    description: "Margin + Speed + Reliability",
  },
  {
    title: "Proven Team",
    description: "GCC Market Expertise",
  },
];

export function MissionVision() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#1A1825] py-24 md:py-32"
    >
      {/* Abstract SVG Background */}
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <svg
          viewBox="0 0 1200 800"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Flowing organic lines */}
          <path
            d="M-100 400 Q300 200 600 400 T1300 400"
            stroke="#7B1F35"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M-100 450 Q300 250 600 450 T1300 450"
            stroke="#E8927C"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M-100 500 Q300 300 600 500 T1300 500"
            stroke="#7B1F35"
            strokeWidth="1"
            fill="none"
          />
          {/* Decorative circles */}
          <circle cx="200" cy="300" r="80" stroke="#E8927C" strokeWidth="1" fill="none" opacity="0.3" />
          <circle cx="1000" cy="500" r="120" stroke="#7B1F35" strokeWidth="1" fill="none" opacity="0.3" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        {/* Label */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          className="mb-12 text-center"
        >
          <span className="text-label mb-4 inline-block rounded-full border border-[#E8927C]/30 bg-[#E8927C]/10 px-4 py-2 text-[#E8927C]">
            Our Purpose
          </span>
        </motion.div>

        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mb-12 text-center"
        >
          <h2 className="font-display text-3xl font-bold leading-tight text-white md:text-5xl">
            Deliver breakthrough healthcare products via strategic investment,
            efficient local manufacturing, and smart market access.
          </h2>
        </motion.div>

        {/* Vision */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mb-16 text-center text-xl text-white/60"
        >
          Become the GCC&apos;s leading integrated healthcare product platform.
        </motion.p>

        {/* Competitive Edge Icons */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="grid gap-6 md:grid-cols-3"
        >
          {competitiveEdges.map((edge, index) => (
            <motion.div
              key={edge.title}
              variants={staggerItem}
              className="flex flex-col items-center rounded-xl border border-white/10 bg-[#2E2B3D]/50 p-6 text-center backdrop-blur-sm"
            >
              {/* Icon */}
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#E8927C]/10">
                <EdgeIcon index={index} />
              </div>
              <h3 className="mb-1 font-display text-lg font-semibold text-white">
                {edge.title}
              </h3>
              <p className="text-sm text-white/60">{edge.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function EdgeIcon({ index }: { index: number }) {
  if (index === 0) {
    // Globe/rights icon
    return (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="14" cy="14" r="10" stroke="#E8927C" strokeWidth="2" />
        <ellipse cx="14" cy="14" rx="4" ry="10" stroke="#E8927C" strokeWidth="1.5" />
        <path d="M4 14H24" stroke="#E8927C" strokeWidth="1.5" />
      </svg>
    );
  }
  if (index === 1) {
    // Factory/manufacturing icon
    return (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="4" y="14" width="8" height="10" rx="1" stroke="#E8927C" strokeWidth="2" />
        <rect x="16" y="8" width="8" height="16" rx="1" stroke="#E8927C" strokeWidth="2" />
        <rect x="6" y="4" width="4" height="6" rx="1" fill="#E8927C" />
      </svg>
    );
  }
  // Team icon
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="14" cy="8" r="4" stroke="#E8927C" strokeWidth="2" />
      <path
        d="M6 24C6 19.5817 9.58172 16 14 16C18.4183 16 22 19.5817 22 24"
        stroke="#E8927C"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
