"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { useProjectOverlay } from "./ProjectOverlayContext";

const portfolioDropdown = [
  { label: "All Projects (01–05)", href: "#portfolio", slug: null as string | null },
  {
    label: "01 · Neural Reflex (Table Tennis)",
    href: "#portfolio",
    slug: "neural-reflex-table-tennis-sportswear",
  },
  {
    label: "02 · Prahar (Boxing Costume)",
    href: "#portfolio",
    slug: "prahar-boxing-costume",
  },
  {
    label: "03 · Sutra (Hand Flat Knitting)",
    href: "#portfolio",
    slug: "sutra-hand-flat-knitting",
  },
  {
    label: "04 · Jhalak (Print Design)",
    href: "#portfolio",
    slug: "jhalak-print-design",
  },
  {
    label: "05 · Warangal Illustrations",
    href: "#portfolio",
    slug: "warangal-illustration-series",
  },
];

const processDropdown = [
  { label: "Inspiration & Trend Study", href: "#inspiration" },
  { label: "Concept & Moodboards", href: "#concept-development" },
  { label: "Colour & Yarn Studies", href: "#yarn-exploration" },
  { label: "Stitch Experimentation", href: "#stitch-experimentation" },
  { label: "Range Plan & Flats", href: "#technical-development" },
];

type NavSection = "home" | "about" | "portfolio" | "process" | "lookbook" | "contact";

const sectionIds: NavSection[] = [
  "home",
  "about",
  "portfolio",
  "process",
  "lookbook",
  "contact",
];

export default function Navbar() {
  const pathname = usePathname();
  const { openProject, closeProject } = useProjectOverlay();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSection>("home");

  const updateScrollState = useCallback(() => {
    setScrolled(window.scrollY > 24);

    if (pathname !== "/") return;

    const nearBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 120;
    if (nearBottom) {
      setActiveSection("contact");
      return;
    }

    const triggerY = window.scrollY + 180;
    let current: NavSection = "home";
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= triggerY) {
          current = id;
        }
      }
    }
    setActiveSection(current);
  }, [pathname]);

  useEffect(() => {
    updateScrollState();
    const raf = requestAnimationFrame(updateScrollState);
    const settleTimer = setTimeout(updateScrollState, 150);

    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    window.addEventListener("hashchange", updateScrollState);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(settleTimer);
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      window.removeEventListener("hashchange", updateScrollState);
    };
  }, [pathname, updateScrollState]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const isNavActive = (key: NavSection) => {
    if (pathname === "/") {
      return activeSection === key;
    }
    if (key === "home") return pathname === "/";
    if (key === "about") return pathname === "/about";
    if (key === "portfolio") return pathname.startsWith("/portfolio");
    if (key === "process") return pathname.startsWith("/process");
    if (key === "lookbook") return pathname === "/lookbook";
    if (key === "contact") return pathname === "/contact";
    return false;
  };

  const navLinkClass = (active: boolean) =>
    `relative py-1 text-xs tracking-[0.2em] uppercase transition-colors duration-300 ${active ? "text-rust font-medium" : "text-chocolate hover:text-rust"
    }`;

  const renderUnderline = (active: boolean) => (
    <span
      className={`absolute left-0 -bottom-1 h-[1.5px] bg-rust transition-all duration-300 ${active ? "w-full" : "w-0 group-hover:w-full"
        }`}
    />
  );

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-500 ${scrolled
            ? "bg-cream/92 backdrop-blur-md border-b border-oatmeal/70 py-3.5 shadow-[0_4px_24px_-12px_rgba(44,32,26,0.12)]"
            : "bg-cream/85 backdrop-blur-sm border-b border-oatmeal/40 py-5"
          }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Logo */}
          <Link
            href="/"
            className="group flex flex-col items-start leading-none focus:outline-none"
          >
            <span className="font-serif text-2xl sm:text-[26px] tracking-[0.22em] text-chocolate transition-colors group-hover:text-rust">
              SHRESTH
            </span>
            <span className="font-mono text-[9px] tracking-[0.28em] text-chocolate/60 uppercase mt-0.5">
              The Art of Knit · Knitwear Design
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            <Link
              href={pathname === "/" ? "#home" : "/#home"}
              onClick={closeProject}
              className={navLinkClass(isNavActive("home"))}
            >
              <span className="relative group">
                HOME
                {renderUnderline(isNavActive("home"))}
              </span>
            </Link>

            <Link
              href={pathname === "/" ? "#about" : "/#about"}
              onClick={closeProject}
              className={navLinkClass(isNavActive("about"))}
            >
              <span className="relative group">
                ABOUT
                {renderUnderline(isNavActive("about"))}
              </span>
            </Link>

            {/* PORTFOLIO Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("portfolio")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href={pathname === "/" ? "#portfolio" : "/#portfolio"}
                onClick={closeProject}
                className={`${navLinkClass(
                  isNavActive("portfolio")
                )} inline-flex items-center gap-1`}
              >
                <span className="relative group">
                  PORTFOLIO
                  {renderUnderline(isNavActive("portfolio"))}
                </span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-300 ${openDropdown === "portfolio" ? "rotate-180 text-rust" : ""
                    }`}
                />
              </Link>

              <AnimatePresence>
                {openDropdown === "portfolio" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="absolute left-0 top-full pt-3 w-72"
                  >
                    <div className="bg-cream border border-oatmeal/80 shadow-xl p-3 rounded-sm">
                      <div className="font-hand text-sm text-rust px-3 pb-1.5 border-b border-oatmeal/50 mb-1.5">
                        Contents — 5 Projects
                      </div>
                      {portfolioDropdown.map((item) =>
                        item.slug ? (
                          <button
                            key={item.label}
                            type="button"
                            onClick={() => {
                              openProject(item.slug!);
                              setOpenDropdown(null);
                            }}
                            className="block w-full text-left px-3 py-2 text-[11px] tracking-[0.12em] uppercase text-chocolate hover:text-rust hover:bg-ivory/70 transition-colors rounded-sm"
                          >
                            {item.label}
                          </button>
                        ) : (
                          <Link
                            key={item.label}
                            href={pathname === "/" ? item.href : `/${item.href}`}
                            onClick={() => {
                              closeProject();
                              setOpenDropdown(null);
                            }}
                            className="block px-3 py-2 text-[11px] tracking-[0.12em] uppercase text-chocolate hover:text-rust hover:bg-ivory/70 transition-colors rounded-sm"
                          >
                            {item.label}
                          </Link>
                        )
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* PROCESS Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("process")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href={pathname === "/" ? "#process" : "/#process"}
                onClick={closeProject}
                className={`${navLinkClass(
                  isNavActive("process")
                )} inline-flex items-center gap-1`}
              >
                <span className="relative group">
                  PROCESS
                  {renderUnderline(isNavActive("process"))}
                </span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-300 ${openDropdown === "process" ? "rotate-180 text-rust" : ""
                    }`}
                />
              </Link>

              <AnimatePresence>
                {openDropdown === "process" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="absolute left-0 top-full pt-3 w-64"
                  >
                    <div className="bg-cream border border-oatmeal/80 shadow-xl p-3 rounded-sm">
                      <div className="font-hand text-sm text-rust px-3 pb-1.5 border-b border-oatmeal/50 mb-1.5">
                        From Idea to Garment
                      </div>
                      {processDropdown.map((item) => (
                        <Link
                          key={item.label}
                          href={pathname === "/" ? item.href : `/${item.href}`}
                          onClick={() => {
                            closeProject();
                            setOpenDropdown(null);
                          }}
                          className="block px-3 py-2 text-[11px] tracking-[0.12em] uppercase text-chocolate hover:text-rust hover:bg-ivory/70 transition-colors rounded-sm"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href={pathname === "/" ? "#lookbook" : "/#lookbook"}
              onClick={closeProject}
              className={navLinkClass(isNavActive("lookbook"))}
            >
              <span className="relative group">
                LOOKBOOK
                {renderUnderline(isNavActive("lookbook"))}
              </span>
            </Link>

            <Link
              href={pathname === "/" ? "#contact" : "/#contact"}
              onClick={closeProject}
              className={navLinkClass(isNavActive("contact"))}
            >
              <span className="relative group">
                CONTACT
                {renderUnderline(isNavActive("contact"))}
              </span>
            </Link>
          </nav>

          {/* Animated Hamburger Button (Mobile) */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 focus:outline-none"
          >
            <span
              className={`h-[1.5px] w-6 bg-chocolate transition-all duration-300 ${mobileOpen ? "translate-y-[4.5px] rotate-45 bg-cream" : ""
                }`}
            />
            <span
              className={`h-[1.5px] w-4 bg-rust transition-all duration-300 ${mobileOpen ? "opacity-0" : ""
                }`}
            />
            <span
              className={`h-[1.5px] w-6 bg-chocolate transition-all duration-300 ${mobileOpen ? "-translate-y-[7.5px] -rotate-45 bg-cream" : ""
                }`}
            />
          </button>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
