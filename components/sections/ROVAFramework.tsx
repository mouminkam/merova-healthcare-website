"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { fadeUp, viewportOptions } from "@/lib/animations";

const rovaItems = [
  {
    letter: "R",
    title: "Regional Leadership",
    description:
      "Pioneering GCC-based healthcare manufacturing, reducing dependence on fragmented global supply chains",
  },
  {
    letter: "O",
    title: "Optimised Market Access",
    description:
      "Direct access to GCC and Indian markets enables fast commercial expansion at Western-comparable pricing",
  },
  {
    letter: "V",
    title: "Value Creation Model",
    description:
      "Combining equity growth through Merova Ventures with recurring operating income from CMO and Care Solutions",
  },
  {
    letter: "A",
    title: "Integrated Approach",
    description:
      "One platform combining investment, manufacturing, and distribution — creating unique efficiency, margin control, and speed",
  },
];

export function ROVAFramework() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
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
            Why Merova
          </span>
          <h2 className="font-display text-display-lg text-[#1A1A2E]">
            The ROVA Framework
          </h2>
        </motion.div>

        {/* ROVA Columns */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {rovaItems.map((item, index) => (
            <ROVAColumn
              key={item.letter}
              item={item}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface ROVAColumnProps {
  item: (typeof rovaItems)[0];
  index: number;
  isInView: boolean;
}

function ROVAColumn({ item, index, isInView }: ROVAColumnProps) {
  const columnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isInView || !columnRef.current) return;

    const letter = columnRef.current.querySelector(".rova-letter");
    const content = columnRef.current.querySelector(".rova-content");

    gsap.fromTo(
      letter,
      { y: -80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        delay: index * 0.15,
        ease: "bounce.out",
      }
    );

    gsap.fromTo(
      content,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        delay: 0.3 + index * 0.15,
        ease: "power2.out",
      }
    );
  }, [isInView, index]);

  return (
    <div
      ref={columnRef}
      className="flex flex-col items-center text-center"
    >
      {/* Letter */}
      <div className="rova-letter mb-6 flex h-24 w-24 items-center justify-center rounded-xl bg-[#1A1825]">
        <span className="font-display text-5xl font-bold text-[#E8927C]">
          {item.letter}
        </span>
      </div>

      {/* Content */}
      <div className="rova-content">
        <h3 className="mb-3 font-display text-xl font-bold text-[#1A1A2E]">
          {item.title}
        </h3>
        <p className="text-sm leading-relaxed text-[#6B6B8A]">
          {item.description}
        </p>
      </div>
    </div>
  );
}
