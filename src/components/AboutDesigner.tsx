"use client";

import React from "react";
import { motion } from "framer-motion";
import { designerProfile } from "@/data/designer";
import FashionIllustration from "./FashionIllustration";

export default function AboutDesigner() {
  return (
    <section className="py-20 px-6 lg:px-10 bg-ivory/65 border-b border-oatmeal/60">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Editorial Portrait / Illustration & Mini Sketches */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="bg-cream border border-oatmeal p-4 shadow-md"
            >
              <FashionIllustration
                variant="croquis-study"
                placeholderLabel="UPLOAD: Designer Portrait / Editorial Photo"
                annotation="Atelier sketch — Shresth"
                className="aspect-[3/4] w-full"
              />
            </motion.div>

            {/* Small Collection of Original Sketches */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-cream border border-oatmeal p-2.5">
                <FashionIllustration
                  variant="draped-cape"
                  placeholderLabel="Sketch 01"
                  interactive={false}
                  className="aspect-[3/4] w-full"
                />
              </div>
              <div className="bg-cream border border-oatmeal p-2.5">
                <FashionIllustration
                  variant="cable-swatch"
                  placeholderLabel="Sketch 02"
                  interactive={false}
                  className="aspect-[3/4] w-full"
                />
              </div>
            </div>
          </div>

          {/* Right: Designer Introduction & Structured Placeholders */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-rust mb-3">
                About — Meet The Designer
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-chocolate leading-[1.06]">
                {designerProfile.aboutHeading}
              </h2>
            </div>

            <div className="space-y-6 text-base leading-relaxed text-chocolate/85">
              <div className="border-l-2 border-rust/60 pl-5">
                <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-rust mb-1.5">
                  Designer Introduction
                </h3>
                <p>{designerProfile.aboutIntro}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-cream/90 border border-oatmeal p-5">
                  <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-rust mb-2">
                    Educational Background
                  </h3>
                  <p className="text-sm text-chocolate/80">
                    {designerProfile.education}
                  </p>
                </div>

                <div className="bg-cream/90 border border-oatmeal p-5">
                  <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-rust mb-2">
                    Interest in Knitwear
                  </h3>
                  <p className="text-sm text-chocolate/80">
                    {designerProfile.knitwearInterest}
                  </p>
                </div>

                <div className="bg-cream/90 border border-oatmeal p-5">
                  <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-rust mb-2">
                    Design Philosophy
                  </h3>
                  <p className="text-sm text-chocolate/80">
                    {designerProfile.philosophy}
                  </p>
                </div>

                <div className="bg-cream/90 border border-oatmeal p-5">
                  <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-rust mb-2">
                    Creative Inspiration
                  </h3>
                  <p className="text-sm text-chocolate/80">
                    {designerProfile.inspiration}
                  </p>
                </div>
              </div>

              {/* Relevant Skills & Techniques */}
              <div className="bg-cream/90 border border-oatmeal p-5">
                <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-rust mb-3">
                  Skills &amp; Techniques (Editable Placeholders)
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-chocolate/80">
                  {designerProfile.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-rust" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* MY DESIGN LANGUAGE */}
            <div className="pt-4 border-t border-oatmeal">
              <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-chocolate/70 mb-4">
                MY DESIGN LANGUAGE
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {designerProfile.designLanguage.map((word) => (
                  <span
                    key={word}
                    className="px-4 py-2 bg-cream border border-chocolate/25 font-mono text-xs tracking-[0.2em] text-chocolate hover:border-rust hover:text-rust transition-colors"
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
