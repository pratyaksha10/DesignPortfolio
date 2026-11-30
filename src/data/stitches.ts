export interface StitchItem {
  id: string;
  name: string;
  category: string;
  description: string;
  diagramType:
    | "plain"
    | "rib"
    | "cable"
    | "seed"
    | "moss"
    | "jacquard"
    | "intarsia"
    | "lace"
    | "basket"
    | "textured";
  swatchTone: string;
  accentTone: string;
  gaugeNote: string;
  sampleStatus: string;
}

export const stitchLibrary: StitchItem[] = [
  {
    id: "plain-knit",
    name: "Plain Knit (Stockinette)",
    category: "Foundational Structure",
    description:
      "Smooth vertical columns of knit stitches on the technical face with horizontal purl ridges on the reverse; an essential ground for drape and tension studies.",
    diagramType: "plain",
    swatchTone: "#F3EBDD",
    accentTone: "#49362C",
    gaugeNote: "[PLACEHOLDER: Gauge / Needle spec]",
    sampleStatus: "UPLOAD: Shresth's Plain Knit Swatch",
  },
  {
    id: "rib-knit",
    name: "Rib Knit",
    category: "Elastic Structure",
    description:
      "Alternating vertical wales of knit and purl stitches creating natural lateral elasticity, structural recovery, and architectural pleating.",
    diagramType: "rib",
    swatchTone: "#E4D8C8",
    accentTone: "#49362C",
    gaugeNote: "[PLACEHOLDER: 2x2 / 1x1 Rib spec]",
    sampleStatus: "UPLOAD: Shresth's Rib Knit Swatch",
  },
  {
    id: "cable-knit",
    name: "Cable Knit",
    category: "Relief & Crossing",
    description:
      "Crossing groups of stitches over one another to sculpt three-dimensional braided ridges and tactile surface depth.",
    diagramType: "cable",
    swatchTone: "#DCCDB8",
    accentTone: "#A45D43",
    gaugeNote: "[PLACEHOLDER: Cable crossing repeat]",
    sampleStatus: "UPLOAD: Shresth's Cable Knit Swatch",
  },
  {
    id: "seed-stitch",
    name: "Seed Stitch",
    category: "Textured Ground",
    description:
      "Alternating knit and purl stitches offset on every row, producing a dense, non-curling pebbled surface.",
    diagramType: "seed",
    swatchTone: "#FAF7F0",
    accentTone: "#74785C",
    gaugeNote: "[PLACEHOLDER: Gauge / Yarn weight]",
    sampleStatus: "UPLOAD: Shresth's Seed Stitch Swatch",
  },
  {
    id: "moss-stitch",
    name: "Moss Stitch",
    category: "Textured Ground",
    description:
      "Elongated alternating knit-and-purl pairs stacked across two rows, yielding a slightly more open, organic tactile grid.",
    diagramType: "moss",
    swatchTone: "#E4D8C8",
    accentTone: "#74785C",
    gaugeNote: "[PLACEHOLDER: Gauge / Yarn weight]",
    sampleStatus: "UPLOAD: Shresth's Moss Stitch Swatch",
  },
  {
    id: "jacquard",
    name: "Jacquard",
    category: "Colourwork Structure",
    description:
      "Multi-colour patterned knitting where inactive yarns float across the reverse, enabling graphic motifs and double-thickness warmth.",
    diagramType: "jacquard",
    swatchTone: "#F3EBDD",
    accentTone: "#713B43",
    gaugeNote: "[PLACEHOLDER: Colourway / Float spec]",
    sampleStatus: "UPLOAD: Shresth's Jacquard Swatch",
  },
  {
    id: "intarsia",
    name: "Intarsia",
    category: "Colourwork Structure",
    description:
      "Distinct colour fields joined cleanly with interlocked yarns on the reverse, allowing bold painterly blocks without bulk.",
    diagramType: "intarsia",
    swatchTone: "#FAF7F0",
    accentTone: "#A45D43",
    gaugeNote: "[PLACEHOLDER: Motif / Bobbin count]",
    sampleStatus: "UPLOAD: Shresth's Intarsia Swatch",
  },
  {
    id: "lace-knit",
    name: "Lace Knit",
    category: "Openwork Structure",
    description:
      "Paired yarn-overs and directional decreases that open negative space into delicate, airy geometric or organic apertures.",
    diagramType: "lace",
    swatchTone: "#F3EBDD",
    accentTone: "#B8A7C9",
    gaugeNote: "[PLACEHOLDER: Openwork repeat]",
    sampleStatus: "UPLOAD: Shresth's Lace Knit Swatch",
  },
  {
    id: "basket-weave",
    name: "Basket Weave",
    category: "Geometric Relief",
    description:
      "Blocks of knit and purl stitches arranged in a checkerboard rhythm that mimics woven warp-and-weft interlacing.",
    diagramType: "basket",
    swatchTone: "#DCCDB8",
    accentTone: "#49362C",
    gaugeNote: "[PLACEHOLDER: Block repeat]",
    sampleStatus: "UPLOAD: Shresth's Basket Weave Swatch",
  },
  {
    id: "textured-stitches",
    name: "Experimental Textured Stitches",
    category: "Surface Experimentation",
    description:
      "Tuck stitches, elongated loops, and sculptural relief variations developed through experimental hand and machine sampling.",
    diagramType: "textured",
    swatchTone: "#E4D8C8",
    accentTone: "#A45D43",
    gaugeNote: "[PLACEHOLDER: Experimental spec]",
    sampleStatus: "UPLOAD: Shresth's Experimental Swatch",
  },
];
