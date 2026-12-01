"use client";

import React from "react";
import { motion } from "framer-motion";

interface YarnCatDividerProps {
  variant?: "cat" | "marquee";
}

const craftTags = [
  "HAND FLAT KNITTING",
  "NEURAL REFLEX",
  "ROMANTIC NOMAD",
  "PRAHAR BOXING",
  "JHALAK PRINT DESIGN",
  "WARANGAL DURRIES",
  "SURFACE MANIPULATION",
  "PANTONE COLOUR STUDIES",
];

export default function YarnCatDivider({ variant = "cat" }: YarnCatDividerProps) {
  if (variant === "marquee") {
    return (
      <div className="border-y border-oatmeal/80 bg-charcoal text-cream py-3 overflow-hidden select-none">
        <div className="animate-marquee-reverse items-center gap-8">
          {[...craftTags, ...craftTags, ...craftTags].map((tag, idx) => (
            <span
              key={`${tag}-${idx}`}
              className="inline-flex items-center gap-6 px-3 font-mono text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-oatmeal whitespace-nowrap"
            >
              <span>{tag}</span>
              <span className="text-rust">✦</span>
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-20 sm:h-24 overflow-hidden bg-gradient-to-r from-ivory/80 via-cream to-ivory/80 border-y border-oatmeal/70 select-none"
    >
      {/* Subtle dashed stitch baseline */}
      <div className="absolute inset-x-0 bottom-3.5 border-b border-dashed border-rust/30" />

      {/* Unraveling yarn trail behind the rolling ball */}
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
        fill="none"
      >
        <path
          d="M 0 64 Q 180 48, 360 64 T 720 62 T 1080 65 T 1440 60"
          stroke="#9E4F37"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
      </svg>

      {/* Cat chasing & batting yarn ball from RIGHT to LEFT */}
      <motion.div
        initial={{ x: "105vw" }}
        animate={{ x: "-220px" }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-2.5 left-0 flex items-end gap-3 will-change-transform"
      >
        {/* Rolling Yarn Ball (ahead / to the left of the cat) */}
        <motion.div
          animate={{
            rotate: -360,
            y: [0, -3, 0, -2, 0],
          }}
          transition={{
            rotate: { duration: 1.4, repeat: Infinity, ease: "linear" },
            y: { duration: 0.9, repeat: Infinity, ease: "easeInOut" },
          }}
          className="mb-0.5 shrink-0"
        >
          <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="13" fill="#9E4F37" stroke="#2C201A" strokeWidth="1.4" />
            <path
              d="M6 12 C 12 8, 20 8, 26 12 M5 18 C 12 14, 20 14, 27 18 M10 5 C 14 12, 14 20, 10 27 M22 5 C 18 12, 18 20, 22 27"
              stroke="#FBF8F3"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.85"
            />
          </svg>
        </motion.div>

        {/* Trailing loose yarn connecting ball to cat paw */}
        <svg
          width="36"
          height="16"
          viewBox="0 0 36 16"
          fill="none"
          className="-ml-3 mb-1 shrink-0"
        >
          <path
            d="M 0 10 Q 12 2, 22 10 T 36 8"
            stroke="#9E4F37"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>

        {/* Playful Atelier Cat facing LEFT */}
        <motion.div
          animate={{
            y: [0, -5, 0, -3, 0],
            rotate: [0, -2, 0, 1.5, 0],
          }}
          transition={{
            duration: 0.75,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="-ml-2 shrink-0"
        >
          <svg width="72" height="50" viewBox="0 0 90 64" fill="none">
            {/* Curled playful tail */}
            <path
              d="M 64 42 C 78 36, 84 22, 76 14 C 71 10, 65 14, 68 20"
              stroke="#1B1816"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            {/* Body */}
            <path
              d="M 28 36 C 32 24, 54 24, 65 35 C 68 39, 68 48, 62 50 L 30 50 C 24 49, 25 41, 28 36 Z"
              fill="#1B1816"
            />
            {/* Back legs */}
            <path
              d="M 55 48 L 62 59 M 61 47 L 69 58"
              stroke="#1B1816"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Front legs (one batting forward toward yarn) */}
            <path
              d="M 32 47 L 26 58 M 28 42 L 15 49"
              stroke="#1B1816"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Head */}
            <circle cx="24" cy="28" r="10.5" fill="#1B1816" />
            {/* Ears */}
            <path d="M 16 22 L 14 11 L 23 18 Z" fill="#1B1816" />
            <path d="M 24 18 L 30 10 L 32 21 Z" fill="#1B1816" />
            {/* Inner ear accent */}
            <path d="M 16.5 19.5 L 15.5 13.5 L 21 17.5 Z" fill="#9E4F37" />
            {/* Bright eye */}
            <circle cx="20.5" cy="27" r="1.6" fill="#FBF8F3" />
            {/* Rust collar */}
            <path
              d="M 21 37 Q 27 39 33 36"
              stroke="#9E4F37"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      </motion.div>

      {/* Subtle corner caption */}
      <span className="hidden sm:inline-block absolute right-6 top-2 font-hand text-sm text-rust/75">
      </span>
    </div>
  );
}
