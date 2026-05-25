"use client";

import { motion } from "framer-motion";
import { fadeUp, viewportOptions } from "@/lib/animations";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#1A1825] px-6 py-12">
      <motion.div
        className="mx-auto max-w-7xl"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOptions}
        variants={fadeUp}
      >
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
          {/* Logo and Info */}
          <div className="flex flex-col items-center gap-4 lg:items-start">
            <div className="flex items-center gap-3">
              <svg
                width="32"
                height="32"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="18" cy="12" r="8" stroke="#7B1F35" strokeWidth="2" fill="none" />
                <circle cx="12" cy="22" r="8" stroke="#E8927C" strokeWidth="2" fill="none" />
                <circle cx="24" cy="22" r="8" stroke="#3D3B5C" strokeWidth="2" fill="none" />
                <circle cx="18" cy="18" r="3" fill="#E8927C" />
              </svg>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                MEROVA
              </span>
            </div>
            <p className="text-sm text-[#6B6B8A]">
              Merova Healthcare Holding Limited
            </p>
            <p className="text-sm text-[#6B6B8A]">
              Abu Dhabi, UAE · ADGM Structure
            </p>
          </div>

          {/* Made in Emirates Badge */}
          <div className="flex flex-col items-center gap-2">
            <MadeInEmiratesBadge />
          </div>

          {/* Legal */}
          <div className="flex flex-col items-center gap-2 text-center lg:items-end lg:text-right">
            <p className="text-sm text-[#6B6B8A]">
              Legal counsel: Morgan Lewis
            </p>
            <p className="text-sm text-[#6B6B8A]">
              © 2026 Merova Healthcare Holding Ltd. All Rights Reserved.
            </p>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}

function MadeInEmiratesBadge() {
  return (
    <motion.div
      className="flex flex-col items-center gap-2"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={viewportOptions}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <svg
        width="80"
        height="50"
        viewBox="0 0 80 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* UAE Flag Colors */}
        <rect x="10" y="10" width="60" height="8" fill="#00732F" rx="1" />
        <rect x="10" y="18" width="60" height="8" fill="#FFFFFF" rx="0" />
        <rect x="10" y="26" width="60" height="8" fill="#1A1A2E" rx="0" />
        <rect x="10" y="10" width="15" height="24" fill="#EE2A35" rx="1" />
        {/* Star accent */}
        <circle cx="40" cy="44" r="3" fill="#E8927C" />
      </svg>
      <span className="text-label text-[10px] text-[#6B6B8A]">
        Made in the Emirates
      </span>
    </motion.div>
  );
}
