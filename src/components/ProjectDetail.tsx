"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Maximize2, X, LayoutGrid } from "lucide-react";
import {
  portfolioProjects,
  type PortfolioProject,
  type ProjectStage,
} from "@/data/portfolio";
import AnimatedYarn from "./AnimatedYarn";

interface ProjectDetailProps {
  project: PortfolioProject;
  nextProject: PortfolioProject;
  prevProject: PortfolioProject;
}

function StageBlock({
  label,
  stage,
  onInspect,
}: {
  label: string;
  stage: ProjectStage;
  onInspect: (src: string, caption: string) => void;
}) {
  const images = stage.images || (stage.image ? [stage.image] : []);
  if (images.length === 0 && !stage.description) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="py-12 border-t border-oatmeal/70"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Text */}
        <div className="lg:col-span-4 space-y-3 lg:sticky lg:top-28">
          <span className="font-mono text-xs tracking-[0.26em] text-rust block">
            {label}
          </span>
          <h2 className="font-serif text-3xl text-chocolate leading-snug">
            {stage.title}
          </h2>
          <p className="text-sm leading-relaxed text-chocolate/80">
            {stage.description}
          </p>
          {stage.annotation && (
            <p className="font-hand text-xl text-rust pt-1">
              {stage.annotation}
            </p>
          )}
        </div>

        {/* Images */}
        <div className="lg:col-span-8">
          {images.length === 1 && (
            <button
              type="button"
              onClick={() => onInspect(images[0], stage.title)}
              className="group relative aspect-[16/10] w-full overflow-hidden border border-oatmeal bg-ivory block text-left"
            >
              <Image
                src={images[0]}
                alt={stage.title}
                fill
                className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
                sizes="(max-width:768px) 100vw, 60vw"
              />
              <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-3 right-3 bg-charcoal/85 text-cream px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase inline-flex items-center gap-1.5">
                <Maximize2 className="h-3 w-3" /> Enlarge
              </span>
            </button>
          )}
          {images.length > 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => onInspect(src, `${stage.title} — Plate ${String(i + 1).padStart(2, "0")}`)}
                  className={`group relative overflow-hidden border border-oatmeal bg-ivory block text-left ${
                    i === 0 && images.length % 2 === 1
                      ? "sm:col-span-2 aspect-[16/10]"
                      : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`${stage.title} — ${i + 1}`}
                    fill
                    className="object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width:768px) 100vw, 35vw"
                  />
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-2.5 right-2.5 bg-charcoal/85 text-cream px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] uppercase inline-flex items-center gap-1">
                    <Maximize2 className="h-3 w-3" /> Zoom
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}

export default function ProjectDetail({
  project,
  nextProject,
  prevProject,
}: ProjectDetailProps) {
  const { stages } = project;
  const coverImages =
    stages.cover.images ||
    (stages.cover.image ? [stages.cover.image] : [project.coverImage]);

  const introImages =
    stages.introduction.images ||
    (stages.introduction.image ? [stages.introduction.image] : []);

  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(
    null
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  // Build sequential stage list so numbering is always 01, 02, 03... without gaps
  const orderedStages: { title: string; stage: ProjectStage }[] = [];
  if (stages.inspiration) {
    orderedStages.push({ title: "RESEARCH & INSPIRATION", stage: stages.inspiration });
  }
  if (stages.moodboard) {
    orderedStages.push({ title: "PROFILES & DEVELOPMENT", stage: stages.moodboard });
  }
  if (stages.yarnResearch) {
    orderedStages.push({ title: "YARN & MATERIAL RESEARCH", stage: stages.yarnResearch });
  }
  if (stages.stitchExploration) {
    orderedStages.push({ title: "STITCH EXPLORATION", stage: stages.stitchExploration });
  }
  if (stages.fashionIllustrations) {
    orderedStages.push({ title: "FIELD ILLUSTRATIONS", stage: stages.fashionIllustrations });
  }
  if (stages.technicalDevelopment) {
    orderedStages.push({ title: "DESIGN DEVELOPMENT & FLATS", stage: stages.technicalDevelopment });
  }
  if (stages.finalOutcome) {
    orderedStages.push({ title: "FINAL OUTCOME", stage: stages.finalOutcome });
  }

  let seq = 2;
  const nextSeq = () => {
    seq += 1;
    return String(seq).padStart(2, "0");
  };

  return (
    <article className="bg-cream pb-16">
      {/* Quick Project-to-Project Switcher Bar */}
      <div className="bg-ivory/90 border-b border-oatmeal/80 px-6 lg:px-10 py-3.5">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-chocolate/75 hover:text-rust transition-colors"
          >
            <LayoutGrid className="h-3.5 w-3.5" /> All Projects
          </Link>

          <nav
            aria-label="Quick Project Switcher"
            className="flex flex-wrap items-center gap-1.5 sm:gap-2"
          >
            {portfolioProjects.map((item) => {
              const active = item.slug === project.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/portfolio/${item.slug}`}
                  className={`px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase border transition-all ${
                    active
                      ? "bg-charcoal text-cream border-charcoal"
                      : "bg-cream text-chocolate/75 border-oatmeal hover:border-rust hover:text-rust"
                  }`}
                >
                  {item.number} · {item.title}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 lg:px-10 pt-10">
        {/* 01. COVER */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-14"
        >
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-rust">
                01. Project {project.number} / 0{portfolioProjects.length}
              </span>
              <span className="font-mono text-[10px] text-chocolate/60">
                / {project.year}
              </span>
            </div>
            <span className="inline-block font-mono text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 bg-ivory border border-oatmeal text-chocolate/80">
              {project.category}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl text-chocolate leading-[1.06]">
              {project.title}
            </h1>
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-rust">
              {project.subtitle}
            </p>
            <p className="text-base leading-relaxed text-chocolate/80">
              {project.shortDescription}
            </p>
            <p className="font-hand text-xl text-rust">{project.annotation}</p>
          </div>

          <div className="lg:col-span-8">
            <button
              type="button"
              onClick={() => setLightbox({ src: coverImages[0], caption: project.title })}
              className="group relative aspect-[4/3] w-full overflow-hidden border border-oatmeal bg-ivory shadow-md block text-left"
            >
              <Image
                src={coverImages[0]}
                alt={project.title}
                fill
                className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
                priority
                sizes="(max-width:768px) 100vw, 60vw"
              />
              <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-3 right-3 bg-charcoal/85 text-cream px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase inline-flex items-center gap-1.5">
                <Maximize2 className="h-3 w-3" /> Enlarge
              </span>
            </button>
          </div>
        </motion.header>

        <AnimatedYarn variant="divider" color="#9E4F37" className="mb-4" />

        {/* 02. INTRODUCTION */}
        <section className="py-12 border-t border-oatmeal/70">
          <div className="max-w-3xl">
            <span className="font-mono text-xs tracking-[0.26em] text-rust block mb-2">
              02. CONCEPT &amp; INTRODUCTION
            </span>
            <h2 className="font-serif text-3xl text-chocolate mb-4">
              {stages.introduction.title}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-chocolate/85">
              {stages.introduction.description}
            </p>
            {stages.introduction.annotation && (
              <p className="font-hand text-xl text-rust mt-3">
                {stages.introduction.annotation}
              </p>
            )}
          </div>

          {introImages.length > 0 && (
            <div
              className={`mt-8 grid gap-4 ${
                introImages.length === 1
                  ? "grid-cols-1"
                  : "grid-cols-1 sm:grid-cols-2"
              }`}
            >
              {introImages.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src,
                      caption: `${stages.introduction.title} — Plate ${String(i + 1).padStart(2, "0")}`,
                    })
                  }
                  className="group relative aspect-[16/10] w-full overflow-hidden border border-oatmeal bg-ivory block text-left"
                >
                  <Image
                    src={src}
                    alt={`${stages.introduction.title} — ${i + 1}`}
                    fill
                    className="object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width:768px) 100vw, 50vw"
                  />
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-3 right-3 bg-charcoal/85 text-cream px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase inline-flex items-center gap-1.5">
                    <Maximize2 className="h-3 w-3" /> Enlarge
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Sequential Stages (03, 04, 05...) */}
        {orderedStages.slice(0, 2).map((item) => (
          <StageBlock
            key={item.title}
            label={`${nextSeq()}. ${item.title}`}
            stage={item.stage}
            onInspect={(src, caption) => setLightbox({ src, caption })}
          />
        ))}

        {/* Colour Story if present */}
        {project.colourStory && project.colourStory.length > 0 && (
          <section className="py-12 border-t border-oatmeal/70">
            <span className="font-mono text-xs tracking-[0.26em] text-rust block mb-2">
              {nextSeq()}. COLOUR STORY
            </span>
            <h2 className="font-serif text-3xl text-chocolate mb-8">
              Pantone Palette References
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {project.colourStory.map((swatch) => (
                <div
                  key={`${swatch.name}-${swatch.pantone}`}
                  className="bg-ivory border border-oatmeal p-3"
                >
                  <div
                    className="h-20 w-full border border-chocolate/10 mb-3"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="font-serif text-base text-chocolate leading-tight">
                    {swatch.name}
                  </div>
                  <div className="font-mono text-[10px] tracking-[0.14em] text-chocolate/65 uppercase">
                    {swatch.pantone || swatch.hex}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {orderedStages.slice(2).map((item) => (
          <StageBlock
            key={item.title}
            label={`${nextSeq()}. ${item.title}`}
            stage={item.stage}
            onInspect={(src, caption) => setLightbox({ src, caption })}
          />
        ))}

        {/* Prev / Next Project Spread */}
        <nav
          aria-label="Project Navigation"
          className="mt-16 pt-12 border-t border-oatmeal"
        >
          <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-rust mb-6 text-center">
            Continue Exploring Projects
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href={`/portfolio/${prevProject.slug}`}
              className="group p-5 bg-ivory/80 border border-oatmeal hover:border-rust transition-all duration-300 flex items-center gap-5 hover:-translate-y-0.5"
            >
              <div className="relative h-24 w-20 shrink-0 overflow-hidden border border-oatmeal bg-cream">
                <Image
                  src={prevProject.coverImage}
                  alt={prevProject.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="96px"
                />
              </div>
              <div className="min-w-0">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-chocolate/65 inline-flex items-center gap-1.5">
                  <ArrowLeft className="h-3 w-3 text-rust transition-transform group-hover:-translate-x-1" />{" "}
                  Previous · {prevProject.number}
                </span>
                <div className="font-serif text-2xl text-chocolate group-hover:text-rust mt-1 truncate">
                  {prevProject.title}
                </div>
                <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-chocolate/60 truncate">
                  {prevProject.subtitle}
                </div>
              </div>
            </Link>

            <Link
              href={`/portfolio/${nextProject.slug}`}
              className="group p-5 bg-ivory/80 border border-oatmeal hover:border-rust transition-all duration-300 flex items-center justify-end gap-5 text-right hover:-translate-y-0.5"
            >
              <div className="min-w-0">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-chocolate/65 inline-flex items-center justify-end gap-1.5">
                  Next · {nextProject.number}{" "}
                  <ArrowRight className="h-3 w-3 text-rust transition-transform group-hover:translate-x-1" />
                </span>
                <div className="font-serif text-2xl text-chocolate group-hover:text-rust mt-1 truncate">
                  {nextProject.title}
                </div>
                <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-chocolate/60 truncate">
                  {nextProject.subtitle}
                </div>
              </div>
              <div className="relative h-24 w-20 shrink-0 overflow-hidden border border-oatmeal bg-cream">
                <Image
                  src={nextProject.coverImage}
                  alt={nextProject.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="96px"
                />
              </div>
            </Link>
          </div>
        </nav>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-charcoal/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-cream border border-oatmeal p-4 sm:p-6 shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close enlarged view"
                onClick={() => setLightbox(null)}
                className="absolute top-3 right-3 z-10 h-9 w-9 bg-cream border border-oatmeal flex items-center justify-center text-chocolate hover:text-rust"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative h-[72vh] w-full bg-ivory">
                <Image
                  src={lightbox.src}
                  alt={lightbox.caption}
                  fill
                  className="object-contain p-2"
                  sizes="90vw"
                />
              </div>
              <p className="font-hand text-xl text-rust mt-3 text-center">
                {lightbox.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
