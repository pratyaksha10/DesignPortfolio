import React from "react";
import LookbookArchive from "@/components/LookbookArchive";

export const metadata = {
  title: "Lookbook | SHRESTH — Knitwear Design Portfolio",
};

export default function LookbookPage() {
  return (
    <>
      <div className="bg-ivory/80 pt-14 pb-10 px-6 lg:px-10 border-b border-oatmeal/70">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-rust">
            Complete Portfolio Plates
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-chocolate mt-2">
            Lookbook Archive
          </h1>
          <p className="mt-3 text-sm sm:text-base text-chocolate/75 max-w-2xl">
            Browse every single page from Shresth&apos;s NIFT New Delhi portfolio — from Resume and Contents through Neural Reflex, Prahar, Sutra, Jhalak, and Warangal Illustrations.
          </p>
        </div>
      </div>
      <LookbookArchive />
    </>
  );
}
