"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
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

          {/* Animated Designer Illustration Medallion */}
          <motion.div
            initial={{ opacity: 0, scale: 0.78, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mb-6 flex items-center justify-center"
          >
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 180 180"
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              className="w-36 h-36 sm:w-44 sm:h-44 text-rust/80"
              fill="none"
            >
              <circle
                cx="90"
                cy="90"
                r="84"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeDasharray="6 7"
              />
            </motion.svg>
            <div className="absolute w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-2 border-oatmeal/75 bg-cream shadow-2xl">
              <Image
                src="/portfolio/designer-illustration.jpg"
                alt="Shresth — Designer Illustration"
                fill
                loading="eager"
                className="object-cover object-top scale-[1.04]"
                sizes="160px"
              />
            </div>
          </motion.div>

          {/* Wordmark Reveal */}
          <div className="relative z-10 text-center overflow-hidden">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="font-mono text-[10px] tracking-[0.38em] text-oatmeal/80 uppercase mb-3"
            >
              NIFT, New Delhi · Knitwear Design · 2026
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
