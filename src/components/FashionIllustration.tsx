"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import type { ArtworkVariant } from "@/data/portfolio";

interface FashionIllustrationProps {
  variant: ArtworkVariant;
  placeholderLabel?: string;
  annotation?: string;
  dark?: boolean;
  interactive?: boolean;
  className?: string;
}

/**
 * Renders an expressive, hand-drawn style SVG fashion illustration, textile
 * swatch study, or technical garment flat with progressive line-drawing and
 * subtle cursor-responsive parallax. Designed to be replaced seamlessly by
 * Shresth's high-resolution Canva illustrations & macro photographs.
 */
export default function FashionIllustration({
  variant,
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
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 8, y: ny * 8 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  const ink = dark ? "#FAF7F0" : "#49362C";
  const pencil = dark ? "#DCCDB8" : "#74785C";
  const accent = "#A45D43";
  const wash = dark ? "rgba(220, 205, 184, 0.14)" : "rgba(164, 93, 67, 0.14)";
  const washAlt = dark
    ? "rgba(184, 167, 201, 0.14)"
    : "rgba(184, 167, 201, 0.22)";

  return (
    <div
      ref={boxRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className={`relative overflow-hidden select-none ${
        dark ? "bg-charcoal" : "bg-ivory/80"
      } ${className}`}
    >
      {/* Subtle sketchbook grid */}
      <div className="absolute inset-0 knit-grid-bg opacity-45 pointer-events-none" />

      {/* Layered artwork */}
      <motion.div
        animate={{ x: tilt.x, y: tilt.y }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
        className="relative w-full h-full flex items-center justify-center p-5"
      >
        {variant === "oversized-coat" && (
          <svg
            viewBox="0 0 360 480"
            className="w-full h-full max-h-[460px]"
            fill="none"
          >
            {/* Watercolour wash */}
            <motion.path
              d="M115 110 C 80 185, 68 300, 92 405 L 268 405 C 288 295, 272 185, 242 112 Z"
              fill={wash}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1 }}
            />
            <path
              d="M135 125 C 125 220, 128 310, 145 390"
              stroke={pencil}
              strokeWidth="0.9"
              strokeDasharray="4 4"
              opacity="0.65"
            />
            {/* Croquis Head & Neck */}
            <motion.ellipse
              cx="180"
              cy="64"
              rx="18"
              ry="24"
              stroke={ink}
              strokeWidth="1.6"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            />
            <path d="M172 88 L170 108 M188 88 L190 108" stroke={ink} strokeWidth="1.4" />
            {/* Oversized Knit Collar & Coat Silhouette */}
            <motion.path
              d="M142 108 C 165 96, 195 96, 218 108 C 258 122, 286 168, 294 245 L 260 255 L 248 188 L 265 402 L 95 402 L 112 188 L 98 255 L 66 245 C 74 168, 102 122, 142 108 Z"
              stroke={ink}
              strokeWidth="2"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
            {/* Cable Knit Texture Lines */}
            <motion.path
              d="M150 128 C 142 180, 160 220, 148 270 C 138 315, 155 355, 146 396 M210 128 C 218 180, 200 220, 212 270 C 222 315, 205 355, 214 396"
              stroke={accent}
              strokeWidth="1.6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: 0.25 }}
            />
            {/* Legs */}
            <path
              d="M148 402 L144 456 M206 402 L212 456"
              stroke={ink}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        )}

        {variant === "sculptural-sleeve" && (
          <svg
            viewBox="0 0 360 480"
            className="w-full h-full max-h-[460px]"
            fill="none"
          >
            <path
              d="M78 135 C 40 190, 48 275, 112 285 L 248 285 C 312 275, 320 190, 282 135 Z"
              fill={washAlt}
            />
            <ellipse cx="180" cy="68" rx="17" ry="23" stroke={ink} strokeWidth="1.6" />
            <motion.path
              d="M146 106 Q 180 124 214 106 C 276 120, 322 188, 294 268 C 268 308, 232 292, 224 242 L 228 386 L 132 386 L 136 242 C 128 292, 92 308, 66 268 C 38 188, 84 120, 146 106 Z"
              stroke={ink}
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
            />
            <path
              d="M84 188 Q 108 214 134 196 M276 188 Q 252 214 226 196 M142 355 H 218"
              stroke={accent}
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <path d="M158 386 L154 452 M202 386 L208 452" stroke={ink} strokeWidth="1.5" />
          </svg>
        )}

        {variant === "draped-cape" && (
          <svg
            viewBox="0 0 360 480"
            className="w-full h-full max-h-[460px]"
            fill="none"
          >
            <path
              d="M110 118 C 60 210, 74 330, 140 390 L 266 340 C 292 240, 250 140, 210 112 Z"
              fill={wash}
            />
            <ellipse cx="176" cy="64" rx="17" ry="22" stroke={ink} strokeWidth="1.6" />
            <motion.path
              d="M142 104 C 110 138, 68 232, 88 338 C 128 368, 198 378, 272 325 C 288 228, 246 136, 208 104 Z"
              stroke={ink}
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4 }}
            />
            <path
              d="M148 118 C 138 205, 162 288, 204 352 M186 114 C 194 196, 218 265, 248 326"
              stroke={accent}
              strokeWidth="1.4"
            />
            <path d="M156 365 L152 452 M194 365 L198 452" stroke={ink} strokeWidth="1.5" />
          </svg>
        )}

        {variant === "croquis-study" && (
          <svg
            viewBox="0 0 360 480"
            className="w-full h-full max-h-[460px]"
            fill="none"
          >
            {/* Axis plumb line */}
            <line
              x1="180"
              y1="26"
              x2="180"
              y2="454"
              stroke={pencil}
              strokeWidth="0.8"
              strokeDasharray="4 4"
            />
            <ellipse cx="180" cy="62" rx="16" ry="22" stroke={ink} strokeWidth="1.5" />
            <motion.path
              d="M144 108 L 216 108 L 204 205 L 222 288 L 138 288 L 156 205 Z"
              stroke={ink}
              strokeWidth="1.7"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
            />
            <path
              d="M144 108 C 122 155, 118 210, 126 262 M216 108 C 238 155, 242 210, 234 262"
              stroke={accent}
              strokeWidth="1.5"
            />
            <path
              d="M156 288 L 152 440 M204 288 L 208 440"
              stroke={ink}
              strokeWidth="1.5"
            />
          </svg>
        )}

        {(variant === "cable-swatch" ||
          variant === "jacquard-swatch" ||
          variant === "lace-swatch") && (
          <svg viewBox="0 0 320 320" className="w-full h-full max-h-[340px]" fill="none">
            <rect
              x="36"
              y="36"
              width="248"
              height="248"
              rx="6"
              fill={dark ? "#33312E" : "#E4D8C8"}
              stroke={ink}
              strokeWidth="1.5"
            />
            {[0, 1, 2, 3, 4, 5].map((col) => {
              const x = 66 + col * 38;
              return (
                <motion.path
                  key={col}
                  d={
                    variant === "cable-swatch"
                      ? `M ${x} 54 C ${x - 14} 95, ${x + 14} 135, ${x} 175 C ${x - 14} 215, ${x + 14} 245, ${x} 266`
                      : variant === "lace-swatch"
                      ? `M ${x} 54 Q ${x + 12} 100 ${x} 150 Q ${x - 12} 200 ${x} 266`
                      : `M ${x} 54 L ${x + 8} 105 L ${x - 8} 155 L ${x + 8} 205 L ${x} 266`
                  }
                  stroke={col % 2 === 0 ? accent : ink}
                  strokeWidth={variant === "cable-swatch" ? "3.2" : "1.8"}
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: col * 0.08 }}
                />
              );
            })}
            {/* Loose yarn tail */}
            <path
              d="M284 264 C 302 270, 298 296, 312 302"
              stroke={accent}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}

        {(variant === "technical-flat-cardigan" ||
          variant === "technical-flat-pullover") && (
          <svg viewBox="0 0 420 300" className="w-full h-full max-h-[300px]" fill="none">
            {/* Front Flat */}
            <g transform="translate(24, 30)">
              <motion.path
                d="M58 24 L 112 24 L 146 46 L 166 144 L 142 150 L 128 84 L 128 214 L 42 214 L 42 84 L 28 150 L 4 144 L 24 46 Z"
                stroke={ink}
                strokeWidth="1.6"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2 }}
              />
              {variant === "technical-flat-cardigan" ? (
                <>
                  <line x1="85" y1="36" x2="85" y2="214" stroke={ink} strokeWidth="1.2" />
                  {[64, 96, 128, 160, 192].map((y) => (
                    <circle key={y} cx="85" cy={y} r="3" stroke={accent} strokeWidth="1.2" />
                  ))}
                </>
              ) : (
                <path
                  d="M62 24 Q 85 44 108 24"
                  stroke={ink}
                  strokeWidth="1.4"
                />
              )}
              <line x1="42" y1="196" x2="128" y2="196" stroke={pencil} strokeWidth="1" strokeDasharray="3 3" />
              <text x="64" y="238" fill={ink} fontSize="10" fontFamily="monospace">
                FRONT VIEW
              </text>
            </g>

            {/* Back Flat */}
            <g transform="translate(226, 30)">
              <motion.path
                d="M58 24 L 112 24 L 146 46 L 166 144 L 142 150 L 128 84 L 128 214 L 42 214 L 42 84 L 28 150 L 4 144 L 24 46 Z"
                stroke={ink}
                strokeWidth="1.6"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.2 }}
              />
              <path d="M58 24 Q 85 32 112 24" stroke={ink} strokeWidth="1.2" />
              <line x1="42" y1="196" x2="128" y2="196" stroke={pencil} strokeWidth="1" strokeDasharray="3 3" />
              <text x="68" y="238" fill={ink} fontSize="10" fontFamily="monospace">
                BACK VIEW
              </text>
            </g>
          </svg>
        )}
      </motion.div>

      {/* Handwritten Annotation */}
      {annotation && (
        <div
          className={`absolute bottom-3 left-4 font-hand text-base sm:text-lg ${
            dark ? "text-oatmeal" : "text-rust"
          }`}
        >
          {annotation}
        </div>
      )}

      {/* Editable Placeholder Badge */}
      {placeholderLabel && (
        <div
          className={`absolute top-3 right-3 px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] uppercase border ${
            dark
              ? "bg-charcoal/85 text-oatmeal border-oatmeal/30"
              : "bg-cream/90 text-chocolate/75 border-oatmeal"
          }`}
        >
          {placeholderLabel}
        </div>
      )}
    </div>
  );
}
