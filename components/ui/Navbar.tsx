"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navbarTransition, mobileMenuVariants, mobileMenuItemVariants } from "@/lib/animations";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Platform", href: "#platform" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Team", href: "#team" },
  { label: "Investors", href: "#investors" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-colors duration-400"
        initial="transparent"
        animate={isScrolled ? "solid" : "transparent"}
        variants={navbarTransition}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <MerovaLogo />
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => scrollToSection(link.href)}
                  className="text-sm font-medium text-white/80 transition-colors duration-300 hover:text-white"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <button
              onClick={() => scrollToSection("#contact")}
              className="rounded-lg bg-[#E8927C] px-5 py-2.5 text-sm font-semibold text-[#1A1A2E] transition-all duration-300 hover:bg-[#F0B5A0] hover:shadow-glow"
            >
              Request Materials
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="relative z-50 lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 text-white" />
            ) : (
              <Menu className="h-6 w-6 text-white" />
            )}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#1A1825]"
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileMenuVariants}
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link) => (
                <motion.button
                  key={link.label}
                  variants={mobileMenuItemVariants}
                  onClick={() => scrollToSection(link.href)}
                  className="font-display text-3xl font-semibold text-white transition-colors hover:text-[#E8927C]"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                variants={mobileMenuItemVariants}
                onClick={() => scrollToSection("#contact")}
                className="mt-4 rounded-lg bg-[#E8927C] px-8 py-3 text-lg font-semibold text-[#1A1A2E] transition-all duration-300 hover:bg-[#F0B5A0]"
              >
                Request Materials
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MerovaLogo() {
  return (
    <div className="flex items-center gap-3">
      {/* Abstract Logo Mark */}
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#E8927C]"
      >
        {/* Three interlocking rings representing the three verticals */}
        <circle
          cx="18"
          cy="12"
          r="8"
          stroke="#7B1F35"
          strokeWidth="2"
          fill="none"
        />
        <circle
          cx="12"
          cy="22"
          r="8"
          stroke="#E8927C"
          strokeWidth="2"
          fill="none"
        />
        <circle
          cx="24"
          cy="22"
          r="8"
          stroke="#3D3B5C"
          strokeWidth="2"
          fill="none"
        />
        {/* Central node */}
        <circle cx="18" cy="18" r="3" fill="#E8927C" />
      </svg>
      {/* Wordmark */}
      <span className="font-display text-xl font-bold tracking-tight text-white">
        MEROVA
      </span>
    </div>
  );
}
