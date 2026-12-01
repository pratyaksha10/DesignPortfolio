"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import AnimatedYarn from "./AnimatedYarn";
import { useProjectOverlay } from "./ProjectOverlayContext";

interface ProcessStage {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  annotation: string;
  image: string;
  accentHex: string;
  detailsTitle: string;
  details: string[];
  projectHref: string;
  projectLabel: string;
}

const processStages: ProcessStage[] = [
  {
    number: "01",
    id: "inspiration",
    title: "INSPIRATION",
    subtitle: "Research, references and creative direction.",
    description:
      "Trend studies, craft cluster visits (Warangal), consumer profiling and competitive sport analysis anchor each project's creative direction.",
    annotation: "Visual archive & first notes",
    image: "/portfolio/page-06.jpg",
    accentHex: "#9E4F37",
    detailsTitle: "From Trend Study — Neural Reflex & Memory Maker",
    details: [
      "Rise of social and leisure sports culture among Gen Z and Gen Alpha.",
      "Silhouettes: Layered training separates, cropped jerseys and fitted tops, oversized letterman jackets, sporty skirts, shorts, leggings.",
      "Key Elements: Varsity graphics, letterman typography, badge and patch detailing, number placements, contrast paneling, athletic stripes.",
      "Prahar (SS/27): Memory Maker — ’70s nostalgia through warm tones, tactile materials and analogue souvenirs.",
    ],
    projectHref: "/portfolio/neural-reflex-table-tennis-sportswear",
    projectLabel: "Explore Neural Reflex",
  },
  {
    number: "02",
    id: "concept-development",
    title: "CONCEPT DEVELOPMENT",
    subtitle: "Initial concepts, sketches and moodboards.",
    description:
      "Distilling research into theme statements, moodboards and consumer profiles — from Neural Reflex to Memory Maker to Ecological Reorientation.",
    annotation: "Moodboard & silhouette direction",
    image: "/portfolio/page-07.jpg",
    accentHex: "#6D323B",
    detailsTitle: "Consumer & Client Profiles from Portfolio",
    details: [
      "Yash (30, Male, Table Tennis Player): Slow living, eco conscious, buy less buy better; earth tone casual, neutral wardrobe, modern traditional mix.",
      "Manika Bhatra (31, Female, Table Tennis Player): Active, health-conscious, fashion-forward; sporty, modern, bold, youthful, self-expressive.",
      "Prahar Client (Age 15–35): Students, amateur boxers, professional athletes, coaches, fitness enthusiasts seeking durable, breathable, flexible fit.",
    ],
    projectHref: "/portfolio/prahar-boxing-costume",
    projectLabel: "Explore Prahar",
  },
  {
    number: "03",
    id: "yarn-exploration",
    title: "YARN & COLOUR EXPLORATION",
    subtitle: "Fibre selection, yarn studies and Pantone colour palettes.",
    description:
      "Pantone-referenced colour palettes, yarn winding studies, and natural/synthetic fibre comparisons for each collection.",
    annotation: "Colour palette — Pantone references",
    image: "/portfolio/page-05.jpg",
    accentHex: "#62684D",
    detailsTitle: "Pantone & Print Colour Stories",
    details: [
      "Neural Reflex Pantones: 2345 C, 123 C, 550 C, 451 C, 7474 C, 7604 C.",
      "Ecological Reorientation (SS 2027) Pantones: 550 C, 1245 C, 7527 C, 7495 C, 7604 C, 451 C.",
      "Floating Dreams: Soft watercolor florals, floating lily motifs, dreamy pastel harmony.",
      "Rewind Rhythm: 1970s–1990s music nostalgia, vibrant retro colours, disco swirls, soundwaves.",
    ],
    projectHref: "/portfolio/jhalak-print-design",
    projectLabel: "Explore Jhalak",
  },
  {
    number: "04",
    id: "stitch-experimentation",
    title: "STITCH EXPERIMENTATION",
    subtitle: "Hand flat knitting samples and stitch structures.",
    description:
      "Iterative hand flat knitting samples, computerised flat knitting trials, and surface manipulation experiments for the SUTRA collection.",
    annotation: "Hand flat knitting swatches — SUTRA",
    image: "/portfolio/page-33.jpg",
    accentHex: "#2C201A",
    detailsTitle: "SUTRA — Romantic Nomad",
    details: [
      "“WHERE FREEDOM MEETS ROMANCE IN MOTION.”",
      "Explores a lifestyle rooted in freedom, exploration, and emotional connection to place and self.",
      "Captures the poetry of travel through nostalgic elements, natural textures, and layered visuals suggesting motion and journey.",
      "Balances romance and practicality in hand flat knitted structures and surface manipulation.",
    ],
    projectHref: "/portfolio/sutra-hand-flat-knitting",
    projectLabel: "Explore Sutra",
  },
  {
    number: "05",
    id: "fashion-illustration",
    title: "FASHION ILLUSTRATION",
    subtitle: "Field illustrations and narrative craft studies.",
    description:
      "Original hand-drawn illustrations from Warangal craft cluster visits alongside Hyderabad street culture and Durrie motif studies.",
    annotation: "Field illustration — Warangal series",
    image: "/portfolio/page-53.jpg",
    accentHex: "#B5A2C7",
    detailsTitle: "Warangal Craft Cluster & Hyderabad Series",
    details: [
      "Children’s Farewell: Heartwarming moment from the craft cluster visit to Warangal reflecting rural childhood.",
      "Morning Muggu Tradition: Women drawing rice flour Muggu at 6 AM with a playful artisan-household hen.",
      "Hyderabad Street Culture: Irani Chai stall, Chicken Biryani handi, and local everyday charm.",
      "Artisan Yarn Winding: Winding yarn onto a tin cone for shuttle weaving with Warangal Durrie motifs & Nazar Raksha Kavach.",
    ],
    projectHref: "/portfolio/warangal-illustration-series",
    projectLabel: "Explore Illustrations",
  },
  {
    number: "06",
    id: "technical-development",
    title: "TECHNICAL DEVELOPMENT",
    subtitle: "Range plans, 2D patterns and construction details.",
    description:
      "Full range plans with 68 design developments, 2D patterns, and construction callouts — zipper, armhole, waistband, raglan sleeve and cutout details.",
    annotation: "Range plan — 68 sketches",
    image: "/portfolio/page-09.jpg",
    accentHex: "#2C201A",
    detailsTitle: "Construction Details & Flats",
    details: [
      "Neural Reflex: 68 exploratory design developments translated into Range Plan 2D patterns.",
      "Construction callouts: Zipper, armhole finish, logo waistband detail, panel print, flared skirt, button square cutout, polo collar with placket, piping, raglan sleeve, side stripe panels, elliptical cutout.",
      "Prahar: 15 numbered design developments paired with technical flats with print.",
    ],
    projectHref: "/portfolio/neural-reflex-table-tennis-sportswear",
    projectLabel: "View Technical Plates",
  },
  {
    number: "07",
    id: "final-garment",
    title: "FINAL GARMENT",
    subtitle: "Finished designs, photoshoot and collection lineup.",
    description:
      "Completed Neural Reflex activewear garments, Prahar boxing costume sheets, and SUTRA hand flat knitted outcomes.",
    annotation: "Final lineup — Neural Reflex",
    image: "/portfolio/page-14.jpg",
    accentHex: "#9E4F37",
    detailsTitle: "Final Lineups & Photoshoots",
    details: [
      "Neural Reflex: Final lineup & studio photoshoot of Table Tennis Sportswear.",
      "Prahar: Final boxing costume presentation sheets & AI-generated photoshoot.",
      "Sutra: Completed hand flat knitted outcome under Romantic Nomad.",
    ],
    projectHref: "/portfolio",
    projectLabel: "View All Final Outcomes",
  },
];

export default function DesignProcess() {
  const [expanded, setExpanded] = React.useState<string | null>("inspiration");
  const { openProject } = useProjectOverlay();

  const goToStage = (targetIdx: number) => {
    const nextStage =
      processStages[(targetIdx + processStages.length) % processStages.length];
    setExpanded(nextStage.id);
    setTimeout(() => {
      document
        .getElementById(nextStage.id)
        ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 80);
  };

  return (
    <section
      id="process"
      className="py-20 px-6 lg:px-10 atelier-bg-warm relative overflow-hidden scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-rust mb-3">
              From Idea to Garment
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-chocolate">
              Seven Stages of Design
            </h2>
          </div>
          <p className="font-hand text-xl text-rust max-w-sm">
            Following a single thread from first sketch to finished garment.
          </p>
        </div>

        <AnimatedYarn variant="loop" color="#9E4F37" className="mb-12" />

        <div className="relative pl-6 sm:pl-12 border-l border-dashed border-rust/50 space-y-10">
          {processStages.map((stage, idx) => {
            const isOpen = expanded === stage.id;
            return (
              <motion.article
                key={stage.id}
                id={stage.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.55, delay: idx * 0.04 }}
                className="relative bg-ivory/65 border border-oatmeal p-6 sm:p-8 scroll-mt-28"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] sm:-left-[55px] top-8 h-3.5 w-3.5 rounded-full border-2 border-cream shadow"
                  style={{ backgroundColor: stage.accentHex }}
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-xs tracking-[0.26em] text-rust font-medium">
                        {stage.number}
                      </span>
                      <span className="h-[1px] w-6 bg-oatmeal" />
                      <span className="font-hand text-lg text-chocolate/75">
                        {stage.annotation}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-chocolate">
                      {stage.title}
                    </h3>
                    <p className="font-mono text-xs tracking-[0.14em] uppercase text-chocolate/65 mt-1">
                      {stage.subtitle}
                    </p>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-chocolate/85">
                      {stage.description}
                    </p>

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setExpanded(isOpen ? null : stage.id)}
                      className="mt-4 font-mono text-[11px] tracking-[0.2em] uppercase text-rust hover:text-chocolate transition-colors"
                    >
                      {isOpen ? "— Collapse Notes" : "+ Expand Notes"}
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 pt-4 border-t border-oatmeal/70 space-y-3">
                            <h4 className="font-mono text-[10px] tracking-[0.22em] uppercase text-rust">
                              {stage.detailsTitle}
                            </h4>
                            <ul className="space-y-2 text-xs sm:text-sm text-chocolate/80">
                              {stage.details.map((line) => (
                                <li key={line} className="flex items-start gap-2.5">
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rust" />
                                  <span>{line}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-oatmeal/50">
                              {stage.projectHref.startsWith("/portfolio/") ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    openProject(
                                      stage.projectHref.replace("/portfolio/", "")
                                    )
                                  }
                                  className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-chocolate hover:text-rust transition-colors"
                                >
                                  {stage.projectLabel}{" "}
                                  <ArrowUpRight className="h-3.5 w-3.5 text-rust" />
                                </button>
                              ) : (
                                <a
                                  href="#portfolio"
                                  className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-chocolate hover:text-rust transition-colors"
                                >
                                  {stage.projectLabel}{" "}
                                  <ArrowUpRight className="h-3.5 w-3.5 text-rust" />
                                </a>
                              )}

                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => goToStage(idx - 1)}
                                  className="inline-flex items-center gap-1 border border-oatmeal bg-cream px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase text-chocolate hover:border-rust hover:text-rust transition-colors"
                                >
                                  <ChevronLeft className="h-3.5 w-3.5" />
                                  <span>Prev</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => goToStage(idx + 1)}
                                  className="inline-flex items-center gap-1 border border-oatmeal bg-cream px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase text-chocolate hover:border-rust hover:text-rust transition-colors"
                                >
                                  <span>Next</span>
                                  <ChevronRight className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="relative aspect-[7/5] w-full overflow-hidden border border-oatmeal bg-ivory shadow-sm">
                      <Image
                        src={stage.image}
                        alt={stage.title}
                        fill
                        className="object-cover"
                        sizes="(max-width:768px) 100vw, 35vw"
                      />
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
