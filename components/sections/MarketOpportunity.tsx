"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { fadeUp, viewportOptions } from "@/lib/animations";

const stats = [
  { value: 60, suffix: "B+", prefix: "$", label: "GCC Healthcare Market Size" },
  { value: 85, suffix: "%", prefix: "", label: "Products Currently Imported" },
  { value: 110, suffix: "M", prefix: "$", label: "Capital Raise Targeted" },
  { value: 40, suffix: "%", prefix: ">", label: "Target Cumulative IRR" },
];

const marqueeItems = [
  "Investing",
  "Manufacturing",
  "Marketing",
  "Abu Dhabi",
  "MENA",
  "MedTech",
  "$60B Market",
  "Dual Returns",
  "GCC Platform",
];

export function MarketOpportunity() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      id="market"
      className="relative bg-[#1A1825] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          className="mb-16"
        >
          <span className="text-label mb-4 inline-block text-[#E8927C]">
            Market Opportunity
          </span>
          <h2 className="font-display text-display-lg max-w-3xl text-white">
            A $60B+ Market Waiting to be Unlocked
          </h2>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left - Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <AnimatedStat
                key={stat.label}
                stat={stat}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>

          {/* Right - Concentric Circles Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex items-center justify-center"
          >
            <MarketVisualization isInView={isInView} />
          </motion.div>
        </div>
      </div>

      {/* Marquee Ticker */}
      <div className="mt-24 border-y border-white/5 bg-[#2E2B3D]/50 py-4">
        <div className="relative flex overflow-hidden">
          <div className="animate-marquee flex whitespace-nowrap">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <span
                key={index}
                className="text-label mx-8 text-sm text-[#E8927C]"
              >
                {item}
              </span>
            ))}
          </div>
          <div className="animate-marquee absolute left-0 flex whitespace-nowrap" style={{ animationDelay: "-15s" }}>
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <span
                key={index}
                className="text-label mx-8 text-sm text-[#E8927C]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface AnimatedStatProps {
  stat: (typeof stats)[0];
  index: number;
  isInView: boolean;
}

function AnimatedStat({ stat, index, isInView }: AnimatedStatProps) {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isInView || !countRef.current) return;

    const element = countRef.current;
    const obj = { value: 0 };

    gsap.to(obj, {
      value: stat.value,
      duration: 2,
      delay: index * 0.15,
      ease: "power2.out",
      onUpdate: () => {
        setCount(Math.round(obj.value));
      },
    });
  }, [isInView, stat.value, index]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="rounded-xl border border-white/10 bg-[#2E2B3D] p-6"
    >
      <span
        ref={countRef}
        className="font-display block text-4xl font-bold text-[#E8927C] md:text-5xl"
      >
        {stat.prefix}
        {count}
        {stat.suffix}
      </span>
      <span className="mt-2 block text-sm text-white/60">{stat.label}</span>
    </motion.div>
  );
}

function MarketVisualization({ isInView }: { isInView: boolean }) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!isInView || !svgRef.current) return;

    const circles = svgRef.current.querySelectorAll(".market-circle");

    gsap.fromTo(
      circles,
      { scale: 0, transformOrigin: "center" },
      {
        scale: 1,
        duration: 1,
        stagger: 0.15,
        ease: "elastic.out(1, 0.5)",
      }
    );
  }, [isInView]);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 400 400"
      className="h-auto w-full max-w-md"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer ring - Total Market */}
      <circle
        className="market-circle"
        cx="200"
        cy="200"
        r="180"
        stroke="#7B1F35"
        strokeWidth="2"
        strokeOpacity="0.3"
        fill="none"
      />
      <text x="200" y="35" textAnchor="middle" className="fill-white/50 text-xs">
        GCC Total Market
      </text>

      {/* Second ring - Healthcare */}
      <circle
        className="market-circle"
        cx="200"
        cy="200"
        r="140"
        stroke="#7B1F35"
        strokeWidth="2"
        strokeOpacity="0.5"
        fill="none"
      />
      <text x="200" y="75" textAnchor="middle" className="fill-white/60 text-xs">
        Healthcare Sector
      </text>

      {/* Third ring - MedTech */}
      <circle
        className="market-circle"
        cx="200"
        cy="200"
        r="100"
        stroke="#E8927C"
        strokeWidth="2.5"
        fill="none"
      />
      <text x="200" y="115" textAnchor="middle" className="fill-[#E8927C] text-xs font-medium">
        MedTech Opportunity
      </text>

      {/* Inner ring - Merova Focus */}
      <circle
        className="market-circle"
        cx="200"
        cy="200"
        r="60"
        stroke="#E8927C"
        strokeWidth="3"
        fill="#E8927C"
        fillOpacity="0.1"
      />

      {/* Center - Merova */}
      <circle
        className="market-circle"
        cx="200"
        cy="200"
        r="30"
        fill="#E8927C"
      />
      <text
        x="200"
        y="195"
        textAnchor="middle"
        className="fill-[#1A1A2E] text-[10px] font-bold"
      >
        MEROVA
      </text>
      <text
        x="200"
        y="208"
        textAnchor="middle"
        className="fill-[#1A1A2E] text-[8px]"
      >
        $110M
      </text>

      {/* Labels */}
      <text
        x="200"
        y="155"
        textAnchor="middle"
        className="fill-white text-xs font-medium"
      >
        Merova Focus Area
      </text>
    </svg>
  );
}
