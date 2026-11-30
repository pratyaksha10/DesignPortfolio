import React from "react";
import Link from "next/link";
import AnimatedYarn from "./AnimatedYarn";

export default function Footer() {
  return (
    <footer className="bg-ivory border-t border-oatmeal/70 pt-6 pb-12 px-6 lg:px-10">
      <AnimatedYarn variant="divider" color="#A45D43" className="mb-8" />

      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
        <div>
          <Link
            href="/"
            className="font-serif text-3xl tracking-[0.24em] text-chocolate hover:text-rust transition-colors"
          >
            SHRESTH
          </Link>
          <p className="font-mono text-[11px] tracking-[0.26em] text-chocolate/70 uppercase mt-2">
            KNITWEAR DESIGN PORTFOLIO
          </p>
          <p className="font-hand text-lg text-rust mt-1">
            The Art of Knit — Where yarn meets imagination.
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs tracking-[0.2em] uppercase text-chocolate/80"
        >
          <a href="#home" className="hover:text-rust transition-colors">
            HOME
          </a>
          <span className="text-oatmeal">/</span>
          <a href="#about" className="hover:text-rust transition-colors">
            ABOUT
          </a>
          <span className="text-oatmeal">/</span>
          <a
            href="#portfolio"
            className="hover:text-rust transition-colors"
          >
            PORTFOLIO
          </a>
          <span className="text-oatmeal">/</span>
          <a href="#process" className="hover:text-rust transition-colors">
            PROCESS
          </a>
          <span className="text-oatmeal">/</span>
          <a href="#lookbook" className="hover:text-rust transition-colors">
            LOOKBOOK
          </a>
          <span className="text-oatmeal">/</span>
          <a href="#contact" className="hover:text-rust transition-colors">
            CONTACT
          </a>
        </nav>
      </div>

      <div className="mx-auto max-w-7xl mt-10 pt-6 border-t border-oatmeal/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] font-mono tracking-[0.14em] text-chocolate/60">
        <span>
          © 2026 SHRESTH. All original illustrations &amp;
          knitwear designs reserved.
        </span>
      </div>
    </footer>
  );
}
