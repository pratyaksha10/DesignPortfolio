"use client";

import React from "react";
import { motion } from "framer-motion";
import { ZoomIn } from "lucide-react";
import type { StitchItem } from "@/data/stitches";

interface StitchCardProps {
  stitch: StitchItem;
  onSelect: (stitch: StitchItem) => void;
}

export function StitchDiagramSVG({
  type,
  accent,
  dark = false,
}: {
  type: StitchItem["diagramType"];
  accent: string;
  dark?: boolean;
}) {
  const stroke = dark ? "#FAF7F0" : "#49362C";
  return (
    <svg viewBox="0 0 220 220" className="w-full h-full" fill="none">
      {/* Knit grid */}
      {[30, 70, 110, 150, 190].map((pos) => (
        <line
          key={`v-${pos}`}
          x1={pos}
          y1="20"
          x2={pos}
          y2="200"
          stroke={stroke}
          strokeOpacity="0.12"
          strokeWidth="0.8"
        />
      ))}

      {type === "plain" &&
        [45, 85, 125, 165].map((y) =>
          [45, 85, 125, 165].map((x) => (
            <path
              key={`${x}-${y}`}
              d={`M ${x - 10} ${y - 12} L ${x} ${y + 12} L ${x + 10} ${y - 12}`}
              stroke={stroke}
              strokeWidth="2"
              strokeLinecap="round"
            />
          ))
        )}

      {type === "rib" &&
        [40, 80, 120, 160].map((x, idx) => (
          <path
            key={x}
            d={`M ${x} 30 V 190 M ${x + 16} 30 V 190`}
            stroke={idx % 2 === 0 ? accent : stroke}
            strokeWidth={idx % 2 === 0 ? "3" : "1.4"}
            strokeDasharray={idx % 2 === 0 ? undefined : "4 4"}
            strokeLinecap="round"
          />
        ))}

      {type === "cable" &&
        [65, 155].map((x) => (
          <g key={x}>
            <path
              d={`M ${x - 18} 25 C ${x + 24} 70, ${x - 24} 115, ${x + 18} 160 C ${x - 12} 180, ${x + 10} 195, ${x} 200`}
              stroke={accent}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d={`M ${x + 18} 25 C ${x - 24} 70, ${x + 24} 115, ${x - 18} 160`}
              stroke={stroke}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>
        ))}

      {(type === "seed" || type === "moss") &&
        [40, 75, 110, 145, 180].map((y, r) =>
          [40, 75, 110, 145, 180].map((x, c) =>
            (r + c) % 2 === 0 ? (
              <circle
                key={`${x}-${y}`}
                cx={x}
                cy={y}
                r={type === "moss" ? "6" : "4.5"}
                fill={accent}
                fillOpacity="0.75"
              />
            ) : (
              <path
                key={`${x}-${y}`}
                d={`M ${x - 6} ${y - 5} L ${x} ${y + 6} L ${x + 6} ${y - 5}`}
                stroke={stroke}
                strokeWidth="1.6"
              />
            )
          )
        )}

      {(type === "jacquard" || type === "intarsia") && (
        <g>
          <polygon
            points="110,35 175,110 110,185 45,110"
            stroke={accent}
            strokeWidth="2.5"
            fill={accent}
            fillOpacity="0.16"
          />
          <polygon
            points="110,65 145,110 110,155 75,110"
            stroke={stroke}
            strokeWidth="1.8"
          />
        </g>
      )}

      {type === "lace" &&
        [55, 110, 165].map((y) =>
          [55, 110, 165].map((x) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="10" stroke={accent} strokeWidth="1.6" />
              <path
                d={`M ${x - 16} ${y} L ${x - 10} ${y} M ${x + 10} ${y} L ${x + 16} ${y}`}
                stroke={stroke}
                strokeWidth="1.3"
              />
            </g>
          ))
        )}

      {type === "basket" &&
        [35, 85, 135].map((y, r) =>
          [35, 85, 135].map((x, c) => (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="42"
              height="42"
              stroke={stroke}
              strokeWidth="1.5"
              fill={(r + c) % 2 === 0 ? accent : "transparent"}
              fillOpacity={(r + c) % 2 === 0 ? "0.2" : "0"}
            />
          ))
        )}

      {type === "textured" &&
        [45, 90, 135, 180].map((y, i) => (
          <path
            key={y}
            d={`M 30 ${y} Q 70 ${y - 22}, 110 ${y} T 190 ${y}`}
            stroke={i % 2 === 0 ? accent : stroke}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        ))}
    </svg>
  );
}

export default function StitchCard({ stitch, onSelect }: StitchCardProps) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(stitch)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group text-left bg-cream border border-oatmeal hover:border-rust transition-colors duration-300 flex flex-col overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-rust"
    >
      {/* Large Textile Swatch / Diagram Area */}
      <div
        className="relative w-full aspect-square overflow-hidden flex items-center justify-center p-6"
        style={{ backgroundColor: stitch.swatchTone }}
      >
        <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-110">
          <StitchDiagramSVG
            type={stitch.diagramType}
            accent={stitch.accentTone}
          />
        </div>

        <span className="absolute top-3 right-3 bg-cream/90 border border-oatmeal px-2 py-1 font-mono text-[9px] tracking-[0.16em] uppercase text-chocolate/75">
          {stitch.category}
        </span>

        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-chocolate text-cream px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase">
          <ZoomIn className="h-3.5 w-3.5" /> Inspect
        </span>
      </div>

      <div className="p-5 border-t border-oatmeal/70 flex-1 flex flex-col justify-between w-full">
        <div>
          <h3 className="font-serif text-xl text-chocolate group-hover:text-rust transition-colors">
            {stitch.name}
          </h3>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-chocolate/75 line-clamp-3">
            {stitch.description}
          </p>
        </div>

        <p className="mt-4 font-mono text-[10px] tracking-[0.14em] text-rust uppercase">
          {stitch.sampleStatus}
        </p>
      </div>
    </motion.button>
  );
}
