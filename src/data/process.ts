export interface ProcessStage {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  expandedDetails: string;
  annotation: string;
  placeholderLabel: string;
  accentHex: string;
}

export const designProcessStages: ProcessStage[] = [
  {
    number: "01",
    id: "inspiration",
    title: "INSPIRATION",
    subtitle: "Research, references and creative direction.",
    description:
      "Gathering visual references, tactile fragments, archival silhouettes, and observational drawings that anchor the collection's emotional world.",
    expandedDetails:
      "[PLACEHOLDER: Add Shresth's actual inspiration methodology and research references from the Canva portfolio.]",
    annotation: "Visual archive & first notes",
    placeholderLabel: "UPLOAD: Research & Reference Images",
    accentHex: "#A45D43",
  },
  {
    number: "02",
    id: "concept-development",
    title: "CONCEPT DEVELOPMENT",
    subtitle: "Initial concepts, sketches and moodboards.",
    description:
      "Distilling research into collage moodboards, silhouette proportions, and early sketchbook compositions.",
    expandedDetails:
      "[PLACEHOLDER: Add Shresth's moodboard and concept development notes here.]",
    annotation: "Collage & silhouette direction",
    placeholderLabel: "UPLOAD: Moodboard & Concept Sketches",
    accentHex: "#713B43",
  },
  {
    number: "03",
    id: "yarn-exploration",
    title: "YARN EXPLORATION",
    subtitle: "Fibre selection, yarn studies and colour experiments.",
    description:
      "Testing natural fibres, ply combinations, twist behaviour, and natural colour palettes before committing to structure.",
    expandedDetails:
      "[PLACEHOLDER: Add Shresth's yarn & material exploration notes from the portfolio.]",
    annotation: "Fibre windings & palette",
    placeholderLabel: "UPLOAD: Yarn & Colour Studies",
    accentHex: "#74785C",
  },
  {
    number: "04",
    id: "stitch-experimentation",
    title: "STITCH EXPERIMENTATION",
    subtitle: "Sampling, stitch variations and textile structures.",
    description:
      "Translating yarn into fabric through iterative stitch swatches—testing tension, drape, relief, and surface rhythm.",
    expandedDetails:
      "[PLACEHOLDER: Add Shresth's stitch sampling notes and gauge discoveries.]",
    annotation: "Tension & surface trials",
    placeholderLabel: "UPLOAD: Knitted Swatch Samples",
    accentHex: "#49362C",
  },
  {
    number: "05",
    id: "fashion-illustration",
    title: "FASHION ILLUSTRATION",
    subtitle: "Garment sketches, silhouettes and colour rendering.",
    description:
      "Bringing knitted volume to life on the figure with pencil, ink, and watercolour renderings that capture movement and weight.",
    expandedDetails:
      "[PLACEHOLDER: Add Shresth's illustration process and medium notes.]",
    annotation: "Croquis & watercolour washes",
    placeholderLabel: "UPLOAD: Fashion Illustrations",
    accentHex: "#B8A7C9",
  },
  {
    number: "06",
    id: "technical-development",
    title: "TECHNICAL DEVELOPMENT",
    subtitle: "Technical flats, construction details and garment planning.",
    description:
      "Drafting front and back technical flats, seam linking details, rib proportions, and stitch placement maps.",
    expandedDetails:
      "[PLACEHOLDER: Add Shresth's technical specification and construction notes.]",
    annotation: "Front / back flats & specs",
    placeholderLabel: "UPLOAD: Technical Garment Flats",
    accentHex: "#49362C",
  },
  {
    number: "07",
    id: "final-garment",
    title: "FINAL GARMENT",
    subtitle: "Finished knitwear designs and collection presentation.",
    description:
      "Completed knitted silhouettes where fibre, stitch, and sculptural form converge as wearable art.",
    expandedDetails:
      "[PLACEHOLDER: Add Shresth's final garment presentation and editorial notes.]",
    annotation: "Completed silhouette",
    placeholderLabel: "UPLOAD: Final Garment Photography",
    accentHex: "#A45D43",
  },
];
