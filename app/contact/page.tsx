"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    inquiry: "investor",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `${formData.inquiry.charAt(0).toUpperCase() + formData.inquiry.slice(1)} Inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nOrganization: ${formData.organization}\nEmail: ${formData.email}\nInquiry Type: ${formData.inquiry}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:info@merova.healthcare?subject=${subject}&body=${body}`;
  };

  return (
    <main className="relative min-h-screen bg-[#1A1825]">
      <Navbar />

      <section className="px-6 pb-24 pt-32">
        <div className="mx-auto max-w-2xl">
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
              Get in Touch
            </motion.span>

            <motion.h1
              variants={staggerItem}
              className="font-display mb-6 text-4xl font-bold text-white md:text-5xl"
            >
              Connect With Merova
            </motion.h1>

            <motion.p
              variants={staggerItem}
              className="mb-8 text-lg text-white/60"
            >
              For investor inquiries, partnership discussions, or media
              relations.
            </motion.p>

            {/* Investment Info */}
            <motion.div
              variants={staggerItem}
              className="mb-8 rounded-xl border border-[#E8927C]/20 bg-[#2E2B3D] p-6"
            >
              <p className="text-center text-white/80">
                <span className="font-semibold text-[#E8927C]">$1,000,000</span>{" "}
                minimum investment
                <span className="mx-3 text-white/30">·</span>
                First close:{" "}
                <span className="font-semibold text-white">$40M</span>
                <span className="mx-3 text-white/30">·</span>
                Hard cap: <span className="font-semibold text-white">$110M</span>
              </p>
            </motion.div>

            {/* Contact Form */}
            <motion.form
              onSubmit={handleSubmit}
              variants={staggerItem}
              className="space-y-6"
            >
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="text-label mb-2 block text-xs text-white/60"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#2E2B3D] px-4 py-3 text-white placeholder-white/30 transition-colors focus:border-[#E8927C] focus:outline-none"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="organization"
                    className="text-label mb-2 block text-xs text-white/60"
                  >
                    Organization
                  </label>
                  <input
                    type="text"
                    id="organization"
                    required
                    value={formData.organization}
                    onChange={(e) =>
                      setFormData({ ...formData, organization: e.target.value })
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#2E2B3D] px-4 py-3 text-white placeholder-white/30 transition-colors focus:border-[#E8927C] focus:outline-none"
                    placeholder="Your organization"
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="text-label mb-2 block text-xs text-white/60"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#2E2B3D] px-4 py-3 text-white placeholder-white/30 transition-colors focus:border-[#E8927C] focus:outline-none"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry"
                    className="text-label mb-2 block text-xs text-white/60"
                  >
                    Nature of Inquiry
                  </label>
                  <select
                    id="inquiry"
                    value={formData.inquiry}
                    onChange={(e) =>
                      setFormData({ ...formData, inquiry: e.target.value })
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#2E2B3D] px-4 py-3 text-white transition-colors focus:border-[#E8927C] focus:outline-none"
                  >
                    <option value="investor">Investor</option>
                    <option value="partnership">Partnership</option>
                    <option value="media">Media</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="text-label mb-2 block text-xs text-white/60"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full resize-none rounded-lg border border-white/10 bg-[#2E2B3D] px-4 py-3 text-white placeholder-white/30 transition-colors focus:border-[#E8927C] focus:outline-none"
                  placeholder="Your message..."
                />
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-lg bg-[#E8927C] px-8 py-4 font-semibold text-[#1A1A2E] transition-all duration-300 hover:bg-[#F0B5A0] hover:shadow-glow"
                >
                  Send Message
                </button>
              </div>
            </motion.form>

            {/* Contact Info */}
            <motion.div
              variants={staggerItem}
              className="mt-12 text-center text-sm text-white/40"
            >
              <p>Merova Healthcare Holding Limited</p>
              <p>Abu Dhabi, UAE · ADGM Structure</p>
              <p className="mt-2">Legal counsel: Morgan Lewis</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
