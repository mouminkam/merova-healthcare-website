"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { fadeUp, viewportOptions } from "@/lib/animations";

const products = [
  {
    name: "Readyfusor",
    description: "Drug device combination for acute pain",
    peakRevenue: "$3M",
  },
  {
    name: "Zingo",
    description: "Drug device combination for needle stick pain",
    peakRevenue: "$7M",
  },
  {
    name: "SmartScope",
    description: "AI diagnostics for cervical cancer",
    peakRevenue: "$5M",
  },
  {
    name: "Revian Device",
    description: "LED hair growth system",
    peakRevenue: "$15M",
  },
  {
    name: "Vermillion Axon",
    description: "Neurofeedback headset",
    peakRevenue: "$15M",
  },
];

export function CMOShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView || !svgRef.current) return;

    const paths = svgRef.current.querySelectorAll(".blueprint-path");

    gsap.fromTo(
      paths,
      { strokeDashoffset: 1000, strokeDasharray: 1000 },
      {
        strokeDashoffset: 0,
        duration: 2,
        stagger: 0.2,
        ease: "power2.out",
      }
    );
  }, [isInView]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#1A1825] py-24 md:py-32"
    >
      {/* Light section header */}
      <div className="bg-[#FAF8F5] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeUp}
            className="text-center"
          >
            <span className="text-label mb-4 inline-block text-[#7B1F35]">
              Manufacturing Excellence
            </span>
            <h2 className="font-display text-display-lg text-[#1A1A2E]">
              Merova CMO
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-[#6B6B8A]">
              World-class contract manufacturing in Abu Dhabi — delivering cost
              efficiency, reliability, and GCC market proximity.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Dark section with blueprint */}
      <div className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Blueprint SVG */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="order-2 lg:order-1"
            >
              <svg
                ref={svgRef}
                viewBox="0 0 500 400"
                className="h-auto w-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Blueprint grid background */}
                <defs>
                  <pattern
                    id="grid"
                    width="20"
                    height="20"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 20 0 L 0 0 0 20"
                      fill="none"
                      stroke="#3D3B5C"
                      strokeWidth="0.5"
                      opacity="0.3"
                    />
                  </pattern>
                </defs>
                <rect width="500" height="400" fill="url(#grid)" />

                {/* Facility outline */}
                <rect
                  x="50"
                  y="50"
                  width="400"
                  height="300"
                  className="blueprint-path"
                  stroke="#E8927C"
                  strokeWidth="2"
                  fill="none"
                  rx="4"
                />

                {/* Production areas */}
                <rect
                  x="70"
                  y="70"
                  width="150"
                  height="120"
                  className="blueprint-path"
                  stroke="#7B1F35"
                  strokeWidth="1.5"
                  fill="none"
                />
                <text x="145" y="140" textAnchor="middle" className="fill-[#7B1F35] text-xs">
                  Production
                </text>

                <rect
                  x="240"
                  y="70"
                  width="190"
                  height="120"
                  className="blueprint-path"
                  stroke="#7B1F35"
                  strokeWidth="1.5"
                  fill="none"
                />
                <text x="335" y="140" textAnchor="middle" className="fill-[#7B1F35] text-xs">
                  Quality Control
                </text>

                <rect
                  x="70"
                  y="210"
                  width="180"
                  height="120"
                  className="blueprint-path"
                  stroke="#7B1F35"
                  strokeWidth="1.5"
                  fill="none"
                />
                <text x="160" y="280" textAnchor="middle" className="fill-[#7B1F35] text-xs">
                  Assembly
                </text>

                <rect
                  x="270"
                  y="210"
                  width="160"
                  height="120"
                  className="blueprint-path"
                  stroke="#7B1F35"
                  strokeWidth="1.5"
                  fill="none"
                />
                <text x="350" y="280" textAnchor="middle" className="fill-[#7B1F35] text-xs">
                  Packaging
                </text>

                {/* Flow arrows */}
                <path
                  d="M145 190 L145 210"
                  className="blueprint-path"
                  stroke="#E8927C"
                  strokeWidth="2"
                  markerEnd="url(#arrow)"
                />
                <path
                  d="M250 280 L270 280"
                  className="blueprint-path"
                  stroke="#E8927C"
                  strokeWidth="2"
                />

                {/* Decorative elements */}
                <circle cx="145" cy="130" r="20" stroke="#E8927C" strokeWidth="1" fill="none" opacity="0.5" />
                <circle cx="335" cy="130" r="20" stroke="#E8927C" strokeWidth="1" fill="none" opacity="0.5" />
              </svg>
            </motion.div>

            {/* Products List */}
            <div className="order-1 lg:order-2">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 }}
                className="mb-8 font-display text-2xl font-bold text-white"
              >
                Products in Manufacturing
              </motion.h3>

              <div className="space-y-4">
                {products.map((product, index) => (
                  <motion.div
                    key={product.name}
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-center justify-between rounded-lg border border-white/10 bg-[#2E2B3D] p-4"
                  >
                    <div>
                      <h4 className="font-semibold text-white">{product.name}</h4>
                      <p className="text-sm text-white/60">{product.description}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-label block text-[10px] text-white/40">
                        Peak Revenue
                      </span>
                      <span className="font-display font-bold text-[#E8927C]">
                        {product.peakRevenue}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Made in Emirates Badge */}
      <div className="mt-8 flex justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="flex flex-col items-center"
        >
          <svg
            width="120"
            height="80"
            viewBox="0 0 120 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* UAE Flag */}
            <rect x="20" y="15" width="80" height="12" fill="#00732F" rx="2" />
            <rect x="20" y="27" width="80" height="12" fill="#FFFFFF" />
            <rect x="20" y="39" width="80" height="12" fill="#1A1A2E" />
            <rect x="20" y="15" width="20" height="36" fill="#EE2A35" rx="2" />
            {/* Decorative star */}
            <circle cx="60" cy="65" r="4" fill="#E8927C" />
          </svg>
          <span className="text-label mt-2 text-xs text-white/50">
            Made in the Emirates
          </span>
        </motion.div>
      </div>
    </section>
  );
}
