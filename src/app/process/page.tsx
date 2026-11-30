import React from "react";
import DesignProcess from "@/components/DesignProcess";
import MaterialResearch from "@/components/MaterialResearch";

export const metadata = {
  title: "Process | SHRESTH — Knitwear Design Portfolio",
};

export default function ProcessPage() {
  return (
    <>
      <div className="bg-ivory/75 pt-14 pb-10 px-6 lg:px-10 border-b border-oatmeal/70">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-rust">
            Methodology
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-chocolate mt-2">
            From Idea to Knit
          </h1>
        </div>
      </div>
      <DesignProcess />
      <MaterialResearch />
    </>
  );
}
