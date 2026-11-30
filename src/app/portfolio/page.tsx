import React, { Suspense } from "react";
import ProjectGallery from "@/components/ProjectGallery";
import CoutureShowcase from "@/components/CoutureShowcase";

export const metadata = {
  title: "Portfolio | SHRESTH — Knitwear Design Portfolio",
};

async function GalleryWithParams({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const resolved = await searchParams;
  return <ProjectGallery initialCategory={resolved.category} />;
}

export default function PortfolioPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <>
      <div className="bg-ivory/75 pt-14 pb-10 px-6 lg:px-10 border-b border-oatmeal/70">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-rust">
            Selected Works
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-chocolate mt-2">
            The Knit Collection Gallery
          </h1>
        </div>
      </div>
      <Suspense fallback={<ProjectGallery />}>
        <GalleryWithParams searchParams={searchParams} />
      </Suspense>
      <CoutureShowcase />
    </>
  );
}
