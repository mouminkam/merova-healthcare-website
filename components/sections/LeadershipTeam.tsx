"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, viewportOptions } from "@/lib/animations";

const teamMembers = [
  {
    name: "Ajit Rao",
    role: "Director",
    bio: "Manufacturing & MedTech investment expertise, UAE",
    initials: "AR",
  },
  {
    name: "Dr. Josh Kriesel",
    role: "Director",
    bio: "25+ years in medical devices & pharma, 25+ patents, raised >$300M globally",
    initials: "JK",
  },
  {
    name: "Dr. Atef Albitar",
    role: "Director",
    bio: "Veteran medical doctor, healthcare management, MENA operations",
    initials: "AA",
  },
  {
    name: "Darshan Desai",
    role: "Investment Committee",
    bio: "Chartered accountant, $1B+ financial transactions",
    initials: "DD",
  },
  {
    name: "Madhukar Tana",
    role: "Investment Committee",
    bio: "Healthcare executive, co-founder of Pharmax (sold to ADQ 2023)",
    initials: "MT",
  },
  {
    name: "Rabih Khoury",
    role: "Investment Committee",
    bio: "General Partner at MEVP, US$5B+ in transactions, US$2B+ raised across MENA",
    initials: "RK",
  },
];

export function LeadershipTeam() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      id="team"
      className="relative bg-[#1A1825] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          className="mb-16 text-center"
        >
          <span className="text-label mb-4 inline-block text-[#E8927C]">
            Leadership
          </span>
          <h2 className="font-display text-display-lg text-white">
            The Team
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/60">
            Seasoned executives with deep expertise in MedTech, healthcare
            investment, and GCC market operations.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, index) => (
            <TeamCard
              key={member.name}
              member={member}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface TeamCardProps {
  member: (typeof teamMembers)[0];
  index: number;
  isInView: boolean;
}

function TeamCard({ member, index, isInView }: TeamCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
      whileHover={{
        backgroundColor: "rgba(123, 31, 53, 0.1)",
      }}
      className="group rounded-xl border border-[#7B1F35]/20 bg-[#2E2B3D] p-6 transition-all duration-300"
    >
      {/* Avatar */}
      <div className="mb-4 flex items-start justify-between">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#7B1F35]/30 bg-[#1A1825]">
          <span className="font-display text-xl font-bold text-[#E8927C]">
            {member.initials}
          </span>
        </div>
        {/* Role badge */}
        <span
          className={`text-label rounded-full px-3 py-1 text-[10px] ${
            member.role === "Director"
              ? "bg-[#7B1F35] text-white"
              : "bg-[#3D3B5C] text-white"
          }`}
        >
          {member.role}
        </span>
      </div>

      {/* Info */}
      <h3 className="mb-1 font-display text-xl font-bold text-white">
        {member.name}
      </h3>
      <p className="text-sm leading-relaxed text-white/60">{member.bio}</p>
    </motion.div>
  );
}
