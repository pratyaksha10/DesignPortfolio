import React from "react";
import AboutDesigner from "@/components/AboutDesigner";
import MaterialResearch from "@/components/MaterialResearch";
import ContactSection from "@/components/ContactSection";

export const metadata = {
  title: "About | SHRESTH — Knitwear Design Portfolio",
};

export default function AboutPage() {
  return (
    <>
      <div className="bg-cream pt-14 pb-6 px-6 lg:px-10 border-b border-oatmeal/60">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-rust">
            Designer Profile
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-chocolate mt-2">
            About Shresth
          </h1>
        </div>
      </div>
      <AboutDesigner />
      <MaterialResearch />
      <ContactSection />
    </>
  );
}
