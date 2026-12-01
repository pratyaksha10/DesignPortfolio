"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const navSections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "contents", label: "Contents" },
  { id: "portfolio", label: "Projects" },
  { id: "lookbook", label: "Lookbook" },
  { id: "contact", label: "Contact" },
];

export default function QuickSectionNav() {
  const [activeId, setActiveId] = useState("home");
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 120;
      if (nearBottom) {
        setActiveId("contact");
        return;
      }

      const triggerY = window.scrollY + 220;
      let current = "home";
      for (const sec of navSections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= triggerY) {
            current = sec.id;
          }
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Desktop Right-Edge Section Rail */}
      <nav
        aria-label="Quick Section Navigation"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
      >
        {navSections.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => jumpTo(sec.id)}
              className="group flex items-center gap-2.5 focus:outline-none"
              aria-label={`Jump to ${sec.label}`}
            >
              <span
                className={`font-mono text-[9px] tracking-[0.2em] uppercase px-2 py-0.5 rounded-xs transition-all duration-200 ${
                  isActive
                    ? "opacity-100 bg-charcoal text-cream"
                    : "opacity-0 group-hover:opacity-100 bg-ivory/95 text-chocolate border border-oatmeal"
                }`}
              >
                {sec.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "h-2.5 w-2.5 bg-rust ring-4 ring-rust/20"
                    : "h-2 w-2 bg-chocolate/30 group-hover:bg-rust group-hover:scale-125"
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Back to Top Pill (Desktop & Mobile) */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 sm:right-6 z-30 inline-flex items-center gap-1.5 bg-charcoal/90 backdrop-blur-xs text-cream px-3.5 py-2.5 font-mono text-[10px] tracking-[0.2em] uppercase shadow-lg border border-oatmeal/25 hover:bg-rust transition-colors"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Top</span>
        </button>
      )}
    </>
  );
}
