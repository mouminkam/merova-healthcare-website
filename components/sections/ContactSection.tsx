"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem, viewportOptions } from "@/lib/animations";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    inquiry: "investor",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`${formData.inquiry.charAt(0).toUpperCase() + formData.inquiry.slice(1)} Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nOrganization: ${formData.organization}\nEmail: ${formData.email}\nInquiry Type: ${formData.inquiry}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:info@merova.healthcare?subject=${subject}&body=${body}`;
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-[#1A1825] py-24 md:py-32"
    >
      <div className="mx-auto max-w-3xl px-6">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          className="mb-12 text-center"
        >
          <span className="text-label mb-4 inline-block text-[#E8927C]">
            Get in Touch
          </span>
          <h2 className="font-display text-display-lg text-white">
            Connect With Merova
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/60">
            For investor inquiries, partnership discussions, or media relations.
          </p>
        </motion.div>

        {/* Investment Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="mb-12 rounded-xl border border-[#E8927C]/20 bg-[#2E2B3D] p-6 text-center"
        >
          <p className="text-white/80">
            <span className="font-semibold text-[#E8927C]">$1,000,000</span>{" "}
            minimum investment
            <span className="mx-3 text-white/30">·</span>
            First close: <span className="font-semibold text-white">$40M</span>
            <span className="mx-3 text-white/30">·</span>
            Hard cap: <span className="font-semibold text-white">$110M</span>
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="space-y-6"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <motion.div variants={staggerItem}>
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
            </motion.div>

            <motion.div variants={staggerItem}>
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
            </motion.div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <motion.div variants={staggerItem}>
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
            </motion.div>

            <motion.div variants={staggerItem}>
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
            </motion.div>
          </div>

          <motion.div variants={staggerItem}>
            <label
              htmlFor="message"
              className="text-label mb-2 block text-xs text-white/60"
            >
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              required
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full resize-none rounded-lg border border-white/10 bg-[#2E2B3D] px-4 py-3 text-white placeholder-white/30 transition-colors focus:border-[#E8927C] focus:outline-none"
              placeholder="Your message..."
            />
          </motion.div>

          <motion.div variants={staggerItem} className="text-center">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-lg bg-[#E8927C] px-8 py-4 font-semibold text-[#1A1A2E] transition-all duration-300 hover:bg-[#F0B5A0] hover:shadow-glow"
            >
              Send Message
            </button>
          </motion.div>
        </motion.form>

        {/* Footer Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-16 border-t border-white/10 pt-8 text-center"
        >
          <p className="text-sm text-white/40">
            Merova Healthcare Holding Limited · Abu Dhabi, UAE · Legal counsel:
            Morgan Lewis · © 2026 All Rights Reserved
          </p>

          {/* Made in Emirates */}
          <div className="mt-6 flex justify-center">
            <div className="flex flex-col items-center">
              <svg
                width="60"
                height="40"
                viewBox="0 0 60 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="10" y="5" width="40" height="8" fill="#00732F" rx="1" />
                <rect x="10" y="13" width="40" height="8" fill="#FFFFFF" />
                <rect x="10" y="21" width="40" height="8" fill="#1A1A2E" />
                <rect x="10" y="5" width="12" height="24" fill="#EE2A35" rx="1" />
                <circle cx="30" cy="35" r="2" fill="#E8927C" />
              </svg>
              <span className="text-label mt-1 text-[8px] text-white/30">
                Made in the Emirates
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
