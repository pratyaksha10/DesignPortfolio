"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedYarnProps {
  variant?: "divider" | "loop" | "stitch-wave";
  color?: string;
  className?: string;
}

export default function AnimatedYarn({
  variant = "divider",
  color = "#A45D43",
  className = "",
}: AnimatedYarnProps) {
  const pathRef = useRef<SVGPathElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const path = pathRef.current;
    const container = containerRef.current;
    if (!path || !container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const length = path.getTotalLength();
    if (prefersReduced) {
      path.style.strokeDasharray = "none";
      path.style.strokeDashoffset = "0";
      return;
    }

    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: container,
          start: "top 88%",
          once: true,
        },
      });
    }, container);

    return () => ctx.revert();
  }, [variant]);

  const d =
    variant === "loop"
      ? "M 0 40 C 120 40, 140 8, 180 8 C 220 8, 220 72, 180 72 C 140 72, 160 40, 320 40 C 480 40, 520 14, 580 40 C 640 66, 720 40, 900 40 C 1020 40, 1080 18, 1200 40"
      : variant === "stitch-wave"
      ? "M 0 32 Q 60 6, 120 32 T 240 32 T 360 32 T 480 32 T 600 32 T 720 32 T 840 32 T 960 32 T 1080 32 T 1200 32"
      : "M 0 28 C 200 4, 380 52, 600 24 C 820 -4, 1000 48, 1200 22";

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`w-full overflow-hidden pointer-events-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
        className="w-full h-12 md:h-16"
        fill="none"
      >
        <path
          ref={pathRef}
          d={d}
          stroke={color}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.65"
        />
      </svg>
    </div>
  );
}
