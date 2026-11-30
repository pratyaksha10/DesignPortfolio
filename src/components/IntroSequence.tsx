"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroSequence() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const alreadySeen = sessionStorage.getItem("shresth_intro_seen");
    if (!alreadySeen) {
      setVisible(true);
      const timer = setTimeout(() => {
        sessionStorage.setItem("shresth_intro_seen", "true");
        setVisible(false);
      }, 3100);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleSkip = () => {
    sessionStorage.setItem("shresth_intro_seen", "true");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-charcoal text-cream px-6"
        >
          {/* Animated Looping Yarn Thread */}
          <svg
            viewBox="0 0 600 180"
            className="w-full max-w-xl h-36 mb-6"
            fill="none"
          >
            <motion.path
              d="M 20 110 C 110 110, 140 30, 210 30 C 280 30, 270 140, 210 140 C 150 140, 180 85, 300 85 C 400 85, 420 45, 465 85 C 510 125, 550 85, 580 85"
              stroke="#A45D43"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.7, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M 30 120 C 140 130, 240 60, 340 95 C 440 130, 510 70, 575 92"
              stroke="#DCCDB8"
              strokeWidth="1"
              strokeDasharray="4 6"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.65 }}
              transition={{ duration: 1.9, delay: 0.25, ease: "easeOut" }}
            />
          </svg>

          {/* Wordmark Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-center"
          >
            <p className="font-mono text-[10px] tracking-[0.35em] text-oatmeal/75 uppercase mb-3">
              Knitwear Design Portfolio
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl tracking-[0.28em] text-cream">
              SHRESTH
            </h1>
            <p className="font-hand text-2xl text-oatmeal mt-3">
              Where yarn meets imagination
            </p>
          </motion.div>

          {/* Skip Button */}
          <button
            type="button"
            onClick={handleSkip}
            className="mt-12 font-mono text-[11px] tracking-[0.25em] uppercase text-oatmeal/80 hover:text-cream border border-oatmeal/30 hover:border-oatmeal px-5 py-2 transition-colors"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
