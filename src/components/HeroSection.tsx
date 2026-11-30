"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { designerProfile } from "@/data/designer";
import FashionIllustration from "./FashionIllustration";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.15,
      });

      gsap.to(".floating-swatch", {
        y: -10,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.4,
      });
    }, hero);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative overflow-hidden bg-cream">
      {/* Subtle knitted rib background texture */}
      <div className="absolute inset-0 knit-rib-bg opacity-70 pointer-events-none" />

      {/* Delicate animated yarn strand crossing the composition */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 700"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
        fill="none"
      >
        <motion.path
          d="M -40 160 C 240 110, 420 260, 680 180 C 920 105, 1140 280, 1480 150"
          stroke="#A45D43"
          strokeWidth="1.4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 2.2, ease: "easeOut" }}
        />
        <motion.path
          d="M -20 560 C 260 480, 520 620, 820 510 C 1080 415, 1260 540, 1470 460"
          stroke="#74785C"
          strokeWidth="1"
          strokeDasharray="5 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.55 }}
          transition={{ duration: 2.4, delay: 0.3, ease: "easeOut" }}
        />
      </svg>

      {/* Main Full-Screen Hero Grid */}
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-10 pb-16 lg:pt-14 lg:pb-24 min-h-[calc(100vh-80px)] flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Typography Column */}
          <div className="lg:col-span-6 z-10">
            <div className="hero-stagger inline-flex items-center gap-3 mb-6">
              <span className="h-[1px] w-8 bg-rust" />
              <span className="font-mono text-[11px] tracking-[0.26em] uppercase text-chocolate/80">
                {designerProfile.tagline}
              </span>
            </div>

            <h1 className="hero-stagger font-serif text-5xl sm:text-7xl xl:text-[88px] leading-[0.95] tracking-[0.04em] text-chocolate font-normal">
              THE ART
              <br />
              <span className="italic text-rust font-light">OF</span> KNIT.
            </h1>

            <p className="hero-stagger mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-chocolate/85">
              {designerProfile.heroSubheading}
            </p>

            <p className="hero-stagger font-hand text-2xl text-rust mt-3">
              — Where yarn meets imagination.
            </p>

            <div className="hero-stagger mt-10 flex flex-wrap items-center gap-5">
              <Link
                href="/portfolio"
                className="group relative inline-flex items-center gap-3 bg-chocolate text-cream px-7 py-4 text-xs tracking-[0.24em] uppercase transition-all duration-300 hover:bg-rust"
              >
                <span>EXPLORE MY WORLD</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>

              <Link
                href="/process"
                className="inline-flex items-center gap-2 border border-chocolate/30 px-6 py-4 text-xs tracking-[0.22em] uppercase text-chocolate hover:border-rust hover:text-rust transition-colors"
              >
                VIEW PROCESS
              </Link>
            </div>
          </div>

          {/* Right Sketchbook Visual Composition */}
          <div className="lg:col-span-6 relative">
            {/* Layered Pencil Sketch Behind Main Illustration */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-6 -left-6 w-4/5 h-[92%] border border-oatmeal bg-ivory/60 -rotate-3 pointer-events-none"
            >
              <div className="p-4 font-mono text-[9px] tracking-[0.2em] text-chocolate/40 uppercase">
                Study 00 — Pencil Underdrawing
              </div>
            </div>

            {/* Main Hand-Drawn Fashion Illustration Card */}
            <div className="relative z-10 border border-oatmeal bg-cream p-3 sm:p-4 shadow-[0_24px_60px_-24px_rgba(73,54,44,0.22)]">
              <FashionIllustration
                variant="oversized-coat"
                placeholderLabel="HERO: Replace with Shresth's Main Illustration"
                annotation="Fig. 01 — Oversized knitted silhouette"
                className="aspect-[3/4] w-full"
              />
            </div>

            {/* Floating Fabric Swatch 1 */}
            <div className="floating-swatch hidden sm:flex flex-col absolute -bottom-6 -left-8 z-20 w-36 bg-cream border border-oatmeal p-2 shadow-lg rotate-2">
              <div className="h-20 w-full bg-wool knit-rib-bg border border-oatmeal/70 flex items-center justify-center">
                <span className="font-mono text-[9px] tracking-[0.16em] text-chocolate/60 uppercase text-center px-2">
                  Cable Swatch
                </span>
              </div>
              <span className="font-hand text-sm text-rust mt-1 px-1">
                Natural wool study
              </span>
            </div>

            {/* Floating Fabric Swatch 2 */}
            <div className="floating-swatch hidden sm:flex flex-col absolute top-8 -right-5 z-20 w-32 bg-ivory border border-oatmeal p-2 shadow-md -rotate-3">
              <div className="flex gap-1.5 h-8">
                <span className="flex-1 bg-ivory border border-oatmeal" />
                <span className="flex-1 bg-rust" />
                <span className="flex-1 bg-olive" />
                <span className="flex-1 bg-chocolate" />
              </div>
              <span className="font-mono text-[8px] tracking-[0.18em] text-chocolate/70 uppercase mt-1.5">
                Palette Study 01
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Editable Short Introduction Strip */}
      <div className="relative border-t border-b border-oatmeal/70 bg-ivory/75 py-12 px-6 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-rust mb-4">
            Atelier Note
          </p>
          <p className="font-serif text-2xl sm:text-3xl leading-relaxed text-chocolate font-light">
            “{designerProfile.heroIntroStatement}”
          </p>
        </div>
      </div>
    </section>
  );
}
