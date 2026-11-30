"use client";
// FashionIllustration is kept as a lightweight SVG fallback / decorative element
// for pages that don't yet have real images. It is no longer used by the main gallery.

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

export type ArtworkVariant =
  | "oversized-coat"
  | "sculptural-sleeve"
  | "draped-cape"
  | "croquis-study"
  | "cable-swatch"
  | "jacquard-swatch"
  | "lace-swatch"
  | "technical-flat-cardigan"
  | "technical-flat-pullover";

interface FashionIllustrationProps {
  variant?: ArtworkVariant;
  placeholderLabel?: string;
  annotation?: string;
  dark?: boolean;
  interactive?: boolean;
  className?: string;
}

export default function FashionIllustration({
  variant = "croquis-study",
  placeholderLabel,
  annotation,
  dark = false,
  interactive = true,
  className = "",
}: FashionIllustrationProps) {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    setTilt({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 8,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 8,
    });
  };

  const ink = dark ? "#FAF7F0" : "#49362C";
  const accent = "#A45D43";
  const wash = dark
    ? "rgba(220,205,184,0.14)"
    : "rgba(164,93,67,0.14)";

  return (
    <div
      ref={boxRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className={`relative overflow-hidden select-none ${
        dark ? "bg-charcoal" : "bg-ivory/80"
      } ${className}`}
    >
      <div className="absolute inset-0 knit-grid-bg opacity-45 pointer-events-none" />

      <motion.div
        animate={{ x: tilt.x, y: tilt.y }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
        className="relative w-full h-full flex items-center justify-center p-5"
      >
        {/* Generic croquis SVG for all variants */}
        <svg viewBox="0 0 360 480" className="w-full h-full max-h-[460px]" fill="none">
          <line x1="180" y1="26" x2="180" y2="454" stroke={ink} strokeWidth="0.8" strokeDasharray="4 4" opacity="0.5" />
          <ellipse cx="180" cy="62" rx="16" ry="22" stroke={ink} strokeWidth="1.5" />
          <motion.path
            d="M144 108 L 216 108 L 204 205 L 222 288 L 138 288 L 156 205 Z"
            stroke={ink} strokeWidth="1.7" fill={wash}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
          />
          <path d="M144 108 C 122 155, 118 210, 126 262 M216 108 C 238 155, 242 210, 234 262" stroke={accent} strokeWidth="1.5" />
          <path d="M156 288 L 152 440 M204 288 L 208 440" stroke={ink} strokeWidth="1.5" />
        </svg>
      </motion.div>

      {annotation && (
        <div className={`absolute bottom-3 left-4 font-hand text-base sm:text-lg ${dark ? "text-oatmeal" : "text-rust"}`}>
          {annotation}
        </div>
      )}
      {placeholderLabel && (
        <div className={`absolute top-3 right-3 px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] uppercase border ${dark ? "bg-charcoal/85 text-oatmeal border-oatmeal/30" : "bg-cream/90 text-chocolate/75 border-oatmeal"}`}>
          {placeholderLabel}
        </div>
      )}
    </div>
  );
}
