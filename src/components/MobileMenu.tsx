"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useProjectOverlay } from "./ProjectOverlayContext";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const { openProject, closeProject } = useProjectOverlay();

  const toggle = (key: string) =>
    setExpanded((prev) => (prev === key ? null : key));

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 h-[100dvh] z-40 bg-charcoal text-cream flex flex-col justify-between px-6 sm:px-8 pt-[calc(5.5rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))] overflow-y-auto overscroll-contain lg:hidden"
        >
          <nav className="flex flex-col gap-5">
            <a
              href="#home"
              onClick={() => {
                closeProject();
                onClose();
              }}
              className="font-serif text-3xl tracking-[0.12em] text-cream hover:text-oatmeal transition-colors"
            >
              HOME
            </a>

            <a
              href="#about"
              onClick={() => {
                closeProject();
                onClose();
              }}
              className="font-serif text-3xl tracking-[0.12em] text-cream hover:text-oatmeal transition-colors"
            >
              ABOUT
            </a>

            {/* PORTFOLIO expandable */}
            <div>
              <div className="flex items-center justify-between">
                <a
                  href="#portfolio"
                  onClick={() => {
                    closeProject();
                    onClose();
                  }}
                  className="font-serif text-3xl tracking-[0.12em] text-cream hover:text-oatmeal transition-colors"
                >
                  PORTFOLIO
                </a>
                <button
                  type="button"
                  onClick={() => toggle("portfolio")}
                  aria-label="Toggle portfolio links"
                  className="p-2 text-oatmeal"
                >
                  <ChevronDown
                    className={`h-5 w-5 transition-transform ${expanded === "portfolio" ? "rotate-180" : ""
                      }`}
                  />
                </button>
              </div>
              <AnimatePresence>
                {expanded === "portfolio" && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden pl-4 pt-2 flex flex-col gap-2 border-l border-rust/50 ml-1"
                  >
                    {[
                      {
                        slug: "neural-reflex-table-tennis-sportswear",
                        label: "01 · Neural Reflex",
                      },
                      { slug: "prahar-boxing-costume", label: "02 · Prahar" },
                      { slug: "sutra-hand-flat-knitting", label: "03 · Sutra" },
                      { slug: "jhalak-print-design", label: "04 · Jhalak" },
                      {
                        slug: "warangal-illustration-series",
                        label: "05 · Illustrations",
                      },
                    ].map((item) => (
                      <button
                        key={item.slug}
                        type="button"
                        onClick={() => {
                          openProject(item.slug);
                          onClose();
                        }}
                        className="text-left text-sm tracking-[0.12em] uppercase text-oatmeal hover:text-cream py-1"
                      >
                        {item.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href="#process"
              onClick={() => {
                closeProject();
                onClose();
              }}
              className="font-serif text-3xl tracking-[0.12em] text-cream hover:text-oatmeal transition-colors"
            >
              PROCESS
            </a>

            <a
              href="#lookbook"
              onClick={() => {
                closeProject();
                onClose();
              }}
              className="font-serif text-3xl tracking-[0.12em] text-cream hover:text-oatmeal transition-colors"
            >
              LOOKBOOK
            </a>

            <a
              href="#contact"
              onClick={() => {
                closeProject();
                onClose();
              }}
              className="font-serif text-3xl tracking-[0.12em] text-cream hover:text-oatmeal transition-colors"
            >
              CONTACT
            </a>
          </nav>

          <div className="pt-8 border-t border-oatmeal/20">
            <p className="font-hand text-xl text-oatmeal">
              Design • Innovation • Functionality
            </p>
            <p className="font-mono text-[10px] tracking-[0.25em] text-oatmeal/60 uppercase mt-2">
              SHRESTH — NIFT DELHI · Knitwear Design · 2026
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
