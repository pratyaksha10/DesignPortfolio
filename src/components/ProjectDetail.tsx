"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { PortfolioProject, ProjectStage } from "@/data/portfolio";
import FashionIllustration from "./FashionIllustration";
import AnimatedYarn from "./AnimatedYarn";

interface ProjectDetailProps {
  project: PortfolioProject;
  nextProject: PortfolioProject;
  prevProject: PortfolioProject;
}

function StageBlock({
  number,
  stage,
  fallbackVariant,
}: {
  number: string;
  stage: ProjectStage;
  fallbackVariant: PortfolioProject["artworkVariant"];
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="py-12 border-t border-oatmeal/70"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tracking-[0.26em] text-rust">
              {number}
            </span>
            <span className="h-[1px] w-6 bg-oatmeal" />
          </div>
          <h2 className="font-serif text-3xl text-chocolate">{stage.title}</h2>
          <p className="text-sm leading-relaxed text-chocolate/80">
            {stage.description}
          </p>
          {stage.annotation && (
            <p className="font-hand text-xl text-rust pt-1">
              {stage.annotation}
            </p>
          )}
        </div>

        <div className="lg:col-span-8">
          <div className="bg-ivory/70 border border-oatmeal p-3 sm:p-4">
            <FashionIllustration
              variant={stage.artworkVariant || fallbackVariant}
              placeholderLabel={stage.imagePlaceholderLabel}
              annotation={stage.annotation}
              className="aspect-[16/10] w-full"
            />
          </div>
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

  return (
    <article className="bg-cream py-12 px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Back Breadcrumb */}
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] uppercase text-chocolate/75 hover:text-rust transition-colors mb-10"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
        </Link>

        {/* 01. PROJECT COVER */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-14"
        >
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-rust">
                01. Project Cover
              </span>
              {project.year && (
                <span className="font-mono text-[10px] tracking-[0.2em] text-chocolate/60">
                  / {project.year}
                </span>
              )}
            </div>

            <span className="inline-block font-mono text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 bg-ivory border border-oatmeal text-chocolate/80">
              {project.category}
            </span>

            <h1 className="font-serif text-4xl sm:text-5xl text-chocolate leading-[1.08]">
              {project.title}
            </h1>

            <p className="text-base leading-relaxed text-chocolate/80">
              {project.shortDescription}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-ivory border border-oatmeal p-3 sm:p-4 shadow-md">
              <FashionIllustration
                variant={stages.cover.artworkVariant || project.artworkVariant}
                placeholderLabel={stages.cover.imagePlaceholderLabel}
                annotation={stages.cover.annotation || project.annotation}
                className="aspect-[4/3] w-full"
              />
            </div>
          </div>
        </motion.header>

        <AnimatedYarn variant="divider" color="#A45D43" className="mb-4" />

        {/* 02. PROJECT INTRODUCTION */}
        <section className="py-12 border-t border-oatmeal/70">
          <div className="max-w-3xl">
            <span className="font-mono text-xs tracking-[0.26em] text-rust block mb-2">
              02. PROJECT INTRODUCTION
            </span>
            <h2 className="font-serif text-3xl text-chocolate mb-4">
              {stages.introduction.title}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-chocolate/85">
              {stages.introduction.description}
            </p>
          </div>
        </section>

        {/* 03. INSPIRATION */}
        {stages.inspiration && (
          <StageBlock
            number="03. INSPIRATION"
            stage={stages.inspiration}
            fallbackVariant={project.artworkVariant}
          />
        )}

        {/* 04. MOODBOARD */}
        {stages.moodboard && (
          <StageBlock
            number="04. MOODBOARD"
            stage={stages.moodboard}
            fallbackVariant={project.artworkVariant}
          />
        )}

        {/* 05. COLOUR STORY */}
        {project.colourStory && project.colourStory.length > 0 && (
          <section className="py-12 border-t border-oatmeal/70">
            <span className="font-mono text-xs tracking-[0.26em] text-rust block mb-2">
              05. COLOUR STORY
            </span>
            <h2 className="font-serif text-3xl text-chocolate mb-8">
              Project Colour Palette
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
              {project.colourStory.map((swatch) => (
                <div
                  key={swatch.name}
                  className="bg-ivory border border-oatmeal p-3"
                >
                  <div
                    className="h-24 w-full border border-chocolate/15 mb-3"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="font-serif text-lg text-chocolate">
                    {swatch.name}
                  </div>
                  <div className="font-mono text-[10px] tracking-[0.16em] text-chocolate/65 uppercase">
                    {swatch.hex}
                  </div>
                  {swatch.note && (
                    <div className="font-hand text-base text-rust mt-1">
                      {swatch.note}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 06. YARN AND MATERIAL RESEARCH */}
        {stages.yarnResearch && (
          <StageBlock
            number="06. YARN AND MATERIAL RESEARCH"
            stage={stages.yarnResearch}
            fallbackVariant={project.secondaryVariant || "cable-swatch"}
          />
        )}

        {/* 07. STITCH EXPLORATION */}
        {stages.stitchExploration && (
          <StageBlock
            number="07. STITCH EXPLORATION"
            stage={stages.stitchExploration}
            fallbackVariant={project.secondaryVariant || "cable-swatch"}
          />
        )}

        {/* 08. FASHION ILLUSTRATIONS */}
        {stages.fashionIllustrations && (
          <StageBlock
            number="08. FASHION ILLUSTRATIONS"
            stage={stages.fashionIllustrations}
            fallbackVariant="croquis-study"
          />
        )}

        {/* 09. TECHNICAL DEVELOPMENT */}
        {stages.technicalDevelopment && (
          <StageBlock
            number="09. TECHNICAL DEVELOPMENT"
            stage={stages.technicalDevelopment}
            fallbackVariant="technical-flat-cardigan"
          />
        )}

        {/* 10. FINAL OUTCOME */}
        {stages.finalOutcome && (
          <StageBlock
            number="10. FINAL OUTCOME"
            stage={stages.finalOutcome}
            fallbackVariant={project.artworkVariant}
          />
        )}

        {/* Next / Previous Project Navigation */}
        <nav
          aria-label="Project Navigation"
          className="mt-16 pt-10 border-t border-oatmeal flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6"
        >
          <Link
            href={`/portfolio/${prevProject.slug}`}
            className="group p-5 bg-ivory/70 border border-oatmeal hover:border-rust transition-colors flex-1"
          >
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-chocolate/65 inline-flex items-center gap-1.5">
              <ArrowLeft className="h-3 w-3" /> Previous Project
            </span>
            <div className="font-serif text-xl text-chocolate group-hover:text-rust mt-1">
              {prevProject.title}
            </div>
          </Link>

          <Link
            href={`/portfolio/${nextProject.slug}`}
            className="group p-5 bg-ivory/70 border border-oatmeal hover:border-rust transition-colors flex-1 sm:text-right"
          >
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-chocolate/65 inline-flex items-center gap-1.5 sm:justify-end">
              Next Project <ArrowRight className="h-3 w-3" />
            </span>
            <div className="font-serif text-xl text-chocolate group-hover:text-rust mt-1">
              {nextProject.title}
            </div>
          </Link>
        </nav>
      </div>
    </article>
  );
}
