"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { designProcessStages } from "@/data/process";
import AnimatedYarn from "./AnimatedYarn";

export default function DesignProcess() {
  const [expandedId, setExpandedId] = useState<string | null>("inspiration");

  return (
    <section className="py-20 px-6 lg:px-10 bg-cream relative overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-rust mb-3">
              Process — From Idea to Knit
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-chocolate">
              Seven Stages of Knitwear Creation
            </h2>
          </div>
          <p className="font-hand text-xl text-rust max-w-sm">
            Following a single thread from first sketch to finished garment.
          </p>
        </div>

        <AnimatedYarn variant="loop" color="#A45D43" className="mb-12" />

        {/* Vertical Timeline with Continuous Yarn Line */}
        <div className="relative pl-6 sm:pl-12 border-l border-dashed border-rust/50 space-y-10">
          {designProcessStages.map((stage, idx) => {
            const isOpen = expandedId === stage.id;
            return (
              <motion.article
                key={stage.id}
                id={stage.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.55, delay: idx * 0.05 }}
                className="relative bg-ivory/65 border border-oatmeal p-6 sm:p-8 scroll-mt-28"
              >
                {/* Yarn Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] sm:-left-[55px] top-8 h-3.5 w-3.5 rounded-full border-2 border-cream shadow"
                  style={{ backgroundColor: stage.accentHex }}
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left: Stage Text & Expandable Notes */}
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-xs tracking-[0.26em] text-rust font-medium">
                        {stage.number}
                      </span>
                      <span className="h-[1px] w-6 bg-oatmeal" />
                      <span className="font-hand text-lg text-chocolate/75">
                        {stage.annotation}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl text-chocolate">
                      {stage.title}
                    </h3>
                    <p className="font-mono text-xs tracking-[0.14em] uppercase text-chocolate/65 mt-1">
                      {stage.subtitle}
                    </p>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-chocolate/85">
                      {stage.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : stage.id)}
                      className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-rust hover:text-chocolate transition-colors"
                    >
                      {isOpen ? (
                        <>
                          <Minus className="h-3.5 w-3.5" /> Hide Stage Notes
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" /> Expand Stage Notes
                        </>
                      )}
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 p-4 bg-cream border border-oatmeal text-sm text-chocolate/80 leading-relaxed">
                            {stage.expandedDetails}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Right: Overlapping Editorial Card Slot */}
                  <div className="lg:col-span-5 relative pt-2">
                    <div className="relative bg-cream border border-oatmeal p-4 shadow-sm">
                      <div className="aspect-[4/3] bg-wool/55 knit-grid-bg border border-oatmeal/70 flex flex-col items-center justify-center p-5 text-center">
                        <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-rust mb-2">
                          Stage {stage.number} Visual
                        </span>
                        <span className="font-serif text-lg text-chocolate">
                          {stage.placeholderLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
