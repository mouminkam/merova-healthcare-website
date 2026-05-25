"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function VenturesPage() {
  return (
    <main className="relative min-h-screen bg-[#1A1825]">
      <Navbar />

      <section className="px-6 pb-24 pt-32">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.span
              variants={staggerItem}
              className="text-label mb-4 inline-block text-[#E8927C]"
            >
              Investment Vertical
            </motion.span>

            <motion.h1
              variants={staggerItem}
              className="font-display mb-6 text-4xl font-bold text-white md:text-6xl"
            >
              Merova Ventures
            </motion.h1>

            <motion.p
              variants={staggerItem}
              className="mb-12 max-w-2xl text-lg leading-relaxed text-white/60"
            >
              We acquire meaningful equity stakes in proven, IP-backed MedTech
              companies at emerging-growth valuations — targeting 3–5× ROI and
              30–40% IRR through strategic equity exits.
            </motion.p>

            <motion.div
              variants={staggerItem}
              className="grid gap-6 md:grid-cols-3"
            >
              <div className="rounded-xl border border-white/10 bg-[#2E2B3D] p-6">
                <span className="font-display text-3xl font-bold text-[#E8927C]">
                  3–5×
                </span>
                <p className="mt-2 text-sm text-white/60">Target ROI</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#2E2B3D] p-6">
                <span className="font-display text-3xl font-bold text-[#E8927C]">
                  30–40%
                </span>
                <p className="mt-2 text-sm text-white/60">Target IRR</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#2E2B3D] p-6">
                <span className="font-display text-3xl font-bold text-[#E8927C]">
                  5
                </span>
                <p className="mt-2 text-sm text-white/60">Portfolio Companies</p>
              </div>
            </motion.div>

            <motion.div
              variants={staggerItem}
              className="mt-12 rounded-xl border border-[#7B1F35]/30 bg-[#7B1F35]/10 p-8"
            >
              <h2 className="mb-4 font-display text-xl font-semibold text-white">
                Investment Thesis
              </h2>
              <ul className="space-y-3 text-white/70">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#E8927C]" />
                  Focus on proven, IP-backed MedTech companies with regulatory
                  clearance
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#E8927C]" />
                  Target emerging-growth stage valuations for optimal entry
                  points
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#E8927C]" />
                  Leverage Merova platform for accelerated value creation
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
