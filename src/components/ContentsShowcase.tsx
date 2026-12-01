"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { portfolioProjects } from "@/data/portfolio";

export default function ContentsShowcase() {
  const locateProject = (slug: string) => {
    window.dispatchEvent(
      new CustomEvent("shresth_locate_project", { detail: slug })
    );
  };

  return (
    <section
      id="contents"
      className="py-16 px-6 lg:px-10 atelier-bg-warm border-b border-oatmeal/70 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Contents Plate */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7 bg-ivory border border-oatmeal p-3 sm:p-4 shadow-md"
          >
            <div className="relative aspect-[7/5] w-full overflow-hidden bg-cream">
              <Image
                src="/portfolio/page-02.jpg"
                alt="SHRESTH Portfolio Contents"
                fill
                className="object-cover"
                sizes="(max-width:768px) 100vw, 55vw"
              />
            </div>
          </motion.div>

          {/* Right: Editorial Index */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-rust mb-2">
                Portfolio Index
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-chocolate">
                Contents.
              </h2>
            </div>

            <div className="divide-y divide-oatmeal/70 border-t border-b border-oatmeal/70">
              {portfolioProjects.map((project) => (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => locateProject(project.slug)}
                  className="group w-full text-left py-3.5 flex items-center justify-between gap-4 hover:pl-2 transition-all duration-300"
                >
                  <div>
                    <span className="font-serif text-xl sm:text-2xl text-chocolate group-hover:text-rust transition-colors">
                      {project.title}
                    </span>
                    <span className="block font-mono text-[10px] tracking-[0.16em] uppercase text-chocolate/60">
                      {project.subtitle}
                    </span>
                  </div>
                  <ArrowDownRight className="h-4 w-4 text-chocolate/50 group-hover:text-rust transition-colors shrink-0" />
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
