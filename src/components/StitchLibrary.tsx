"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search } from "lucide-react";
import { stitchLibrary, type StitchItem } from "@/data/stitches";
import StitchCard, { StitchDiagramSVG } from "./StitchCard";

export default function StitchLibrary() {
  const [selectedStitch, setSelectedStitch] = useState<StitchItem | null>(null);
  const [lensPos, setLensPos] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setLensPos({ x, y });
  };

  return (
    <section className="py-20 px-6 lg:px-10 bg-ivory/70 border-t border-b border-oatmeal/70">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-rust mb-3">
              Stitch Library — The Texture Lab
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-chocolate">
              Knitted Structures &amp; Surface Archive
            </h2>
          </div>
          <p className="font-hand text-xl text-rust max-w-sm">
            Hover to enlarge any sample; click to open the interactive
            magnifier and technical diagram.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {stitchLibrary.map((stitch) => (
            <StitchCard
              key={stitch.id}
              stitch={stitch}
              onSelect={setSelectedStitch}
            />
          ))}
        </div>
      </div>

      {/* Detailed Stitch Modal with Interactive Magnification */}
      <AnimatePresence>
        {selectedStitch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedStitch(null)}
            className="fixed inset-0 z-50 bg-charcoal/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-cream border border-oatmeal shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
            >
              <button
                type="button"
                aria-label="Close stitch detail"
                onClick={() => setSelectedStitch(null)}
                className="absolute top-4 right-4 z-10 h-9 w-9 flex items-center justify-center bg-cream/90 border border-oatmeal text-chocolate hover:text-rust"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Left: Interactive Magnification Lens */}
              <div
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setLensPos(null)}
                className="relative aspect-square p-8 flex items-center justify-center overflow-hidden cursor-crosshair border-b md:border-b-0 md:border-r border-oatmeal"
                style={{ backgroundColor: selectedStitch.swatchTone }}
              >
                <div
                  className="w-full h-full transition-transform duration-150"
                  style={
                    lensPos
                      ? {
                          transform: "scale(1.65)",
                          transformOrigin: `${lensPos.x}% ${lensPos.y}%`,
                        }
                      : undefined
                  }
                >
                  <StitchDiagramSVG
                    type={selectedStitch.diagramType}
                    accent={selectedStitch.accentTone}
                  />
                </div>
                <div className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-cream/90 px-2.5 py-1 border border-oatmeal font-mono text-[10px] tracking-[0.14em] uppercase text-chocolate/80">
                  <Search className="h-3 w-3 text-rust" />
                  Move cursor to magnify
                </div>
              </div>

              {/* Right: Stitch Info & Technical Diagram Notes */}
              <div className="p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-rust">
                    {selectedStitch.category}
                  </span>
                  <h3 className="font-serif text-3xl text-chocolate mt-2">
                    {selectedStitch.name}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-chocolate/85">
                    {selectedStitch.description}
                  </p>

                  <div className="mt-6 p-4 bg-ivory border border-oatmeal space-y-2">
                    <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-chocolate/70">
                      Technical &amp; Sample Slot
                    </div>
                    <p className="font-mono text-xs text-chocolate">
                      {selectedStitch.gaugeNote}
                    </p>
                    <p className="font-hand text-lg text-rust">
                      {selectedStitch.sampleStatus}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-oatmeal flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-chocolate/60">
                    The Texture Lab
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedStitch(null)}
                    className="font-mono text-xs tracking-[0.2em] uppercase text-rust hover:text-chocolate"
                  >
                    Close [ESC]
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
