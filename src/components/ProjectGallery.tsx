"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  portfolioProjects,
  type PortfolioCategory,
} from "@/data/portfolio";
import { useProjectOverlay } from "./ProjectOverlayContext";

const categories: ("All" | PortfolioCategory)[] = [
  "All",
  "Knitwear Collections",
  "Print Design",
  "Fashion Illustrations",
];

interface ProjectGalleryProps {
  initialCategory?: string;
  compact?: boolean;
}

export default function ProjectGallery({
  initialCategory,
  compact = false,
}: ProjectGalleryProps) {
  const { openProject, activeSlug } = useProjectOverlay();
  const [selected, setSelected] = useState<"All" | PortfolioCategory>("All");
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null);

  useEffect(() => {
    if (
      initialCategory &&
      categories.includes(initialCategory as PortfolioCategory)
    ) {
      setSelected(initialCategory as PortfolioCategory);
    }
  }, [initialCategory]);

  useEffect(() => {
    let highlightTimer: ReturnType<typeof setTimeout> | undefined;
    const onLocate = (e: Event) => {
      const slug = (e as CustomEvent<string>).detail;
      if (!slug) return;
      setSelected("All");
      setHighlightedSlug(slug);
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(`project-card-${slug}`);
          el?.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 60);
      });
      if (highlightTimer) clearTimeout(highlightTimer);
      highlightTimer = setTimeout(() => {
        setHighlightedSlug(null);
      }, 2000);
    };
    window.addEventListener("shresth_locate_project", onLocate);
    return () => {
      window.removeEventListener("shresth_locate_project", onLocate);
      if (highlightTimer) clearTimeout(highlightTimer);
    };
  }, []);

  const filtered =
    selected === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === selected);

  const displayed = compact ? filtered.slice(0, 6) : filtered;

  return (
    <section id="portfolio" className="py-20 px-6 lg:px-10 atelier-bg-sage scroll-mt-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-rust mb-3">
              Portfolio Contents (01–05)
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-chocolate tracking-[0.02em]">
              Knitwear, Sportswear, Print &amp; Illustration
            </h2>
          </div>
          <p className="font-hand text-xl text-rust max-w-sm">
            Click any project overview to open its slidable dossier overlay.
          </p>
        </div>

        {/* Filters */}
        <div
          role="tablist"
          className="flex flex-wrap gap-2.5 pb-10 border-b border-oatmeal/70 mb-12"
        >
          {categories.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(cat)}
                className={`px-4 py-2 text-xs tracking-[0.18em] uppercase transition-all duration-300 border ${active
                    ? "bg-charcoal text-cream border-charcoal"
                    : "bg-ivory/60 text-chocolate border-oatmeal hover:border-rust hover:text-rust"
                  }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Equal-Size Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {displayed.map((project, idx) => {
            const isOpen = activeSlug === project.slug;
            const isHighlighted = highlightedSlug === project.slug;
            return (
              <motion.article
                key={project.slug}
                id={`project-card-${project.slug}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: (idx % 3) * 0.08 }}
                className={`group h-full flex flex-col bg-cream border transition-all duration-300 scroll-mt-28 shadow-[0_12px_32px_-20px_rgba(44,32,26,0.22)] ${isOpen || isHighlighted
                    ? "border-rust ring-2 ring-rust/40"
                    : "border-oatmeal/80 hover:border-rust/70 hover:-translate-y-1"
                  }`}
              >
                <button
                  type="button"
                  onClick={() => openProject(project.slug)}
                  className="block w-full text-left overflow-hidden relative bg-ivory"
                >
                  <div className="relative aspect-[7/5] w-full overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                    <Image
                      src={project.coverImage}
                      alt={project.title}
                      fill
                      className="object-cover"
                      sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                    />
                  </div>

                  {/* Project Number Badge */}
                  <span className="absolute top-3 left-3 bg-charcoal/85 text-cream px-2.5 py-1 font-mono text-[10px] tracking-[0.22em]">
                    PROJECT {project.number}
                  </span>
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-rust">
                        {project.category}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-chocolate/60">
                        {project.year}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openProject(project.slug)}
                      className="text-left w-full"
                    >
                      <h3 className="font-serif text-2xl text-chocolate group-hover:text-rust transition-colors leading-snug">
                        {project.title}
                      </h3>
                      <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-chocolate/65 mt-0.5">
                        {project.subtitle}
                      </p>
                    </button>

                    <p className="mt-3 text-sm leading-relaxed text-chocolate/80 line-clamp-3">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-oatmeal/50 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[9px] tracking-[0.14em] uppercase px-2 py-0.5 bg-ivory text-chocolate/75 border border-oatmeal/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => openProject(project.slug)}
                      className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.18em] uppercase text-rust hover:text-chocolate transition-colors shrink-0"
                    >
                      <span>Open Overview</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
