"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { designerProfile } from "@/data/designer";
import { portfolioProjects } from "@/data/portfolio";
import { useProjectOverlay } from "./ProjectOverlayContext";

export default function HeroSection() {
  const { openProject } = useProjectOverlay();
  const heroRef = useRef<HTMLElement | null>(null);
  const thread1Ref = useRef<SVGPathElement | null>(null);
  const thread2Ref = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power2.out",
        delay: 0.1,
      });
      gsap.to(".floating-swatch", {
        y: -10,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.45,
      });
    }, hero);

    // Left-to-right yarn thread entry animation (slow, graceful pace)
    const animateThreads = () => {
      [
        { el: thread1Ref.current, duration: 4.5, delay: 0.1 },
        { el: thread2Ref.current, duration: 5.0, delay: 0.5 },
      ].forEach(({ el, duration, delay }) => {
        if (!el) return;
        const len = el.getTotalLength();
        gsap.set(el, {
          strokeDasharray: len,
          strokeDashoffset: len,
          opacity: 0.8,
        });
        gsap.to(el, {
          strokeDashoffset: 0,
          duration,
          delay,
          ease: "sine.inOut",
        });
      });
    };

    // Hide threads until intro finishes on load/reload, then animate left-to-right
    [thread1Ref.current, thread2Ref.current].forEach((el) => {
      if (!el) return;
      const len = el.getTotalLength();
      gsap.set(el, { strokeDasharray: len, strokeDashoffset: len, opacity: 0 });
    });

    const onIntroDone = () => {
      animateThreads();
    };
    window.addEventListener("shresth_intro_done", onIntroDone, { once: true });
    const fallbackTimer = setTimeout(animateThreads, 3000);

    return () => {
      ctx.revert();
      window.removeEventListener("shresth_intro_done", onIntroDone);
      clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <section id="home" ref={heroRef} className="relative overflow-hidden bg-cream">
      {/* Subtle knitted rib texture */}
      <div className="absolute inset-0 knit-rib-bg opacity-65 pointer-events-none" />

      {/* Animated sinusoidal yarn threads weaving gracefully behind the texts */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
        fill="none"
      >
        <path
          ref={thread1Ref}
          d="M -40 655 C 220 530, 380 680, 620 500 C 860 320, 1060 440, 1480 120"
          stroke="#cd907dff"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          ref={thread2Ref}
          d="M -40 190 C 140 310, 300 70, 500 200 C 700 330, 860 90, 1060 220 C 1240 340, 1360 120, 1480 195"
          stroke="#7f846bff"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 pt-10 pb-16 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Editorial Typography */}
          <div className="lg:col-span-5 z-10">
            <div className="hero-stagger inline-flex items-center gap-3 mb-6">
              <span className="h-[1px] w-8 bg-rust" />
              <span className="font-mono text-[11px] tracking-[0.26em] uppercase text-chocolate/80">
                NIFT, New Delhi — Knitwear Design · 2026
              </span>
            </div>

            <h1 className="hero-stagger font-serif text-5xl sm:text-7xl xl:text-[82px] leading-[0.94] tracking-[0.04em] text-chocolate font-normal">
              THE ART
              <br />
              <span className="italic text-rust font-light">OF</span> KNIT.
            </h1>

            <p className="hero-stagger mt-6 max-w-lg text-sm sm:text-base tracking-[0.12em] uppercase text-chocolate/80 font-mono">
              {designerProfile.heroSubheading}
            </p>

            <p className="hero-stagger font-hand text-2xl sm:text-3xl text-rust mt-3">
              Knitwear · Sportswear · Print · Illustration
            </p>

            <div className="hero-stagger mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#portfolio"
                className="group inline-flex items-center gap-3 bg-charcoal text-cream px-7 py-4 text-xs tracking-[0.24em] uppercase transition-all duration-300 hover:bg-rust"
              >
                <span>EXPLORE PORTFOLIO</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#lookbook"
                className="inline-flex items-center gap-2 border border-chocolate/30 bg-ivory/60 px-6 py-4 text-xs tracking-[0.22em] uppercase text-chocolate hover:border-rust hover:text-rust transition-colors"
              >
                FULL LOOKBOOK
              </a>
            </div>
          </div>

          {/* Right: Fitted Portfolio Plate + Floating Swatches */}
          <div className="lg:col-span-7 relative">
            {/* Main hero plate — fitted to A4 landscape aspect-[7/5] */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.15, ease: "easeOut" }}
              whileHover={{ y: -4 }}
              className="relative z-10 border border-oatmeal bg-cream p-3 sm:p-4 shadow-[0_24px_60px_-24px_rgba(44,32,26,0.28)] transition-shadow"
            >
              <button
                type="button"
                onClick={() => openProject("neural-reflex-table-tennis-sportswear")}
                className="block w-full text-left group"
              >
                <div className="relative aspect-[7/5] w-full overflow-hidden bg-ivory">
                  <Image
                    src="/portfolio/page-03.jpg"
                    alt="SHRESTH Portfolio — Neural Reflex Table Tennis Sportswear"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    loading="eager"
                    preload
                    sizes="(max-width:768px) 100vw, 55vw"
                  />
                  <div className="absolute bottom-3 left-3 font-hand text-lg text-cream bg-charcoal/80 backdrop-blur-xs px-3.5 py-1 flex items-center gap-2">
                    <span>Neural Reflex — Table Tennis</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-oatmeal" />
                  </div>
                </div>
              </button>
            </motion.div>

            {/* Floating swatch — Sutra Hand Flat Knitting (no number prefix) */}
            <button
              type="button"
              onClick={() => openProject("sutra-hand-flat-knitting")}
              className="floating-swatch hidden sm:flex flex-col text-left absolute -bottom-8 -left-6 z-20 w-44 bg-cream border border-oatmeal p-2 shadow-xl rotate-2 hover:border-rust transition-colors"
            >
              <div className="relative aspect-[7/5] w-full overflow-hidden border border-oatmeal/70 bg-ivory">
                <Image
                  src="/portfolio/page-31.jpg"
                  alt="SUTRA — Hand Flat Knitting"
                  fill
                  className="object-cover"
                  sizes="180px"
                />
              </div>
              <span className="font-hand text-sm text-rust mt-1.5 px-1">
                Sutra — Hand Flat Knit
              </span>
            </button>

            {/* Floating swatch — Warangal Illustration (no number prefix) */}
            <button
              type="button"
              onClick={() => openProject("warangal-illustration-series")}
              className="floating-swatch hidden sm:flex flex-col text-left absolute -top-6 -right-4 z-20 w-40 bg-ivory border border-oatmeal p-2 shadow-lg -rotate-3 hover:border-rust transition-colors"
            >
              <div className="relative aspect-[7/5] w-full overflow-hidden border border-oatmeal/70 bg-cream">
                <Image
                  src="/portfolio/page-53.jpg"
                  alt="Warangal Craft Cluster Illustration"
                  fill
                  className="object-cover"
                  sizes="160px"
                />
              </div>
              <span className="font-mono text-[8px] tracking-[0.18em] text-chocolate/75 uppercase mt-1.5">
                Illustration Series
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Continuous Editorial Project Ticker */}
      <div className="border-t border-oatmeal/70 bg-charcoal text-cream py-3.5 overflow-hidden">
        <div className="animate-marquee items-center gap-10">
          {[...portfolioProjects, ...portfolioProjects].map((p, idx) => (
            <button
              key={`${p.slug}-${idx}`}
              type="button"
              onClick={() => openProject(p.slug)}
              className="inline-flex items-center gap-4 px-4 font-mono text-[11px] tracking-[0.24em] uppercase text-oatmeal hover:text-cream transition-colors whitespace-nowrap"
            >
              <span className="text-rust font-semibold">{p.number}</span>
              <span>{p.title}</span>
              <span className="text-oatmeal/40">—</span>
              <span className="font-serif italic normal-case text-sm tracking-normal text-cream/85">
                {p.subtitle}
              </span>
              <span className="ml-4 text-rust/70">✦</span>
            </button>
          ))}
        </div>
      </div>

      {/* Intro statement strip (Verbatim About Me) */}
      <div className="relative border-b border-oatmeal/70 bg-ivory/80 py-14 px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-rust mb-4">
            About Me — NIFT, New Delhi
          </p>
          <p className="font-serif text-xl sm:text-3xl leading-relaxed text-chocolate font-light">
            &ldquo;{designerProfile.heroIntroStatement}&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
