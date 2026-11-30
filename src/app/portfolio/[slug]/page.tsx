import React from "react";
import { notFound } from "next/navigation";
import { portfolioProjects } from "@/data/portfolio";
import ProjectDetail from "@/components/ProjectDetail";

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({
    slug: project.slug,
  }));
}

export const instant = false;

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = portfolioProjects.findIndex((p) => p.slug === slug);
  if (idx === -1) {
    notFound();
  }

  const project = portfolioProjects[idx];
  const prevProject =
    portfolioProjects[
      (idx - 1 + portfolioProjects.length) % portfolioProjects.length
    ];
  const nextProject = portfolioProjects[(idx + 1) % portfolioProjects.length];

  return (
    <ProjectDetail
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
