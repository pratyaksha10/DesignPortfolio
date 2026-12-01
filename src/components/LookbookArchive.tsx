"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";
import { allLookbookPages } from "@/data/portfolio";
import portfolioText from "@/data/portfolioText.json";

const sections = [
  "All Plates",
  "Designer Profile",
  "Contents",
  "01 · Neural Reflex",
  "02 · Prahar",
  "03 · Sutra",
  "04 · Jhalak",
  "05 · Illustration",
];

const archiveSectionPills = sections.filter((s) => s !== "All Plates");

const archivePages = allLookbookPages.filter(
  (p) => p.section !== "Contact" && p.section !== "Back Cover"
);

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

export default function LookbookArchive({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [selectedSection, setSelectedSection] = useState("All Plates");
  const [showAll, setShowAll] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<number>(1);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  const filtered =
    selectedSection === "All Plates"
      ? archivePages
      : archivePages.filter((p) => p.section === selectedSection);

  const displayed =
    showAll || selectedSection !== "All Plates" || !compact
      ? showAll || selectedSection !== "All Plates"
        ? filtered
        : filtered.slice(0, 12)
      : filtered.slice(0, 12);

  const activePage =
    activeIndex !== null ? archivePages[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex !== null && scrollBodyRef.current) {
      scrollBodyRef.current.scrollTo({
        top: 0,
        behavior: "instant" as ScrollBehavior,
      });
    }
  }, [activeIndex]);

  const openPlate = (pageNumber: number) => {
    const idx = archivePages.findIndex((p) => p.page === pageNumber);
    if (idx >= 0) {
      setDirection(1);
      setActiveIndex(idx);
    }
  };

  const closePopup = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const nextPlate = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % archivePages.length
    );
  }, []);

  const prevPlate = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + archivePages.length) % archivePages.length
    );
  }, []);

  const jumpToSection = (sectionName: string) => {
    const targetIdx = archivePages.findIndex((p) => p.section === sectionName);
    if (targetIdx < 0 || activeIndex === null) return;
    if (targetIdx === activeIndex) return;
    setDirection(targetIdx > activeIndex ? 1 : -1);
    setActiveIndex(targetIdx);
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePopup();
      if (e.key === "ArrowRight") nextPlate();
      if (e.key === "ArrowLeft") prevPlate();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, closePopup, nextPlate, prevPlate]);

  const rawText = activePage
    ? portfolioText.find((t) => t.page === activePage.page)?.text?.trim() ?? ""
    : "";

  const activeText = rawText
    .split("\n")
    .map((line) => line.trim())
    .filter((trimmed) => {
      if (!trimmed) return true;
      if (trimmed === String(activePage?.page)) return false;
      if (/^\d{1,2}$/.test(trimmed)) return false;
      if (/^PORTFOLIO\s*\|\s*SHRESTH-PROJECT-\d+$/i.test(trimmed)) return false;
      return true;
    })
    .filter((line, idx, arr) => idx === 0 || line !== arr[idx - 1] || line === "")
    .join("\n")
    .trim();

  return (
    <section
      id="lookbook"
      className="py-20 px-6 lg:px-10 atelier-bg-linen border-t border-oatmeal/70 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-rust mb-3">
              Complete Portfolio Archive
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-chocolate">
              Full Lookbook &amp; Editorial Index
            </h2>
          </div>
          <p className="font-hand text-xl text-rust max-w-sm">
            Every single page from the portfolio — click any plate to inspect with its original text.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pb-8 mb-10 border-b border-oatmeal/70">
          {sections.map((sec) => {
            const active = selectedSection === sec;
            return (
              <button
                key={sec}
                type="button"
                onClick={() => {
                  setSelectedSection(sec);
                  setActiveIndex(null);
                }}
                className={`px-3.5 py-2 font-mono text-[10px] tracking-[0.18em] uppercase border transition-colors ${
                  active
                    ? "bg-charcoal text-cream border-charcoal"
                    : "bg-cream text-chocolate border-oatmeal hover:border-rust hover:text-rust"
                }`}
              >
                {sec}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {displayed.map((item, idx) => (
            <motion.button
              key={item.page}
              type="button"
              onClick={() => openPlate(item.page)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.4, delay: (idx % 6) * 0.04 }}
              className="group text-left bg-cream border border-oatmeal hover:border-rust transition-all duration-300 p-2 shadow-xs hover:shadow-md"
            >
              <div className="relative aspect-[7/5] w-full overflow-hidden bg-ivory">
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width:768px) 45vw, 16vw"
                />
                <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-2 right-2 h-7 w-7 bg-charcoal/85 text-cream flex items-center justify-center">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="mt-2 px-0.5">
                <span className="font-mono text-[9px] tracking-[0.12em] uppercase text-chocolate/70 block truncate">
                  {item.label}
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {selectedSection === "All Plates" && filtered.length > 12 && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-3 bg-charcoal text-cream px-8 py-4 font-mono text-xs tracking-[0.24em] uppercase hover:bg-rust transition-colors"
            >
              {showAll
                ? "Show Fewer Plates ↑"
                : `Show All ${filtered.length} Lookbook Plates ↓`}
            </button>
          </div>
        )}
      </div>

      {/* Overlapping Slidable Lookbook Popup (matching Project Overlay) */}
      <AnimatePresence>
        {activePage && activeIndex !== null && (
          <motion.div
            key="lookbook-overlay-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={closePopup}
            className="fixed inset-0 z-50 bg-charcoal/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 lg:p-8"
          >
            <motion.div
              key="lookbook-overlay-sheet"
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl h-[92dvh] max-h-[92dvh] bg-cream border border-oatmeal shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Sticky Top Bar: Back to Main Website + Section Pills + Close */}
              <div className="shrink-0 bg-ivory/95 backdrop-blur-sm border-b border-oatmeal px-3.5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={closePopup}
                  className="order-1 inline-flex items-center gap-1.5 sm:gap-2 bg-charcoal text-cream px-3 sm:px-4 py-2 font-mono text-[9px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.2em] uppercase hover:bg-rust transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                  <span>Back to Main Website</span>
                </button>

                {/* Quick Section Pills (scrollable on mobile) */}
                <div className="order-3 w-full lg:order-2 lg:w-auto flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 lg:pb-0">
                  {archiveSectionPills.map((sec) => (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => jumpToSection(sec)}
                      className={`shrink-0 px-2.5 py-1.5 font-mono text-[9px] tracking-[0.12em] uppercase border transition-colors whitespace-nowrap ${
                        activePage.section === sec
                          ? "bg-rust text-cream border-rust"
                          : "bg-cream text-chocolate/75 border-oatmeal hover:border-rust hover:text-rust"
                      }`}
                    >
                      {sec}
                    </button>
                  ))}
                </div>

                {/* Close */}
                <button
                  type="button"
                  aria-label="Close lookbook plate"
                  onClick={closePopup}
                  className="order-2 lg:order-3 h-8 w-8 border border-oatmeal bg-cream flex items-center justify-center text-chocolate hover:border-rust hover:text-rust transition-colors shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable & Slidable Plate Body */}
              <div
                ref={scrollBodyRef}
                className="flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-4 sm:px-10 py-6 sm:py-8"
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activePage.page}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                  >
                    <div className="lg:col-span-7 bg-ivory border border-oatmeal p-3 shadow-md">
                      <div className="relative aspect-[7/5] w-full overflow-hidden bg-cream">
                        <Image
                          src={activePage.src}
                          alt={activePage.label}
                          fill
                          className="object-cover"
                          sizes="(max-width:1024px) 95vw, 55vw"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-5 space-y-4">
                      <span className="font-mono text-[11px] tracking-[0.26em] uppercase text-rust block">
                        {activePage.section} · Plate{" "}
                        {String(activeIndex + 1).padStart(2, "0")} /{" "}
                        {String(archivePages.length).padStart(2, "0")}
                      </span>
                      <h3 className="font-serif text-3xl sm:text-4xl text-chocolate leading-[1.08]">
                        {activePage.label}
                      </h3>
                      {activeText && (
                        <div className="pt-4 border-t border-oatmeal text-sm leading-relaxed text-chocolate/85 whitespace-pre-line font-sans">
                          {activeText}
                        </div>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Sticky Bottom Bar: Slide Prev/Next + Back to Main Website */}
              <div className="shrink-0 bg-ivory/95 border-t border-oatmeal px-3 sm:px-8 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={prevPlate}
                  className="inline-flex items-center justify-center gap-1 sm:gap-2 border border-oatmeal bg-cream px-3 sm:px-4 py-2.5 font-mono text-[9px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.18em] uppercase text-chocolate hover:border-rust hover:text-rust transition-colors whitespace-nowrap"
                >
                  <ChevronLeft className="h-3.5 w-3.5 shrink-0" />
                  <span>Prev</span>
                </button>

                <button
                  type="button"
                  onClick={closePopup}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-charcoal text-cream px-3 sm:px-5 py-2.5 font-mono text-[9px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.2em] uppercase hover:bg-rust transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                  <span>Back to Main Website</span>
                </button>

                <button
                  type="button"
                  onClick={nextPlate}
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
    </section>
  );
}
