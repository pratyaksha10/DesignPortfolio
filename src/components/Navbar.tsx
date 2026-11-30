"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import MobileMenu from "./MobileMenu";

const portfolioDropdown = [
  {
    label: "Knitwear Collections",
    href: "/portfolio?category=Knitwear%20Collections",
  },
  {
    label: "Fashion Illustrations",
    href: "/portfolio?category=Fashion%20Illustrations",
  },
  {
    label: "Textile Experiments",
    href: "/portfolio?category=Textile%20Experiments",
  },
  {
    label: "Technical Development",
    href: "/portfolio?category=Technical%20Development",
  },
];

const processDropdown = [
  { label: "Inspiration & Research", href: "/process#inspiration" },
  { label: "Moodboards", href: "/process#concept-development" },
  { label: "Yarn & Material Exploration", href: "/process#yarn-exploration" },
  { label: "Design Development", href: "/process#technical-development" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const navLinkClass = (active: boolean) =>
    `relative py-1 text-xs tracking-[0.2em] uppercase transition-colors duration-300 ${
      active ? "text-rust font-medium" : "text-chocolate hover:text-rust"
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-500 ${
          scrolled
            ? "bg-cream/92 backdrop-blur-md border-b border-oatmeal/70 py-3.5 shadow-[0_4px_24px_-12px_rgba(73,54,44,0.12)]"
            : "bg-cream/80 backdrop-blur-sm border-b border-oatmeal/40 py-5"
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
              The Art of Knit
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            <Link href="/" className={navLinkClass(pathname === "/")}>
              <span className="relative group">
                HOME
                <span
                  className={`absolute left-0 -bottom-1 h-[1.5px] bg-rust transition-all duration-300 ${
                    pathname === "/" ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </span>
            </Link>

            <Link href="/about" className={navLinkClass(pathname === "/about")}>
              <span className="relative group">
                ABOUT
                <span
                  className={`absolute left-0 -bottom-1 h-[1.5px] bg-rust transition-all duration-300 ${
                    pathname === "/about" ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </span>
            </Link>

            {/* PORTFOLIO Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("portfolio")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/portfolio"
                className={`${navLinkClass(
                  pathname.startsWith("/portfolio")
                )} inline-flex items-center gap-1`}
              >
                <span className="relative group">
                  PORTFOLIO
                  <span
                    className={`absolute left-0 -bottom-1 h-[1.5px] bg-rust transition-all duration-300 ${
                      pathname.startsWith("/portfolio")
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-300 ${
                    openDropdown === "portfolio" ? "rotate-180 text-rust" : ""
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
                    className="absolute left-0 top-full pt-3 w-64"
                  >
                    <div className="bg-cream border border-oatmeal/80 shadow-xl p-3 rounded-sm">
                      <div className="font-hand text-sm text-rust px-3 pb-1.5 border-b border-oatmeal/50 mb-1.5">
                        Selected Works
                      </div>
                      {portfolioDropdown.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-3 py-2 text-xs tracking-[0.12em] uppercase text-chocolate hover:text-rust hover:bg-ivory/70 transition-colors rounded-sm"
                        >
                          {item.label}
                        </Link>
                      ))}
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
                href="/process"
                className={`${navLinkClass(
                  pathname.startsWith("/process")
                )} inline-flex items-center gap-1`}
              >
                <span className="relative group">
                  PROCESS
                  <span
                    className={`absolute left-0 -bottom-1 h-[1.5px] bg-rust transition-all duration-300 ${
                      pathname.startsWith("/process")
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-300 ${
                    openDropdown === "process" ? "rotate-180 text-rust" : ""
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
                        From Idea to Knit
                      </div>
                      {processDropdown.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-3 py-2 text-xs tracking-[0.12em] uppercase text-chocolate hover:text-rust hover:bg-ivory/70 transition-colors rounded-sm"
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
              href="/stitch-library"
              className={navLinkClass(pathname === "/stitch-library")}
            >
              <span className="relative group">
                STITCH LIBRARY
                <span
                  className={`absolute left-0 -bottom-1 h-[1.5px] bg-rust transition-all duration-300 ${
                    pathname === "/stitch-library"
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </span>
            </Link>

            <Link
              href="/contact"
              className={navLinkClass(pathname === "/contact")}
            >
              <span className="relative group">
                CONTACT
                <span
                  className={`absolute left-0 -bottom-1 h-[1.5px] bg-rust transition-all duration-300 ${
                    pathname === "/contact"
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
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
              className={`h-[1.5px] w-6 bg-chocolate transition-all duration-300 ${
                mobileOpen ? "translate-y-[4.5px] rotate-45 bg-cream" : ""
              }`}
            />
            <span
              className={`h-[1.5px] w-4 bg-rust transition-all duration-300 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-[1.5px] w-6 bg-chocolate transition-all duration-300 ${
                mobileOpen ? "-translate-y-[7.5px] -rotate-45 bg-cream" : ""
              }`}
            />
          </button>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
