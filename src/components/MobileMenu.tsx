"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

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
          className="fixed inset-0 z-40 bg-charcoal text-cream flex flex-col justify-between px-8 pt-24 pb-10 overflow-y-auto lg:hidden"
        >
          {/* Decorative stitched yarn line */}
          <svg
            className="pointer-events-none absolute top-16 right-6 w-40 h-40 opacity-20"
            viewBox="0 0 200 200"
            fill="none"
          >
            <path
              d="M10 180 C 60 120, 140 160, 180 20"
              stroke="#DCCDB8"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
          </svg>

          <nav className="flex flex-col gap-5">
            <Link
              href="/"
              onClick={onClose}
              className="font-serif text-3xl tracking-[0.12em] text-cream hover:text-oatmeal transition-colors"
            >
              HOME
            </Link>

            <Link
              href="/about"
              onClick={onClose}
              className="font-serif text-3xl tracking-[0.12em] text-cream hover:text-oatmeal transition-colors"
            >
              ABOUT
            </Link>

            {/* PORTFOLIO expandable */}
            <div>
              <div className="flex items-center justify-between">
                <Link
                  href="/portfolio"
                  onClick={onClose}
                  className="font-serif text-3xl tracking-[0.12em] text-cream hover:text-oatmeal transition-colors"
                >
                  PORTFOLIO
                </Link>
                <button
                  type="button"
                  onClick={() => toggle("portfolio")}
                  aria-label="Toggle portfolio links"
                  className="p-2 text-oatmeal"
                >
                  <ChevronDown
                    className={`h-5 w-5 transition-transform ${
                      expanded === "portfolio" ? "rotate-180" : ""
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
                    <Link
                      href="/portfolio?category=Knitwear%20Collections"
                      onClick={onClose}
                      className="text-sm tracking-[0.15em] uppercase text-oatmeal hover:text-cream py-1"
                    >
                      Knitwear Collections
                    </Link>
                    <Link
                      href="/portfolio?category=Fashion%20Illustrations"
                      onClick={onClose}
                      className="text-sm tracking-[0.15em] uppercase text-oatmeal hover:text-cream py-1"
                    >
                      Fashion Illustrations
                    </Link>
                    <Link
                      href="/portfolio?category=Textile%20Experiments"
                      onClick={onClose}
                      className="text-sm tracking-[0.15em] uppercase text-oatmeal hover:text-cream py-1"
                    >
                      Textile Experiments
                    </Link>
                    <Link
                      href="/portfolio?category=Technical%20Development"
                      onClick={onClose}
                      className="text-sm tracking-[0.15em] uppercase text-oatmeal hover:text-cream py-1"
                    >
                      Technical Development
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* PROCESS expandable */}
            <div>
              <div className="flex items-center justify-between">
                <Link
                  href="/process"
                  onClick={onClose}
                  className="font-serif text-3xl tracking-[0.12em] text-cream hover:text-oatmeal transition-colors"
                >
                  PROCESS
                </Link>
                <button
                  type="button"
                  onClick={() => toggle("process")}
                  aria-label="Toggle process links"
                  className="p-2 text-oatmeal"
                >
                  <ChevronDown
                    className={`h-5 w-5 transition-transform ${
                      expanded === "process" ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
              <AnimatePresence>
                {expanded === "process" && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden pl-4 pt-2 flex flex-col gap-2 border-l border-rust/50 ml-1"
                  >
                    <Link
                      href="/process#inspiration"
                      onClick={onClose}
                      className="text-sm tracking-[0.15em] uppercase text-oatmeal hover:text-cream py-1"
                    >
                      Inspiration & Research
                    </Link>
                    <Link
                      href="/process#concept-development"
                      onClick={onClose}
                      className="text-sm tracking-[0.15em] uppercase text-oatmeal hover:text-cream py-1"
                    >
                      Moodboards
                    </Link>
                    <Link
                      href="/process#yarn-exploration"
                      onClick={onClose}
                      className="text-sm tracking-[0.15em] uppercase text-oatmeal hover:text-cream py-1"
                    >
                      Yarn & Material Exploration
                    </Link>
                    <Link
                      href="/process#technical-development"
                      onClick={onClose}
                      className="text-sm tracking-[0.15em] uppercase text-oatmeal hover:text-cream py-1"
                    >
                      Design Development
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/stitch-library"
              onClick={onClose}
              className="font-serif text-3xl tracking-[0.12em] text-cream hover:text-oatmeal transition-colors"
            >
              STITCH LIBRARY
            </Link>

            <Link
              href="/contact"
              onClick={onClose}
              className="font-serif text-3xl tracking-[0.12em] text-cream hover:text-oatmeal transition-colors"
            >
              CONTACT
            </Link>
          </nav>

          <div className="pt-8 border-t border-oatmeal/20">
            <p className="font-hand text-xl text-oatmeal">
              “Where yarn meets imagination.”
            </p>
            <p className="font-mono text-[10px] tracking-[0.25em] text-oatmeal/60 uppercase mt-2">
              SHRESTH — KNITWEAR DESIGN PORTFOLIO
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
