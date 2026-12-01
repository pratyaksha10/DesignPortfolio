"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function DesignerPortraitIntro() {
  return (
    <section
      aria-label="Designer Portrait"
      className="py-12 sm:py-16 px-6 lg:px-10 atelier-bg-warm border-b border-oatmeal/70 overflow-hidden"
    >
      <div className="mx-auto max-w-4xl flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12">
        {/* Animated Circular Portrait with Rotating Stitch Halo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.86, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center shrink-0"
        >
          {/* Outer rotating dashed yarn ring */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            animate={{ rotate: 360 }}
            transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
            className="w-44 h-44 sm:w-52 sm:h-52 text-rust/55"
            fill="none"
          >
            <circle
              cx="110"
              cy="110"
              r="104"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="6 8"
            />
            <circle
              cx="110"
              cy="110"
              r="94"
              stroke="#62684D"
              strokeWidth="0.9"
              strokeDasharray="2 6"
              opacity="0.6"
            />
          </motion.svg>

          {/* Floating circular portrait */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-36 h-36 sm:w-42 sm:h-42 rounded-full overflow-hidden border-[3px] border-rust/80 bg-ivory shadow-[0_18px_40px_-15px_rgba(44,32,26,0.35)]"
          >
            <Image
              src="/portfolio/designer-portrait.jpeg"
              alt="Shresth — Knitwear Designer Portrait"
              fill
              className="object-cover object-[center_34%] scale-[1.35]"
              sizes="(max-width:640px) 160px, 190px"
            />
          </motion.div>
        </motion.div>

        {/* Minimal Editorial Introduction Tag */}
        <motion.div
          initial={{ opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="text-center sm:text-left space-y-2.5"
        >
          <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.28em] uppercase text-rust">
            <span className="h-[1px] w-5 bg-rust" />
            The Designer
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-chocolate tracking-[0.06em]">
            SHRESTH
          </h2>
          <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-chocolate/70">
            Knitwear Design · NIFT, New Delhi
          </p>
          <p className="font-hand text-2xl text-rust pt-0.5">
            Design • Innovation • Functionality
          </p>
        </motion.div>
      </div>
    </section>
  );
}
