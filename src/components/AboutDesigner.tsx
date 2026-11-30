"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { designerProfile } from "@/data/designer";

export default function AboutDesigner() {
  return (
    <section id="about" className="py-20 px-6 lg:px-10 bg-ivory/65 border-b border-oatmeal/60 scroll-mt-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Fitted Designer Profile Plate (no designer identity or contents image) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="bg-cream border border-oatmeal p-3 shadow-md"
            >
              <div className="relative aspect-[7/5] w-full overflow-hidden bg-ivory">
                <Image
                  src="/portfolio/page-01.jpg"
                  alt="Shresth — Resume & Profile"
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 100vw, 40vw"
                />
              </div>
              <p className="font-hand text-base text-rust mt-2 px-1">
                Profile, Education &amp; Experience
              </p>
            </motion.div>
          </div>

          {/* Right: Verbatim PDF content */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-rust mb-3">
                About Me
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-chocolate leading-[1.06]">
                {designerProfile.aboutHeading}
              </h2>
            </div>

            <div className="space-y-6 text-base leading-relaxed text-chocolate/85">
              <div className="border-l-2 border-rust/60 pl-5">
                <p>{designerProfile.aboutIntro}</p>
              </div>

              {/* Education & Philosophy */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="bg-cream/90 border border-oatmeal p-5">
                  <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-rust mb-2">
                    Education
                  </h3>
                  <p className="font-serif text-lg text-chocolate">
                    {designerProfile.education.institution}
                  </p>
                  <p className="text-sm text-chocolate/85 font-medium mt-0.5">
                    {designerProfile.education.degree} · {designerProfile.education.details}
                  </p>
                  <ul className="mt-2.5 space-y-1 text-xs text-chocolate/75">
                    {designerProfile.education.schooling.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-cream/90 border border-oatmeal p-5 flex flex-col justify-between">
                  <div>
                    <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-rust mb-2">
                      Design Philosophy
                    </h3>
                    <p className="text-sm text-chocolate/80">
                      {designerProfile.philosophy}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-oatmeal/60">
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-rust mr-3">
                      Languages:
                    </span>
                    <span className="text-xs text-chocolate/80">
                      {designerProfile.languages.join(" · ")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Experience */}
              <div className="bg-cream/90 border border-oatmeal p-5">
                <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-rust mb-4">
                  Experience
                </h3>
                <div className="space-y-4">
                  {designerProfile.experience.map((exp) => (
                    <div
                      key={exp.title}
                      className="pb-4 last:pb-0 border-b last:border-b-0 border-oatmeal/60"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-serif text-lg text-chocolate">
                          {exp.title} | {exp.organization}
                        </h4>
                        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-rust">
                          {exp.duration ? `${exp.duration} · ` : ""}
                          {exp.year}
                        </span>
                      </div>
                      <p className="text-sm text-chocolate/80 mt-1">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div className="bg-cream/90 border border-oatmeal p-5">
                <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-rust mb-3">
                  Achievements
                </h3>
                <ul className="space-y-2 text-sm text-chocolate/80">
                  {designerProfile.achievements.map((a) => (
                    <li key={a} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rust" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technical Skills */}
              <div className="bg-cream/90 border border-oatmeal p-5">
                <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-rust mb-3">
                  Technical Skills
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-chocolate/80">
                  {designerProfile.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-rust shrink-0" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
