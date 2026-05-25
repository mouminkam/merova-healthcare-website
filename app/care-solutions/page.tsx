"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function CareSolutionsPage() {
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
              Distribution Vertical
            </motion.span>

            <motion.h1
              variants={staggerItem}
              className="font-display mb-6 text-4xl font-bold text-white md:text-6xl"
            >
              Merova Care Solutions
            </motion.h1>

            <motion.p
              variants={staggerItem}
              className="mb-12 max-w-2xl text-lg leading-relaxed text-white/60"
            >
              We commercialize innovative healthcare products across GCC and
              MENA — unlocking a market that global companies consistently
              underestimate, where pricing is often comparable to Western
              markets.
            </motion.p>

            <motion.div
              variants={staggerItem}
              className="grid gap-6 md:grid-cols-3"
            >
              <div className="rounded-xl border border-white/10 bg-[#2E2B3D] p-6">
                <span className="font-display text-3xl font-bold text-[#E8927C]">
                  $930M+
                </span>
                <p className="mt-2 text-sm text-white/60">Peak Revenue Pipeline</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#2E2B3D] p-6">
                <span className="font-display text-3xl font-bold text-[#E8927C]">
                  GCC + MENA
                </span>
                <p className="mt-2 text-sm text-white/60">Market Coverage</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#2E2B3D] p-6">
                <span className="font-display text-3xl font-bold text-[#E8927C]">
                  15%
                </span>
                <p className="mt-2 text-sm text-white/60">Target IRR (Operating)</p>
              </div>
            </motion.div>

            <motion.div
              variants={staggerItem}
              className="mt-12 rounded-xl border border-[#3D3B5C]/50 bg-[#3D3B5C]/20 p-8"
            >
              <h2 className="mb-4 font-display text-xl font-semibold text-white">
                Flagship Product: Socazolimab
              </h2>
              <p className="mb-4 text-white/70">
                Cervical cancer monoclonal antibody with exclusive distribution
                rights in GCC and India.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="rounded-lg bg-[#2E2B3D] px-4 py-2">
                  <span className="text-label block text-[10px] text-white/40">
                    Peak Revenue Projection
                  </span>
                  <span className="font-display font-bold text-[#E8927C]">
                    $450M
                  </span>
                </div>
                <div className="rounded-lg bg-[#2E2B3D] px-4 py-2">
                  <span className="text-label block text-[10px] text-white/40">
                    Markets
                  </span>
                  <span className="font-semibold text-white">India + MENA</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={staggerItem}
              className="mt-8 rounded-xl border border-white/10 bg-[#2E2B3D] p-8"
            >
              <h2 className="mb-4 font-display text-xl font-semibold text-white">
                Market Opportunity
              </h2>
              <ul className="space-y-3 text-white/70">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#E8927C]" />
                  Direct access to underserved GCC and Indian markets
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#E8927C]" />
                  Western-comparable pricing in rapidly growing markets
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#E8927C]" />
                  Established regulatory and distribution partnerships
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
