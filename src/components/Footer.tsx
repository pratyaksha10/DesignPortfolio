import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ivory border-t border-oatmeal/70 py-4 px-6 lg:px-10">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 justify-center md:justify-start">
          <Link
            href="/"
            className="font-serif text-xl tracking-[0.22em] text-chocolate hover:text-rust transition-colors"
          >
            SHRESTH
          </Link>
          <span className="font-mono text-[9px] tracking-[0.18em] text-chocolate/60 uppercase">
            © 2026 · All designs reserved
          </span>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[10px] tracking-[0.2em] uppercase text-chocolate/80"
        >
          <a href="#home" className="hover:text-rust transition-colors">
            HOME
          </a>
          <span className="text-oatmeal">/</span>
          <a href="#about" className="hover:text-rust transition-colors">
            ABOUT
          </a>
          <span className="text-oatmeal">/</span>
          <a href="#portfolio" className="hover:text-rust transition-colors">
            PORTFOLIO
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
    </footer>
  );
}
