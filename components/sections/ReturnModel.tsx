"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { fadeUp, viewportOptions } from "@/lib/animations";

export function ReturnModel() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      id="investors"
      className="relative bg-[#1A1825] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          className="mb-16 text-center"
        >
          <span className="text-label mb-4 inline-block text-[#E8927C]">
            Investor Returns
          </span>
          <h2 className="font-display text-display-lg text-white">
            The Math Behind the Mission
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/60">
            A dual-track return model combining venture upside with operating dividends
          </p>
        </motion.div>

        {/* Two Column Returns */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Venture Returns */}
          <VentureReturnsCard isInView={isInView} />

          {/* Operating Returns */}
          <OperatingReturnsCard isInView={isInView} />
        </div>

        {/* Formula Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 rounded-xl border border-white/10 bg-[#2E2B3D] p-8"
        >
          <FormulaDisplay isInView={isInView} />
        </motion.div>
      </div>
    </section>
  );
}

function VentureReturnsCard({ isInView }: { isInView: boolean }) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!isInView || !svgRef.current) return;

    const timeline = svgRef.current.querySelector(".timeline-path");
    const circle = svgRef.current.querySelector(".exit-circle");

    gsap.fromTo(
      timeline,
      { strokeDashoffset: 400, strokeDasharray: 400 },
      { strokeDashoffset: 0, duration: 1.5, delay: 0.3, ease: "power2.out" }
    );

    gsap.fromTo(
      circle,
      { scale: 0, transformOrigin: "center" },
      { scale: 1, duration: 0.5, delay: 1.5, ease: "elastic.out(1, 0.5)" }
    );
  }, [isInView]);

  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.2 }}
      className="rounded-xl border border-[#7B1F35]/30 bg-[#2E2B3D] p-8"
    >
      <div className="mb-6 inline-block rounded-lg bg-[#7B1F35] px-4 py-2">
        <span className="text-label text-white">Venture Returns</span>
      </div>

      <h3 className="mb-4 font-display text-2xl font-bold text-white">
        Path to Exit
      </h3>

      {/* Timeline SVG */}
      <svg
        ref={svgRef}
        viewBox="0 0 400 120"
        className="mb-6 h-auto w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Timeline line */}
        <path
          className="timeline-path"
          d="M 20 60 L 350 60"
          stroke="#7B1F35"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Milestone dots */}
        <circle cx="20" cy="60" r="8" fill="#7B1F35" />
        <text x="20" y="90" textAnchor="middle" className="fill-white/60 text-[10px]">
          Investment
        </text>

        <circle cx="120" cy="60" r="6" fill="#7B1F35" />
        <text x="120" y="90" textAnchor="middle" className="fill-white/60 text-[10px]">
          Growth
        </text>

        <circle cx="220" cy="60" r="6" fill="#7B1F35" />
        <text x="220" y="90" textAnchor="middle" className="fill-white/60 text-[10px]">
          Value Creation
        </text>

        {/* Exit burst */}
        <g className="exit-circle">
          <circle cx="350" cy="60" r="25" fill="#E8927C" />
          <text
            x="350"
            y="55"
            textAnchor="middle"
            className="fill-[#1A1A2E] text-[10px] font-bold"
          >
            EXIT
          </text>
          <text
            x="350"
            y="68"
            textAnchor="middle"
            className="fill-[#1A1A2E] text-[8px]"
          >
            3-5×
          </text>
        </g>

        {/* Distribution indicators */}
        <path
          d="M 350 35 L 380 15 L 395 15"
          stroke="#E8927C"
          strokeWidth="1.5"
          fill="none"
          opacity="0.6"
        />
        <text x="400" y="18" className="fill-white/70 text-[9px]">
          Class A: 80%
        </text>

        <path
          d="M 350 85 L 380 105 L 395 105"
          stroke="#E8927C"
          strokeWidth="1.5"
          fill="none"
          opacity="0.6"
        />
        <text x="400" y="108" className="fill-white/70 text-[9px]">
          Class B: 20%
        </text>
      </svg>

      {/* Stats */}
      <div className="flex gap-8 border-t border-white/10 pt-6">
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
  );
}

function OperatingReturnsCard({ isInView }: { isInView: boolean }) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!isInView || !svgRef.current) return;

    const streams = svgRef.current.querySelectorAll(".stream-path");

    gsap.fromTo(
      streams,
      { strokeDashoffset: 200, strokeDasharray: 200 },
      { strokeDashoffset: 0, duration: 1.2, stagger: 0.3, delay: 0.5, ease: "power2.out" }
    );
  }, [isInView]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.4 }}
      className="rounded-xl border border-[#E8927C]/30 bg-[#2E2B3D] p-8"
    >
      <div className="mb-6 inline-block rounded-lg bg-[#E8927C] px-4 py-2">
        <span className="text-label text-[#1A1A2E]">Operating Returns</span>
      </div>

      <h3 className="mb-4 font-display text-2xl font-bold text-white">
        Dividend Streams
      </h3>

      {/* Streams SVG */}
      <svg
        ref={svgRef}
        viewBox="0 0 400 150"
        className="mb-6 h-auto w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* CMO Stream */}
        <rect x="20" y="20" width="100" height="40" rx="6" fill="#7B1F35" />
        <text x="70" y="45" textAnchor="middle" className="fill-white text-xs font-medium">
          CMO
        </text>
        <path
          className="stream-path"
          d="M 120 40 C 160 40, 160 75, 200 75"
          stroke="#7B1F35"
          strokeWidth="3"
          fill="none"
        />

        {/* Care Solutions Stream */}
        <rect x="20" y="90" width="100" height="40" rx="6" fill="#3D3B5C" />
        <text x="70" y="115" textAnchor="middle" className="fill-white text-xs font-medium">
          Care Solutions
        </text>
        <path
          className="stream-path"
          d="M 120 110 C 160 110, 160 75, 200 75"
          stroke="#3D3B5C"
          strokeWidth="3"
          fill="none"
        />

        {/* Dividend Pool */}
        <circle cx="240" cy="75" r="35" fill="#E8927C" fillOpacity="0.2" stroke="#E8927C" strokeWidth="2" />
        <text x="240" y="70" textAnchor="middle" className="fill-white text-[10px] font-medium">
          Dividend
        </text>
        <text x="240" y="82" textAnchor="middle" className="fill-white text-[10px] font-medium">
          Pool
        </text>

        {/* Distribution */}
        <path
          className="stream-path"
          d="M 275 60 L 340 30"
          stroke="#E8927C"
          strokeWidth="2"
          fill="none"
        />
        <rect x="340" y="15" width="50" height="30" rx="4" fill="#E8927C" />
        <text x="365" y="30" textAnchor="middle" className="fill-[#1A1A2E] text-[9px] font-bold">
          Class A
        </text>
        <text x="365" y="40" textAnchor="middle" className="fill-[#1A1A2E] text-[8px]">
          80%
        </text>

        <path
          className="stream-path"
          d="M 275 90 L 340 120"
          stroke="#E8927C"
          strokeWidth="2"
          fill="none"
        />
        <rect x="340" y="105" width="50" height="30" rx="4" fill="#7B1F35" />
        <text x="365" y="120" textAnchor="middle" className="fill-white text-[9px] font-bold">
          Class B
        </text>
        <text x="365" y="130" textAnchor="middle" className="fill-white text-[8px]">
          20%
        </text>
      </svg>

      {/* Stats */}
      <div className="flex gap-8 border-t border-white/10 pt-6">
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
  );
}

function FormulaDisplay({ isInView }: { isInView: boolean }) {
  const terms = [
    "Low Entry Valuations",
    "+",
    "Venture Upside",
    "+",
    "Operating Dividends",
    "=",
    "Dual-Track Investor Returns",
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 text-center">
      {terms.map((term, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 + index * 0.1 }}
          className={`${
            term === "+" || term === "="
              ? "font-display text-2xl text-[#E8927C]"
              : index === terms.length - 1
                ? "font-display text-xl font-bold text-white md:text-2xl"
                : "text-lg text-white/80"
          }`}
        >
          {term}
        </motion.span>
      ))}
    </div>
  );
}
