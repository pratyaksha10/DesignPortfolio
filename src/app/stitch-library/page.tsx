import React from "react";
import StitchLibrary from "@/components/StitchLibrary";
import CoutureShowcase from "@/components/CoutureShowcase";

export const metadata = {
  title: "Stitch Library | SHRESTH — Knitwear Design Portfolio",
};

export default function StitchLibraryPage() {
  return (
    <>
      <div className="bg-cream pt-14 pb-10 px-6 lg:px-10 border-b border-oatmeal/70">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-rust">
            The Texture Lab
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-chocolate mt-2">
            Stitch Library &amp; Structure Archive
          </h1>
        </div>
      </div>
      <StitchLibrary />
      <CoutureShowcase />
    </>
  );
}
