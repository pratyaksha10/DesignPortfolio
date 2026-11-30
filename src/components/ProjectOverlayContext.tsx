"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import {
  portfolioProjects,
  type PortfolioProject,
  type ProjectStage,
} from "@/data/portfolio";

interface ProjectOverlayContextValue {
  activeSlug: string | null;
  openProject: (slug: string) => void;
  closeProject: () => void;
  nextProject: () => void;
  prevProject: () => void;
}

const ProjectOverlayContext = createContext<ProjectOverlayContextValue | null>(
  null
);

export function useProjectOverlay() {
  const ctx = useContext(ProjectOverlayContext);
  if (!ctx) {
    throw new Error(
      "useProjectOverlay must be used within a ProjectOverlayProvider"
    );
  }
  return ctx;
}

function getOrderedStages(project: PortfolioProject) {
  const { stages } = project;
  const list: { title: string; stage: ProjectStage }[] = [
    { title: "CONCEPT & INTRODUCTION", stage: stages.introduction },
  ];
  if (stages.inspiration) {
    list.push({ title: "RESEARCH & INSPIRATION", stage: stages.inspiration });
  }
  if (stages.moodboard) {
    list.push({ title: "PROFILES & DEVELOPMENT", stage: stages.moodboard });
  }
  if (stages.yarnResearch) {
    list.push({ title: "YARN & MATERIAL RESEARCH", stage: stages.yarnResearch });
  }
  if (stages.stitchExploration) {
    list.push({ title: "STITCH EXPLORATION", stage: stages.stitchExploration });
  }
  if (stages.fashionIllustrations) {
    list.push({
      title: "FIELD ILLUSTRATIONS",
      stage: stages.fashionIllustrations,
    });
  }
  if (stages.technicalDevelopment) {
    list.push({
      title: "DESIGN DEVELOPMENT & FLATS",
      stage: stages.technicalDevelopment,
    });
  }
  if (stages.finalOutcome) {
    list.push({ title: "FINAL OUTCOME", stage: stages.finalOutcome });
  }
  return list;
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 72 : -72,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -72 : 72,
    opacity: 0,
  }),
};

export function ProjectOverlayProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [direction, setDirection] = useState<number>(1);
  const [lightbox, setLightbox] = useState<{
    src: string;
    caption: string;
  } | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeSlug && scrollBodyRef.current) {
      scrollBodyRef.current.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [activeSlug]);

  const activeIndex = activeSlug
    ? portfolioProjects.findIndex((p) => p.slug === activeSlug)
    : -1;
  const activeProject =
    activeIndex >= 0 ? portfolioProjects[activeIndex] : null;

  const openProject = useCallback((slug: string) => {
    setDirection(1);
    setActiveSlug(slug);
  }, []);

  const closeProject = useCallback(() => {
    setLightbox(null);
    setActiveSlug(null);
  }, []);

  const nextProject = useCallback(() => {
    if (activeIndex < 0) return;
    setDirection(1);
    const nextIdx = (activeIndex + 1) % portfolioProjects.length;
    setActiveSlug(portfolioProjects[nextIdx].slug);
  }, [activeIndex]);

  const prevProject = useCallback(() => {
    if (activeIndex < 0) return;
    setDirection(-1);
    const prevIdx =
      (activeIndex - 1 + portfolioProjects.length) % portfolioProjects.length;
    setActiveSlug(portfolioProjects[prevIdx].slug);
  }, [activeIndex]);

  const selectProjectByIndex = useCallback(
    (targetIdx: number) => {
      if (targetIdx === activeIndex) return;
      setDirection(targetIdx > activeIndex ? 1 : -1);
      setActiveSlug(portfolioProjects[targetIdx].slug);
    },
    [activeIndex]
  );

  // Keyboard navigation
  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightbox) {
        if (e.key === "Escape") setLightbox(null);
        return;
      }
      if (e.key === "Escape") closeProject();
      if (e.key === "ArrowRight") nextProject();
      if (e.key === "ArrowLeft") prevProject();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject, lightbox, closeProject, nextProject, prevProject]);

  return (
    <ProjectOverlayContext.Provider
      value={{
        activeSlug,
        openProject,
        closeProject,
        nextProject,
        prevProject,
      }}
    >
      {children}

      {/* Overlapping Slidable Project Dossier */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            key="project-overlay-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={closeProject}
            className="fixed inset-0 z-50 bg-charcoal/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 lg:p-8"
          >
            <motion.div
              key="project-overlay-sheet"
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl h-[92dvh] max-h-[92dvh] bg-cream border border-oatmeal shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Sticky Top Bar: Back to Main Website + Slide Pills + Close */}
              <div className="shrink-0 bg-ivory/95 backdrop-blur-sm border-b border-oatmeal px-3.5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={closeProject}
                  className="order-1 inline-flex items-center gap-1.5 sm:gap-2 bg-charcoal text-cream px-3 sm:px-4 py-2 font-mono text-[9px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.2em] uppercase hover:bg-rust transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                  <span>Back to Main Website</span>
                </button>

                {/* Quick Slide Pills (scrollable on mobile) */}
                <div className="order-3 w-full lg:order-2 lg:w-auto flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 lg:pb-0">
                  {portfolioProjects.map((p, idx) => (
                    <button
                      key={p.slug}
                      type="button"
                      onClick={() => selectProjectByIndex(idx)}
                      className={`shrink-0 px-2.5 py-1.5 font-mono text-[9px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.14em] uppercase border transition-colors whitespace-nowrap ${
                        p.slug === activeProject.slug
                          ? "bg-rust text-cream border-rust"
                          : "bg-cream text-chocolate/75 border-oatmeal hover:border-rust hover:text-rust"
                      }`}
                    >
                      {p.number} · {p.title}
                    </button>
                  ))}
                </div>

                {/* Close */}
                <button
                  type="button"
                  aria-label="Close project overview"
                  onClick={closeProject}
                  className="order-2 lg:order-3 h-8 w-8 border border-oatmeal bg-cream flex items-center justify-center text-chocolate hover:border-rust hover:text-rust transition-colors shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable & Slidable Project Body */}
              <div
                ref={scrollBodyRef}
                className="flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-4 sm:px-10 py-6 sm:py-8"
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activeProject.slug}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-8"
                  >
                    {/* Hero Intro */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-8 border-b border-oatmeal">
                      <div className="lg:col-span-6 space-y-4">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-[11px] tracking-[0.26em] uppercase text-rust">
                            Project {activeProject.number} / 05 ·{" "}
                            {activeProject.category}
                          </span>
                        </div>
                        <h2 className="font-serif text-4xl sm:text-5xl text-chocolate leading-[1.04]">
                          {activeProject.title}
                        </h2>
                        <p className="font-serif italic text-xl text-rust">
                          {activeProject.subtitle}
                        </p>
                        <p className="text-sm sm:text-base leading-relaxed text-chocolate/85">
                          {activeProject.shortDescription}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-1">
                          {activeProject.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 bg-ivory text-chocolate/80 border border-oatmeal"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="lg:col-span-6 bg-ivory border border-oatmeal p-3 shadow-md">
                        <div className="relative aspect-[7/5] w-full overflow-hidden bg-cream">
                          <Image
                            src={activeProject.coverImage}
                            alt={activeProject.title}
                            fill
                            className="object-cover"
                            sizes="(max-width:768px) 95vw, 45vw"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Colour Story */}
                    {activeProject.colourStory &&
                      activeProject.colourStory.length > 0 && (
                        <div className="pb-8 border-b border-oatmeal">
                          <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-rust mb-4">
                            Pantone Colour Palette
                          </p>
                          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                            {activeProject.colourStory.map((swatch) => (
                              <div
                                key={`${swatch.name}-${swatch.pantone}`}
                                className="bg-ivory/70 border border-oatmeal p-2.5"
                              >
                                <div
                                  className="h-12 w-full border border-chocolate/10 mb-2"
                                  style={{ backgroundColor: swatch.hex }}
                                />
                                <div className="font-serif text-sm text-chocolate">
                                  {swatch.name}
                                </div>
                                <div className="font-mono text-[9px] tracking-[0.14em] text-chocolate/60 uppercase">
                                  {swatch.pantone || swatch.hex}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                    {/* Stages */}
                    <div className="divide-y divide-oatmeal/70">
                      {getOrderedStages(activeProject).map((item, idx) => {
                        const images =
                          item.stage.images ||
                          (item.stage.image ? [item.stage.image] : []);
                        return (
                          <div
                            key={item.title}
                            className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                          >
                            <div className="lg:col-span-4 space-y-2.5">
                              <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-rust block">
                                {String(idx + 1).padStart(2, "0")}.{" "}
                                {item.title}
                              </span>
                              <h3 className="font-serif text-2xl text-chocolate">
                                {item.stage.title}
                              </h3>
                              <p className="text-sm leading-relaxed text-chocolate/80">
                                {item.stage.description}
                              </p>
                              {item.stage.annotation && (
                                <p className="font-hand text-lg text-rust">
                                  {item.stage.annotation}
                                </p>
                              )}
                            </div>

                            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {images.map((src, i) => (
                                <button
                                  key={src}
                                  type="button"
                                  onClick={() =>
                                    setLightbox({
                                      src,
                                      caption: `${activeProject.title} — ${item.stage.title}`,
                                    })
                                  }
                                  className={`group relative overflow-hidden border border-oatmeal bg-ivory block text-left ${
                                    images.length === 1 ||
                                    (i === 0 && images.length % 2 === 1)
                                      ? "sm:col-span-2 aspect-[7/5]"
                                      : "aspect-[7/5]"
                                  }`}
                                >
                                  <Image
                                    src={src}
                                    alt={`${item.stage.title} — ${i + 1}`}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                                    sizes="(max-width:768px) 95vw, 45vw"
                                  />
                                  <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-2.5 right-2.5 bg-charcoal/85 text-cream px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] uppercase inline-flex items-center gap-1">
                                    <Maximize2 className="h-3 w-3" /> Enlarge
                                  </span>
                                </button>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Sticky Bottom Bar: Slide Prev/Next + Back to Main Website */}
              <div className="shrink-0 bg-ivory/95 border-t border-oatmeal px-3 sm:px-8 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={prevProject}
                  className="inline-flex items-center justify-center gap-1 sm:gap-2 border border-oatmeal bg-cream px-3 sm:px-4 py-2.5 font-mono text-[9px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.18em] uppercase text-chocolate hover:border-rust hover:text-rust transition-colors whitespace-nowrap"
                >
                  <ChevronLeft className="h-3.5 w-3.5 shrink-0" />
                  <span>Prev</span>
                </button>

                <button
                  type="button"
                  onClick={closeProject}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-charcoal text-cream px-3 sm:px-5 py-2.5 font-mono text-[9px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.2em] uppercase hover:bg-rust transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                  <span>Back to Main Website</span>
                </button>

                <button
                  type="button"
                  onClick={nextProject}
                  className="inline-flex items-center justify-center gap-1 sm:gap-2 border border-oatmeal bg-cream px-3 sm:px-4 py-2.5 font-mono text-[9px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.18em] uppercase text-chocolate hover:border-rust hover:text-rust transition-colors whitespace-nowrap"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enlarged Image Lightbox inside Overlay */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[60] bg-charcoal/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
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
              <div className="relative aspect-[7/5] max-h-[75vh] w-full bg-ivory mx-auto">
                <Image
                  src={lightbox.src}
                  alt={lightbox.caption}
                  fill
                  className="object-contain p-1"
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
    </ProjectOverlayContext.Provider>
  );
}
