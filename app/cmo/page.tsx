"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";

const products = [
  { name: "Readyfusor", description: "Drug device combination for acute pain", revenue: "$3M" },
  { name: "Zingo", description: "Drug device combination for needle stick pain", revenue: "$7M" },
  { name: "SmartScope", description: "AI diagnostics for cervical cancer", revenue: "$5M" },
  { name: "Revian Device", description: "LED hair growth system", revenue: "$15M" },
  { name: "Vermillion Axon", description: "Neurofeedback headset", revenue: "$15M" },
];

export default function CMOPage() {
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
              Manufacturing Vertical
            </motion.span>

            <motion.h1
              variants={staggerItem}
              className="font-display mb-6 text-4xl font-bold text-white md:text-6xl"
            >
              Merova CMO
            </motion.h1>

            <motion.p
              variants={staggerItem}
              className="mb-12 max-w-2xl text-lg leading-relaxed text-white/60"
            >
              We manufacture proprietary medical devices in Abu Dhabi — offering
              portfolio companies a credible, lower-cost GCC alternative to US
              and European CMOs while generating recurring operating dividends.
            </motion.p>

            <motion.div
              variants={staggerItem}
              className="grid gap-6 md:grid-cols-3"
            >
              <div className="rounded-xl border border-white/10 bg-[#2E2B3D] p-6">
                <span className="font-display text-3xl font-bold text-[#E8927C]">
                  15%
                </span>
                <p className="mt-2 text-sm text-white/60">Target IRR (Operating)</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#2E2B3D] p-6">
                <span className="font-display text-3xl font-bold text-[#E8927C]">
                  $45M
                </span>
                <p className="mt-2 text-sm text-white/60">Peak Revenue Pipeline</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#2E2B3D] p-6">
                <span className="font-display text-3xl font-bold text-[#E8927C]">
                  Abu Dhabi
                </span>
                <p className="mt-2 text-sm text-white/60">Headquarters</p>
              </div>
            </motion.div>

            <motion.div variants={staggerItem} className="mt-12">
              <h2 className="mb-6 font-display text-xl font-semibold text-white">
                Products in Manufacturing
              </h2>
              <div className="space-y-4">
                {products.map((product) => (
                  <div
                    key={product.name}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#2E2B3D] p-4"
                  >
                    <div>
                      <h3 className="font-semibold text-white">{product.name}</h3>
                      <p className="text-sm text-white/60">{product.description}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-label block text-[10px] text-white/40">
                        Peak Revenue
                      </span>
                      <span className="font-display font-bold text-[#E8927C]">
                        {product.revenue}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
