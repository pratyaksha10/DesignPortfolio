"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import FashionIllustration from "./FashionIllustration";

export default function CoutureShowcase() {
  return (
    <section className="py-24 px-6 lg:px-10 bg-charcoal text-cream relative overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-oatmeal">
              Knitwear Couture &amp; Form Exploration
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl leading-[1.03] text-cream font-light">
              Sculptural Volume &amp; Unconventional{" "}
              <span className="italic text-oatmeal">Silhouettes</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-oatmeal/80">
              An editorial showcase dedicated to oversized proportions, dramatic
              sleeves, layered knits, draping, and experimental garment
              architecture.
            </p>

            <ul className="grid grid-cols-2 gap-3 pt-2 font-mono text-[11px] tracking-[0.16em] uppercase text-oatmeal/85">
              <li>• Oversized Silhouettes</li>
              <li>• Dramatic Sleeves</li>
              <li>• Layered Garments</li>
              <li>• Sculptural Draping</li>
            </ul>

            <div className="pt-4">
              <Link
                href="/portfolio?category=Knitwear%20Collections"
                className="inline-flex items-center gap-2 border border-oatmeal/40 px-6 py-3.5 text-xs tracking-[0.22em] uppercase text-cream hover:bg-rust hover:border-rust transition-colors"
              >
                Explore Couture Forms <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="border border-oatmeal/25 p-3 bg-charcoal"
            >
              <FashionIllustration
                variant="sculptural-sleeve"
                dark
                placeholderLabel="COUTURE: Dramatic Sleeve Illustration"
                annotation="Dramatic volume study"
                className="aspect-[3/4] w-full"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="border border-oatmeal/25 p-3 bg-charcoal sm:translate-y-8"
            >
              <FashionIllustration
                variant="draped-cape"
                dark
                placeholderLabel="COUTURE: Layered Drape Illustration"
                annotation="Sculptural knit drape"
                className="aspect-[3/4] w-full"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
