"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/data/portfolio";
import FashionIllustration from "./FashionIllustration";

interface ProjectCardProps {
  project: PortfolioProject;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const aspectClass =
    project.aspectRatio === "portrait"
      ? "aspect-[3/4]"
      : project.aspectRatio === "square"
      ? "aspect-square"
      : "aspect-[4/3]";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
      className="group flex flex-col bg-cream border border-oatmeal/80 hover:border-rust/70 transition-colors duration-300 shadow-[0_12px_32px_-20px_rgba(73,54,44,0.2)]"
    >
      <Link
        href={`/portfolio/${project.slug}`}
        className="block overflow-hidden relative"
      >
        <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <FashionIllustration
            variant={project.artworkVariant}
            annotation={project.annotation}
            placeholderLabel={project.stages.cover.imagePlaceholderLabel}
            interactive={false}
            className={`${aspectClass} w-full`}
          />
        </div>

        {/* Subtle Hover Reveal Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-300 flex items-end justify-end p-4">
          <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-1.5 bg-cream/95 text-chocolate px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] uppercase border border-oatmeal">
            Open Project <ArrowUpRight className="h-3.5 w-3.5 text-rust" />
          </span>
        </div>
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-rust">
              {project.category}
            </span>
            {project.year && (
              <span className="font-mono text-[10px] tracking-[0.18em] text-chocolate/60">
                {project.year}
              </span>
            )}
          </div>

          <Link href={`/portfolio/${project.slug}`}>
            <h3 className="font-serif text-xl sm:text-2xl text-chocolate group-hover:text-rust transition-colors leading-snug">
              {project.title}
            </h3>
          </Link>

          <p className="mt-2.5 text-sm leading-relaxed text-chocolate/75 line-clamp-3">
            {project.shortDescription}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-oatmeal/50 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[9px] tracking-[0.16em] uppercase px-2 py-0.5 bg-ivory text-chocolate/75 border border-oatmeal/60"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
