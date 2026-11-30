"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useProjectOverlay } from "./ProjectOverlayContext";

export default function CoutureShowcase() {
  const { openProject } = useProjectOverlay();
  return (
    <section className="py-24 px-6 lg:px-10 bg-charcoal text-cream relative overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-oatmeal">
              Knitwear &amp; Performance Couture
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl leading-[1.03] text-cream font-light">
              SUTRA &amp;{" "}
              <span className="italic text-oatmeal">Neural Reflex</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-oatmeal/85">
              From hand flat knitting under the{" "}
              <span className="italic text-cream">Romantic Nomad</span> theme
              (&ldquo;Where freedom meets romance in motion&rdquo;) to high-speed
              table tennis silhouettes in{" "}
              <span className="italic text-cream">Neural Reflex</span> — every
              collection balances tactile structure with functional precision.
            </p>

            <ul className="grid grid-cols-2 gap-3 pt-2 font-mono text-[11px] tracking-[0.16em] uppercase text-oatmeal/85">
              <li>• Hand Flat Knitting</li>
              <li>• Raglan &amp; Cutouts</li>
              <li>• Romantic Nomad</li>
              <li>• Final Lineup &amp; Shoot</li>
            </ul>

            <div className="pt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openProject("sutra-hand-flat-knitting")}
                className="inline-flex items-center gap-2 border border-oatmeal/40 px-5 py-3.5 text-xs tracking-[0.2em] uppercase text-cream hover:bg-rust hover:border-rust transition-colors"
              >
                SUTRA <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => openProject("neural-reflex-table-tennis-sportswear")}
                className="inline-flex items-center gap-2 border border-oatmeal/40 px-5 py-3.5 text-xs tracking-[0.2em] uppercase text-cream hover:bg-rust hover:border-rust transition-colors"
              >
                Neural Reflex <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                src: "/portfolio/page-31.jpg",
                label: "SUTRA — Hand Flat Knitting",
                slug: "sutra-hand-flat-knitting",
                delay: 0,
              },
              {
                src: "/portfolio/page-14.jpg",
                label: "Neural Reflex — Final Lineup",
                slug: "neural-reflex-table-tennis-sportswear",
                delay: 0.15,
              },
            ].map(({ src, label, slug, delay }) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay }}
                className={`border border-oatmeal/25 p-3 bg-charcoal ${delay ? "sm:translate-y-8" : ""
                  }`}
              >
                <button
                  type="button"
                  onClick={() => openProject(slug)}
                  className="block w-full text-left group"
                >
                  <div className="relative aspect-[7/5] w-full overflow-hidden bg-ivory/5">
                    <Image
                      src={src}
                      alt={label}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width:768px) 100vw, 30vw"
                    />
                  </div>
                  <p className="font-hand text-base text-oatmeal group-hover:text-cream mt-2 px-1 transition-colors">
                    {label}
                  </p>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
