"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, viewportOptions } from "@/lib/animations";

const verticals = [
  {
    icon: "ventures",
    badge: "Invest",
    badgeColor: "bg-[#7B1F35]",
    title: "Merova Ventures",
    description:
      "We acquire meaningful equity stakes in proven, IP-backed MedTech companies at emerging-growth valuations — targeting 3–5× ROI and 30–40% IRR through equity exits.",
    stat: "Target: 3–5× ROI",
  },
  {
    icon: "cmo",
    badge: "Manufacture",
    badgeColor: "bg-[#E8927C]",
    title: "Merova CMO",
    description:
      "We manufacture proprietary medical devices in Abu Dhabi — offering portfolio companies a credible, lower-cost GCC alternative to US and European CMOs while generating recurring operating dividends.",
    stat: "Target: 15% IRR (Operating)",
  },
  {
    icon: "care",
    badge: "Market",
    badgeColor: "bg-[#3D3B5C]",
    title: "Merova Care Solutions",
    description:
      "We commercialize innovative healthcare products across GCC and MENA — unlocking a market that global companies consistently underestimate, where pricing is often comparable to Western markets.",
    stat: "$930M+ Peak Revenue Pipeline",
  },
];

export function PlatformOverview() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      id="platform"
      className="relative bg-[#FAF8F5] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          className="mb-16 text-center"
        >
          <span className="text-label mb-4 inline-block text-[#7B1F35]">
            Our Platform
          </span>
          <h2 className="font-display text-display-lg text-[#1A1A2E]">
            One Platform. Three Verticals.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#6B6B8A]">
            An integrated ecosystem combining investment, manufacturing, and
            commercialization — creating unique efficiency and dual-track returns.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {verticals.map((vertical, index) => (
            <VerticalCard
              key={vertical.title}
              vertical={vertical}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface VerticalCardProps {
  vertical: (typeof verticals)[0];
  index: number;
  isInView: boolean;
}

function VerticalCard({ vertical, index, isInView }: VerticalCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{
        duration: 0.6,
        delay: index * 0.2,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{
        y: -8,
        transition: { duration: 0.3 },
      }}
      className="group relative flex flex-col rounded-xl border border-[rgba(26,26,46,0.1)] bg-white p-8 shadow-card transition-all duration-300 hover:border-[#7B1F35]/30 hover:shadow-glow"
    >
      {/* Hover gradient overlay */}
      <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-b from-transparent to-[#7B1F35]/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Icon */}
      <div className="relative mb-6">
        <VerticalIcon type={vertical.icon} />
      </div>

      {/* Badge */}
      <span
        className={`text-label mb-4 inline-block w-fit rounded-full px-3 py-1 text-white ${vertical.badgeColor}`}
      >
        {vertical.badge}
      </span>

      {/* Title */}
      <h3 className="mb-4 font-display text-2xl font-bold text-[#1A1A2E]">
        {vertical.title}
      </h3>

      {/* Description */}
      <p className="mb-6 flex-1 text-base leading-relaxed text-[#6B6B8A]">
        {vertical.description}
      </p>

      {/* Bottom Stat */}
      <div className="border-t border-[rgba(26,26,46,0.1)] pt-6">
        <span className="font-display text-lg font-semibold text-[#7B1F35]">
          {vertical.stat}
        </span>
      </div>
    </motion.div>
  );
}

function VerticalIcon({ type }: { type: string }) {
  if (type === "ventures") {
    return (
      <svg
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 group-hover:rotate-[5deg]"
      >
        {/* Upward trend line with nodes */}
        <rect
          width="56"
          height="56"
          rx="12"
          fill="#7B1F35"
          fillOpacity="0.1"
        />
        <path
          d="M14 38L22 30L30 34L42 18"
          stroke="#7B1F35"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="14" cy="38" r="3" fill="#7B1F35" />
        <circle cx="22" cy="30" r="3" fill="#7B1F35" />
        <circle cx="30" cy="34" r="3" fill="#7B1F35" />
        <circle cx="42" cy="18" r="4" fill="#E8927C" />
        <path
          d="M36 18H42V24"
          stroke="#7B1F35"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "cmo") {
    return (
      <svg
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 group-hover:rotate-[5deg]"
      >
        {/* Manufacturing geometric shapes */}
        <rect
          width="56"
          height="56"
          rx="12"
          fill="#E8927C"
          fillOpacity="0.1"
        />
        <rect
          x="12"
          y="28"
          width="14"
          height="14"
          rx="2"
          stroke="#E8927C"
          strokeWidth="2"
        />
        <rect
          x="30"
          y="28"
          width="14"
          height="14"
          rx="2"
          stroke="#E8927C"
          strokeWidth="2"
        />
        <polygon
          points="28,12 38,26 18,26"
          fill="none"
          stroke="#7B1F35"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="28" cy="20" r="2" fill="#E8927C" />
      </svg>
    );
  }

  // Care Solutions - Network/Distribution map
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="transition-transform duration-300 group-hover:rotate-[5deg]"
    >
      {/* Network distribution map */}
      <rect
        width="56"
        height="56"
        rx="12"
        fill="#3D3B5C"
        fillOpacity="0.1"
      />
      {/* Central hub */}
      <circle cx="28" cy="28" r="6" fill="#3D3B5C" />
      {/* Satellite nodes */}
      <circle cx="16" cy="20" r="3" fill="#E8927C" />
      <circle cx="40" cy="20" r="3" fill="#E8927C" />
      <circle cx="16" cy="38" r="3" fill="#7B1F35" />
      <circle cx="40" cy="38" r="3" fill="#7B1F35" />
      <circle cx="28" cy="12" r="3" fill="#E8927C" />
      <circle cx="28" cy="44" r="3" fill="#7B1F35" />
      {/* Connection lines */}
      <path
        d="M28 22V15M28 34V41M22 28H15M34 28H41M24 24L18 20M32 24L38 20M24 32L18 38M32 32L38 38"
        stroke="#3D3B5C"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}
