"use client";

import React, { useState, useEffect } from "react";
import { portfolioProjects, type PortfolioCategory } from "@/data/portfolio";
import ProjectCard from "./ProjectCard";

const categories: ("All" | PortfolioCategory)[] = [
  "All",
  "Knitwear Collections",
  "Fashion Illustrations",
  "Textile Experiments",
  "Technical Development",
];

interface ProjectGalleryProps {
  initialCategory?: string;
  compact?: boolean;
}

export default function ProjectGallery({
  initialCategory,
  compact = false,
}: ProjectGalleryProps) {
  const [selected, setSelected] = useState<"All" | PortfolioCategory>("All");

  useEffect(() => {
    if (
      initialCategory &&
      categories.includes(initialCategory as PortfolioCategory)
    ) {
      setSelected(initialCategory as PortfolioCategory);
    }
  }, [initialCategory]);

  const filtered =
    selected === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === selected);

  const displayed = compact ? filtered.slice(0, 6) : filtered;

  return (
    <section className="py-20 px-6 lg:px-10 bg-cream">
      <div className="mx-auto max-w-7xl">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-rust mb-3">
              Portfolio — Selected Works
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-chocolate tracking-[0.02em]">
              Collections, Illustrations &amp; Textile Studies
            </h2>
          </div>
          <p className="font-hand text-xl text-rust max-w-sm">
            Click any plate to open the full 10-stage design dossier.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio Categories"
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
                className={`px-4 py-2 text-xs tracking-[0.18em] uppercase transition-all duration-300 border ${
                  active
                    ? "bg-chocolate text-cream border-chocolate"
                    : "bg-ivory/60 text-chocolate border-oatmeal hover:border-rust hover:text-rust"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Masonry-Inspired Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {displayed.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
