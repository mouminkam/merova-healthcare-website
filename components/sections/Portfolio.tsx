"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem, viewportOptions } from "@/lib/animations";

const companies = [
  {
    name: "BellaMia Technologies",
    vertical: "Diagnostics",
    description: "Advanced diagnostic solutions for healthcare providers",
    stage: "Series B",
    target: "3–5×",
    status: "LOI",
    statusColor: "bg-[#E8927C]",
  },
  {
    name: "Periwinkle Technologies",
    vertical: "Diagnostics",
    description: "SmartScope CX — AI-enabled cervical cancer detection",
    stage: "Pre-IPO",
    target: "3–5×",
    status: "LOI",
    statusColor: "bg-[#E8927C]",
  },
  {
    name: "Revian",
    vertical: "Devices",
    description: "FDA-cleared LED hair growth therapy system",
    stage: "Series B",
    target: "4–6×",
    status: "LOI",
    statusColor: "bg-[#E8927C]",
  },
  {
    name: "Vermillion Health",
    vertical: "Devices",
    description: "Neurofeedback medical devices for cognitive health",
    stage: "Series A",
    target: "4–6×",
    status: "Term Sheet",
    statusColor: "bg-[#7B1F35]",
  },
  {
    name: "Capnia",
    vertical: "Diagnostics",
    description: "Respiratory diagnostic technology platform",
    stage: "Series A",
    target: "3–5×",
    status: "Term Sheet",
    statusColor: "bg-[#7B1F35]",
  },
];

export function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="relative bg-[#FAF8F5] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <motion.span
              variants={staggerItem}
              className="text-label mb-4 inline-block text-[#7B1F35]"
            >
              Portfolio Companies
            </motion.span>
            <WordByWordReveal
              text="Our Warehoused Investments"
              isInView={isInView}
            />
          </div>

          {/* Scroll Controls */}
          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className="rounded-lg border border-[#1A1A2E]/10 bg-white p-3 transition-all hover:bg-[#1A1A2E]/5 disabled:opacity-30"
              aria-label="Scroll left"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12.5 15L7.5 10L12.5 5"
                  stroke="#1A1A2E"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className="rounded-lg border border-[#1A1A2E]/10 bg-white p-3 transition-all hover:bg-[#1A1A2E]/5 disabled:opacity-30"
              aria-label="Scroll right"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.5 15L12.5 10L7.5 5"
                  stroke="#1A1A2E"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </motion.div>

        {/* Cards Carousel */}
        <div
          ref={scrollContainerRef}
          onScroll={updateScrollButtons}
          className="scrollbar-hide -mx-6 flex gap-6 overflow-x-auto px-6 pb-4"
        >
          {companies.map((company, index) => (
            <CompanyCard
              key={company.name}
              company={company}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function WordByWordReveal({ text, isInView }: { text: string; isInView: boolean }) {
  const words = text.split(" ");

  return (
    <h2 className="font-display text-display-lg text-[#1A1A2E]">
      {words.map((word, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
          className="mr-3 inline-block"
        >
          {word}
        </motion.span>
      ))}
    </h2>
  );
}

interface CompanyCardProps {
  company: (typeof companies)[0];
  index: number;
  isInView: boolean;
}

function CompanyCard({ company, index, isInView }: CompanyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
      whileHover={{ scale: 1.03 }}
      className="group relative flex w-[340px] flex-shrink-0 flex-col rounded-xl border border-[#1A1A2E]/10 bg-white p-6 shadow-card transition-all duration-300 hover:border-[#7B1F35]/30"
    >
      {/* Hover gradient */}
      <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-t from-[#7B1F35]/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Header */}
      <div className="relative mb-4 flex items-start justify-between">
        <div>
          {/* Monogram */}
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-[#1A1A2E]">
            <span className="font-display text-lg font-bold text-white">
              {company.name
                .split(" ")
                .map((w) => w[0])
                .join("")
                .slice(0, 2)}
            </span>
          </div>
          <h3 className="font-display text-xl font-bold text-[#1A1A2E]">
            {company.name}
          </h3>
        </div>
        {/* Status Badge */}
        <motion.span
          className={`text-label rounded-full px-3 py-1 text-[10px] text-white ${company.statusColor}`}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
        >
          {company.status}
        </motion.span>
      </div>

      {/* Vertical Badge */}
      <span className="text-label mb-3 inline-block w-fit rounded bg-[#FAF8F5] px-2 py-1 text-[10px] text-[#6B6B8A]">
        {company.vertical}
      </span>

      {/* Description */}
      <p className="mb-6 flex-1 text-sm leading-relaxed text-[#6B6B8A]">
        {company.description}
      </p>

      {/* Bottom Stats */}
      <div className="flex items-center justify-between border-t border-[#1A1A2E]/10 pt-4">
        <div>
          <span className="block text-xs text-[#6B6B8A]">Stage</span>
          <span className="font-medium text-[#1A1A2E]">{company.stage}</span>
        </div>
        <div className="text-right">
          <span className="block text-xs text-[#6B6B8A]">Target Multiple</span>
          <span className="font-display font-bold text-[#7B1F35]">
            {company.target}
          </span>
        </div>
      </div>

      {/* View Details - appears on hover */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileHover={{ opacity: 1, y: 0 }}
        className="absolute bottom-0 left-0 right-0 rounded-b-xl bg-[#7B1F35] py-3 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      >
        <span className="text-sm font-medium text-white">View Details</span>
      </motion.div>
    </motion.div>
  );
}
