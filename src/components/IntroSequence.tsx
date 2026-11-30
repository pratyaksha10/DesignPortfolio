"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroSequence() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      window.dispatchEvent(new Event("shresth_intro_done"));
      return;
    }

    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
      window.dispatchEvent(new Event("shresth_intro_done"));
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  const handleSkip = () => {
    setVisible(false);
    window.dispatchEvent(new Event("shresth_intro_done"));
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 h-[100dvh] z-50 flex flex-col items-center justify-center bg-charcoal text-cream px-6 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] overflow-hidden"
        >
          {/* Subtle atelier grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(to right, #DDD0BE 1px, transparent 1px), linear-gradient(to bottom, #DDD0BE 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />

          {/* Animated Continuous Knit Thread */}
          <svg
            viewBox="0 0 640 160"
            className="w-full max-w-xl h-32 mb-5 relative z-10"
            fill="none"
          >
            <motion.path
              d="M 10 95 C 95 95, 130 22, 205 22 C 280 22, 265 132, 205 132 C 145 132, 175 80, 315 80 C 425 80, 445 36, 495 80 C 545 124, 585 80, 630 80"
              stroke="#9E4F37"
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M 20 112 C 145 126, 245 48, 360 90 C 470 130, 540 58, 625 88"
              stroke="#DDD0BE"
              strokeWidth="1"
              strokeDasharray="4 6"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.65 }}
              transition={{ duration: 1.7, delay: 0.2, ease: "easeOut" }}
            />
          </svg>

          {/* Wordmark Reveal */}
          <div className="relative z-10 text-center overflow-hidden">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="font-mono text-[10px] tracking-[0.38em] text-oatmeal/80 uppercase mb-3"
            >
              NIFT, New Delhi · KD-7 · 2026
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-5xl sm:text-7xl tracking-[0.28em] text-cream font-light"
            >
              SHRESTH
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="font-hand text-2xl sm:text-3xl text-oatmeal mt-3"
            >
              Design • Innovation • Functionality
            </motion.p>
          </div>

          {/* Progress Thread Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2.4, ease: "easeInOut" }}
            className="mt-10 h-[1px] w-44 bg-rust origin-left"
          />

          {/* Skip Button */}
          <button
            type="button"
            onClick={handleSkip}
            className="mt-6 font-mono text-[10px] tracking-[0.26em] uppercase text-oatmeal/75 hover:text-cream border border-oatmeal/25 hover:border-oatmeal px-5 py-2 transition-colors"
          >
            Enter Portfolio →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
