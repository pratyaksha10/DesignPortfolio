"use client";

import React from "react";
import { motion } from "framer-motion";
import { materialStudies } from "@/data/materials";

export default function MaterialResearch() {
  return (
    <section className="py-20 px-6 lg:px-10 bg-wool/55 border-t border-oatmeal/80 relative overflow-hidden">
      {/* Subtle botanical SVG motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 320"
        className="pointer-events-none absolute -right-10 top-10 w-64 h-80 opacity-15"
        fill="none"
      >
        <path
          d="M130 300 C 130 220, 120 140, 140 30"
          stroke="#74785C"
          strokeWidth="2"
        />
        <path
          d="M132 190 C 90 170, 75 135, 95 115 C 120 125, 130 160, 132 190 Z"
          stroke="#74785C"
          strokeWidth="1.5"
        />
        <path
          d="M135 135 C 175 115, 190 80, 170 60 C 145 70, 138 105, 135 135 Z"
          stroke="#74785C"
          strokeWidth="1.5"
        />
      </svg>

      <div className="mx-auto max-w-7xl relative">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-olive mb-3">
            Sustainable Knitwear &amp; Material Research
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-chocolate">
            Fibre, Origin &amp; Natural Palette Studies
          </h2>
          <p className="mt-4 text-sm sm:text-base text-chocolate/80 leading-relaxed">
            Dedicated space for yarn balls, raw fibres, fabric swatches, and
            material research documented in Shresth&apos;s portfolio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {materialStudies.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-cream border border-oatmeal p-5 flex flex-col justify-between"
            >
              <div>
                {/* Yarn & Swatch Visual Representation */}
                <div
                  className="aspect-[4/3] mb-5 border border-oatmeal/70 flex flex-col items-center justify-center p-4 text-center relative overflow-hidden"
                  style={{ backgroundColor: item.swatchHex }}
                >
                  <div
                    className="h-14 w-14 rounded-full border border-chocolate/25 mb-3 shadow-inner"
                    style={{ backgroundColor: item.secondaryHex }}
                  />
                  <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-chocolate/75">
                    {item.placeholderLabel}
                  </span>
                </div>

                <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-olive">
                  {item.category}
                </span>
                <h3 className="font-serif text-xl text-chocolate mt-1.5">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-chocolate/75">
                  {item.notes}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
