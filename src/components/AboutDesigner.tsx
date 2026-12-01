"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { designerProfile } from "@/data/designer";

type AboutTab = "education" | "experience" | "skills";

const tabs: { key: AboutTab; label: string }[] = [
  { key: "education", label: "Education & Ethos" },
  { key: "experience", label: "Experience" },
  { key: "skills", label: "Skills & Honours" },
];

interface SoftwareItem {
  id: string;
  name: string;
  renderIcon: () => React.ReactNode;
}

const softwareLogos: SoftwareItem[] = [
  {
    id: "ai",
    name: "Adobe Illustrator",
    renderIcon: () => (
      <div className="w-12 h-12 rounded-xl bg-[#330000] border border-[#FF9A00]/35 flex items-center justify-center shadow-sm">
        <span className="font-sans font-bold text-xl tracking-tight text-[#FF9A00]">
          Ai
        </span>
      </div>
    ),
  },
  {
    id: "lr",
    name: "Adobe Lightroom",
    renderIcon: () => (
      <div className="w-12 h-12 rounded-xl bg-[#001E36] border border-[#31A8FF]/35 flex items-center justify-center shadow-sm">
        <span className="font-sans font-bold text-xl tracking-tight text-[#31A8FF]">
          Lr
        </span>
      </div>
    ),
  },
  {
    id: "procreate",
    name: "Procreate",
    renderIcon: () => (
      <div className="w-12 h-12 rounded-xl bg-[#1C1C1E] border border-white/10 flex items-center justify-center shadow-sm p-2">
        <svg viewBox="0 0 36 36" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="procreateStroke" x1="4" y1="30" x2="32" y2="6" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="38%" stopColor="#A855F7" />
              <stop offset="70%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#FACC15" />
            </linearGradient>
          </defs>
          <path
            d="M5 29 C 11 25, 16 14, 30 7 C 24 16, 18 25, 8 30 Z"
            fill="url(#procreateStroke)"
          />
        </svg>
      </div>
    ),
  },
  {
    id: "pr",
    name: "Adobe Premiere Pro",
    renderIcon: () => (
      <div className="w-12 h-12 rounded-xl bg-[#00005B] border border-[#9999FF]/35 flex items-center justify-center shadow-sm">
        <span className="font-sans font-bold text-xl tracking-tight text-[#9999FF]">
          Pr
        </span>
      </div>
    ),
  },
  {
    id: "clo",
    name: "CLO Virtual Fashion",
    renderIcon: () => (
      <div className="w-12 h-12 rounded-xl bg-white border border-oatmeal flex flex-col items-center justify-center shadow-sm px-1">
        <span className="font-mono font-bold text-[11px] tracking-[0.14em] text-charcoal leading-none">
          CLO
        </span>
        <span className="font-mono text-[5.5px] tracking-[0.06em] text-chocolate/65 uppercase mt-1 leading-none">
          3D Fashion
        </span>
      </div>
    ),
  },
  {
    id: "canva",
    name: "Canva",
    renderIcon: () => (
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center shadow-sm"
        style={{
          background: "linear-gradient(135deg, #00C4CC 0%, #5A32FA 55%, #7D2AE8 100%)",
        }}
      >
        <span className="font-hand font-bold text-lg text-white tracking-tight">
          Canva
        </span>
      </div>
    ),
  },
  {
    id: "id",
    name: "Adobe InDesign",
    renderIcon: () => (
      <div className="w-12 h-12 rounded-xl bg-[#49021F] border border-[#FF3366]/35 flex items-center justify-center shadow-sm">
        <span className="font-sans font-bold text-xl tracking-tight text-[#FF3366]">
          Id
        </span>
      </div>
    ),
  },
  {
    id: "ps",
    name: "Adobe Photoshop",
    renderIcon: () => (
      <div className="w-12 h-12 rounded-xl bg-[#001E36] border border-[#31A8FF]/35 flex items-center justify-center shadow-sm">
        <span className="font-sans font-bold text-xl tracking-tight text-[#31A8FF]">
          Ps
        </span>
      </div>
    ),
  },
];

export default function AboutDesigner() {
  const [activeTab, setActiveTab] = useState<AboutTab>("education");

  return (
    <section
      id="about"
      className="py-12 sm:py-14 px-6 lg:px-10 atelier-bg-linen border-b border-oatmeal/60 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Aligned Section Header & Single Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: About Me Intro + Animated Software Toolkit */}
          <div className="lg:col-span-5 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5 }}
            >
              <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-rust mb-2">
                About Me
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-chocolate leading-[1.06]">
                {designerProfile.aboutHeading}
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="border-l-2 border-rust/70 pl-4 py-0.5"
            >
              <p className="text-sm sm:text-base leading-relaxed text-chocolate/85">
                {designerProfile.aboutIntro}
              </p>
            </motion.div>

            {/* Animated Software Toolkit Logos */}
            <div className="bg-cream/85 border border-oatmeal p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-mono text-[10px] tracking-[0.24em] uppercase text-rust">
                  Software Toolkit
                </h3>
                <span className="font-hand text-base text-chocolate/65">
                  Digital &amp; 3D Craft
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5 justify-items-center">
                {softwareLogos.map((sw, idx) => (
                  <motion.div
                    key={sw.id}
                    initial={{ opacity: 0, y: 14, scale: 0.85 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.06,
                      type: "spring",
                      stiffness: 220,
                      damping: 18,
                    }}
                    whileHover={{
                      y: -5,
                      scale: 1.08,
                      rotate: idx % 2 === 0 ? -3 : 3,
                    }}
                    className="group flex flex-col items-center gap-1.5 cursor-default"
                    title={sw.name}
                  >
                    <motion.div
                      animate={{ y: [0, -3, 0] }}
                      transition={{
                        duration: 3.2 + (idx % 3) * 0.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: idx * 0.25,
                      }}
                    >
                      {sw.renderIcon()}
                    </motion.div>
                    <span className="font-mono text-[8px] tracking-[0.1em] uppercase text-chocolate/65 group-hover:text-rust transition-colors text-center leading-tight">
                      {sw.name.replace("Adobe ", "").replace(" Virtual Fashion", "")}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Aligned Minimal Tabs */}
          <div className="lg:col-span-7 space-y-4">
            <div
              role="tablist"
              aria-label="Designer background details"
              className="flex flex-wrap gap-2 border-b border-oatmeal/70 pb-3"
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-3 sm:px-4 py-2 font-mono text-[9px] sm:text-[10px] tracking-[0.14em] sm:tracking-[0.2em] uppercase border transition-all duration-300 ${
                      isActive
                        ? "bg-charcoal text-cream border-charcoal"
                        : "bg-cream/80 text-chocolate/75 border-oatmeal hover:border-rust hover:text-rust"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {activeTab === "education" && (
                <motion.div
                  key="education"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                >
                  <div className="bg-cream/90 border border-oatmeal p-5">
                    <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-rust mb-2">
                      Education
                    </h3>
                    <p className="font-serif text-xl text-chocolate">
                      {designerProfile.education.institution}
                    </p>
                    <p className="text-sm text-chocolate/85 font-medium mt-0.5">
                      {designerProfile.education.degree} ·{" "}
                      {designerProfile.education.details}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-chocolate/75">
                      {designerProfile.education.schooling.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-cream/90 border border-oatmeal p-5 flex flex-col justify-between">
                    <div>
                      <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-rust mb-2">
                        Design Philosophy
                      </h3>
                      <p className="text-sm leading-relaxed text-chocolate/80">
                        {designerProfile.philosophy}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-oatmeal/60 flex items-center justify-between text-xs text-chocolate/80">
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-rust">
                        Languages
                      </span>
                      <span>{designerProfile.languages.join(" · ")}</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "experience" && (
                <motion.div
                  key="experience"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="bg-cream/90 border border-oatmeal p-5 sm:p-6 space-y-4"
                >
                  {designerProfile.experience.map((exp, i) => (
                    <motion.div
                      key={exp.title}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.06 }}
                      className="pb-4 last:pb-0 border-b last:border-b-0 border-oatmeal/60"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-serif text-lg sm:text-xl text-chocolate">
                          {exp.title} | {exp.organization}
                        </h3>
                        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-rust">
                          {exp.duration ? `${exp.duration} · ` : ""}
                          {exp.year}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-chocolate/80 mt-1">
                        {exp.description}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {activeTab === "skills" && (
                <motion.div
                  key="skills"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="space-y-5"
                >
                  <div className="bg-cream/90 border border-oatmeal p-5">
                    <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-rust mb-3">
                      Achievements
                    </h3>
                    <ul className="space-y-2 text-sm text-chocolate/80">
                      {designerProfile.achievements.map((a) => (
                        <li key={a} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rust" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-cream/90 border border-oatmeal p-5">
                    <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-rust mb-3">
                      Technical Skills
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {designerProfile.skills.map((skill) => (
                        <span
                          key={skill}
                          className="font-mono text-[10px] tracking-[0.12em] uppercase px-2.5 py-1 bg-ivory text-chocolate/80 border border-oatmeal/70"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Creative Animated Atelier Stitch Rhythm */}
            <div className="pt-1">
              <div className="bg-cream/85 border border-oatmeal/80 px-3.5 sm:px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-rust">
                    Atelier Rhythm
                  </span>
                  <span className="font-hand text-base text-chocolate/70">
                    Knit · Texture · Form
                  </span>
                </div>

                {/* Animated interlocking knit-loop gauge bars */}
                <div className="flex items-end gap-1.5 h-5" aria-hidden="true">
                  {[0.55, 0.9, 0.65, 1, 0.7, 0.85, 0.5, 0.95, 0.6].map((h, i) => (
                    <motion.span
                      key={i}
                      animate={{
                        scaleY: [h, 1, h * 0.55, h],
                        opacity: [0.55, 1, 0.65, 0.55],
                      }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.14,
                      }}
                      className={`w-1 h-5 origin-bottom rounded-full ${
                        i % 3 === 0
                          ? "bg-rust"
                          : i % 3 === 1
                          ? "bg-chocolate/70"
                          : "bg-olive"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
