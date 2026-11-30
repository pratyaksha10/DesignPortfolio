export type PortfolioCategory =
  | "Knitwear Collections"
  | "Fashion Illustrations"
  | "Textile Experiments"
  | "Technical Development";

export type ArtworkVariant =
  | "oversized-coat"
  | "sculptural-sleeve"
  | "draped-cape"
  | "croquis-study"
  | "cable-swatch"
  | "jacquard-swatch"
  | "lace-swatch"
  | "technical-flat-cardigan"
  | "technical-flat-pullover";

export interface ColourSwatch {
  name: string;
  hex: string;
  note?: string;
}

export interface ProjectStage {
  title: string;
  description: string;
  annotation?: string;
  artworkVariant?: ArtworkVariant;
  imagePlaceholderLabel: string;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  category: PortfolioCategory;
  year?: string;
  shortDescription: string;
  artworkVariant: ArtworkVariant;
  secondaryVariant?: ArtworkVariant;
  aspectRatio: "portrait" | "landscape" | "square";
  annotation: string;
  tags: string[];
  colourStory?: ColourSwatch[];
  stages: {
    cover: ProjectStage;
    introduction: ProjectStage;
    inspiration?: ProjectStage;
    moodboard?: ProjectStage;
    yarnResearch?: ProjectStage;
    stitchExploration?: ProjectStage;
    fashionIllustrations?: ProjectStage;
    technicalDevelopment?: ProjectStage;
    finalOutcome?: ProjectStage;
  };
}

/**
 * Structured portfolio entries.
 * All titles, descriptions, and visual slots are clearly marked as editable
 * placeholders ready to be populated from Shresth's Canva portfolio PDF and
 * high-resolution original artwork.
 */
export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "collection-01-placeholder",
    title: "[PLACEHOLDER: Collection 01 — Title]",
    category: "Knitwear Collections",
    year: "[Year]",
    shortDescription:
      "[PLACEHOLDER: Short concept description from Shresth's Canva portfolio for Collection 01.]",
    artworkVariant: "oversized-coat",
    secondaryVariant: "cable-swatch",
    aspectRatio: "portrait",
    annotation: "Look 01 — Oversized knit study (editable)",
    tags: ["Collection", "Oversized Silhouette", "Hand-Drawn"],
    colourStory: [
      { name: "Warm Ivory", hex: "#F3EBDD", note: "Base undyed wool" },
      { name: "Oatmeal", hex: "#DCCDB8", note: "Mid-tone rib" },
      { name: "Muted Rust", hex: "#A45D43", note: "Accent stitch" },
      { name: "Chocolate", hex: "#49362C", note: "Deep structure" },
    ],
    stages: {
      cover: {
        title: "Collection Cover",
        description:
          "[PLACEHOLDER: Hero editorial illustration or final garment photograph from Canva portfolio.]",
        annotation: "Fig. 01 — Cover look",
        artworkVariant: "oversized-coat",
        imagePlaceholderLabel: "UPLOAD: Collection 01 Cover Illustration / Photo",
      },
      introduction: {
        title: "Project Introduction",
        description:
          "[PLACEHOLDER: Full collection concept, silhouette direction, and design narrative supplied by Shresth.]",
        imagePlaceholderLabel: "Editable concept text",
      },
      inspiration: {
        title: "Visual Inspiration",
        description:
          "[PLACEHOLDER: Primary research references, textures, and archival imagery.]",
        annotation: "Ref. sheet A",
        imagePlaceholderLabel: "UPLOAD: Inspiration & Research Plates",
      },
      moodboard: {
        title: "Moodboard",
        description:
          "[PLACEHOLDER: Collage-based moodboard combining surface references, proportions, and notes.]",
        imagePlaceholderLabel: "UPLOAD: Moodboard Collage",
      },
      yarnResearch: {
        title: "Yarn & Material Research",
        description:
          "[PLACEHOLDER: Yarn weights, fibre blends, and tension trials tested for this collection.]",
        artworkVariant: "cable-swatch",
        imagePlaceholderLabel: "UPLOAD: Yarn Windings & Material Swatches",
      },
      stitchExploration: {
        title: "Stitch Exploration",
        description:
          "[PLACEHOLDER: Knitted stitch samples and macro surface studies.]",
        artworkVariant: "cable-swatch",
        imagePlaceholderLabel: "UPLOAD: Macro Stitch Samples",
      },
      fashionIllustrations: {
        title: "Fashion Illustrations",
        description:
          "[PLACEHOLDER: Watercolour, pencil, and marker fashion figures for the collection.]",
        artworkVariant: "croquis-study",
        imagePlaceholderLabel: "UPLOAD: Original Fashion Illustrations",
      },
      technicalDevelopment: {
        title: "Technical Development",
        description:
          "[PLACEHOLDER: Front and back technical garment flats, construction callouts, and measurements.]",
        artworkVariant: "technical-flat-cardigan",
        imagePlaceholderLabel: "UPLOAD: Technical Garment Flats",
      },
      finalOutcome: {
        title: "Final Outcome",
        description:
          "[PLACEHOLDER: Completed knitwear garments and editorial photography.]",
        artworkVariant: "oversized-coat",
        imagePlaceholderLabel: "UPLOAD: Final Garment Photography",
      },
    },
  },
  {
    slug: "collection-02-placeholder",
    title: "[PLACEHOLDER: Collection 02 — Sculptural Form]",
    category: "Knitwear Collections",
    year: "[Year]",
    shortDescription:
      "[PLACEHOLDER: Short concept description for Shresth's second knitwear collection.]",
    artworkVariant: "sculptural-sleeve",
    secondaryVariant: "lace-swatch",
    aspectRatio: "portrait",
    annotation: "Dramatic sleeve volume & drape",
    tags: ["Collection", "Sculptural", "Draping"],
    colourStory: [
      { name: "Charcoal", hex: "#282725", note: "Deep ground" },
      { name: "Burgundy", hex: "#713B43", note: "Rich accent" },
      { name: "Dusty Lavender", hex: "#B8A7C9", note: "Soft contrast" },
      { name: "Cream", hex: "#FAF7F0", note: "Highlight" },
    ],
    stages: {
      cover: {
        title: "Collection Cover",
        description:
          "[PLACEHOLDER: Cover artwork for Collection 02.]",
        artworkVariant: "sculptural-sleeve",
        imagePlaceholderLabel: "UPLOAD: Collection 02 Cover Artwork",
      },
      introduction: {
        title: "Project Introduction",
        description:
          "[PLACEHOLDER: Concept statement for Collection 02.]",
        imagePlaceholderLabel: "Editable concept text",
      },
      moodboard: {
        title: "Moodboard",
        description:
          "[PLACEHOLDER: Moodboard composition for Collection 02.]",
        imagePlaceholderLabel: "UPLOAD: Collection 02 Moodboard",
      },
      stitchExploration: {
        title: "Stitch Exploration",
        description:
          "[PLACEHOLDER: Openwork and structural stitch experiments.]",
        artworkVariant: "lace-swatch",
        imagePlaceholderLabel: "UPLOAD: Stitch Samples",
      },
      fashionIllustrations: {
        title: "Fashion Illustrations",
        description:
          "[PLACEHOLDER: Silhouette studies and garment renderings.]",
        artworkVariant: "sculptural-sleeve",
        imagePlaceholderLabel: "UPLOAD: Fashion Figures",
      },
      finalOutcome: {
        title: "Final Outcome",
        description:
          "[PLACEHOLDER: Final collection imagery.]",
        artworkVariant: "draped-cape",
        imagePlaceholderLabel: "UPLOAD: Final Collection Photos",
      },
    },
  },
  {
    slug: "illustration-series-01",
    title: "[PLACEHOLDER: Knitwear Croquis & Watercolour Series]",
    category: "Fashion Illustrations",
    year: "[Year]",
    shortDescription:
      "[PLACEHOLDER: Hand-drawn fashion figures, watercolour washes, and pencil studies exploring oversized knitwear.]",
    artworkVariant: "croquis-study",
    aspectRatio: "portrait",
    annotation: "Pencil + ink + watercolour wash",
    tags: ["Croquis", "Watercolour", "Pencil Sketch"],
    colourStory: [
      { name: "Cream", hex: "#FAF7F0" },
      { name: "Oatmeal", hex: "#DCCDB8" },
      { name: "Muted Rust", hex: "#A45D43" },
    ],
    stages: {
      cover: {
        title: "Illustration Plate",
        description:
          "[PLACEHOLDER: High-resolution scan of original fashion illustration.]",
        artworkVariant: "croquis-study",
        imagePlaceholderLabel: "UPLOAD: Original Illustration Scan",
      },
      introduction: {
        title: "Illustration Notes",
        description:
          "[PLACEHOLDER: Mediums used, garment proportion studies, and sketchbook context.]",
        imagePlaceholderLabel: "Editable illustration notes",
      },
      fashionIllustrations: {
        title: "Garment Variations",
        description:
          "[PLACEHOLDER: Sequential croquis and marker/watercolour variations.]",
        artworkVariant: "draped-cape",
        imagePlaceholderLabel: "UPLOAD: Additional Sketchbook Pages",
      },
    },
  },
  {
    slug: "illustration-series-02",
    title: "[PLACEHOLDER: Draped Silhouette & Ink Studies]",
    category: "Fashion Illustrations",
    year: "[Year]",
    shortDescription:
      "[PLACEHOLDER: Expressive line-work and layered knitwear drape illustrations.]",
    artworkVariant: "draped-cape",
    aspectRatio: "portrait",
    annotation: "Ink contour & layered volume",
    tags: ["Ink", "Silhouette", "Draping"],
    stages: {
      cover: {
        title: "Illustration Plate",
        description: "[PLACEHOLDER: Draped silhouette illustration.]",
        artworkVariant: "draped-cape",
        imagePlaceholderLabel: "UPLOAD: Draped Silhouette Illustration",
      },
      introduction: {
        title: "Study Notes",
        description:
          "[PLACEHOLDER: Notes on movement, drape, and proportion.]",
        imagePlaceholderLabel: "Editable study notes",
      },
    },
  },
  {
    slug: "textile-experiment-01",
    title: "[PLACEHOLDER: Cable & Relief Surface Study]",
    category: "Textile Experiments",
    year: "[Year]",
    shortDescription:
      "[PLACEHOLDER: Macro exploration of twisted cables, yarn tension, and sculptural surface relief.]",
    artworkVariant: "cable-swatch",
    aspectRatio: "square",
    annotation: "Swatch #04 — Relief tension",
    tags: ["Swatch", "Cable", "Macro Texture"],
    colourStory: [
      { name: "Natural Wool", hex: "#E4D8C8" },
      { name: "Warm Ivory", hex: "#F3EBDD" },
      { name: "Chocolate", hex: "#49362C" },
    ],
    stages: {
      cover: {
        title: "Macro Swatch",
        description: "[PLACEHOLDER: Macro photograph of knitted swatch.]",
        artworkVariant: "cable-swatch",
        imagePlaceholderLabel: "UPLOAD: Macro Swatch Photo",
      },
      introduction: {
        title: "Experiment Overview",
        description:
          "[PLACEHOLDER: Yarn specification, needle/machine gauge, and tactile observations.]",
        imagePlaceholderLabel: "Editable swatch notes",
      },
      yarnResearch: {
        title: "Yarn Selection",
        description:
          "[PLACEHOLDER: Actual yarn and fibre composition used in this swatch.]",
        artworkVariant: "cable-swatch",
        imagePlaceholderLabel: "UPLOAD: Yarn Sample",
      },
      stitchExploration: {
        title: "Structure & Surface",
        description:
          "[PLACEHOLDER: Close-up stitch behaviour and elasticity notes.]",
        artworkVariant: "cable-swatch",
        imagePlaceholderLabel: "UPLOAD: Close-up Detail",
      },
    },
  },
  {
    slug: "textile-experiment-02",
    title: "[PLACEHOLDER: Jacquard & Colour Study]",
    category: "Textile Experiments",
    year: "[Year]",
    shortDescription:
      "[PLACEHOLDER: Multi-colour jacquard and intarsia motif sampling.]",
    artworkVariant: "jacquard-swatch",
    aspectRatio: "square",
    annotation: "Colourway trial — Rust & Olive",
    tags: ["Jacquard", "Colour Study", "Intarsia"],
    colourStory: [
      { name: "Olive", hex: "#74785C" },
      { name: "Muted Rust", hex: "#A45D43" },
      { name: "Warm Ivory", hex: "#F3EBDD" },
      { name: "Burgundy", hex: "#713B43" },
    ],
    stages: {
      cover: {
        title: "Colour & Jacquard Sample",
        description: "[PLACEHOLDER: Jacquard knitted sample photograph.]",
        artworkVariant: "jacquard-swatch",
        imagePlaceholderLabel: "UPLOAD: Jacquard Sample Photo",
      },
      introduction: {
        title: "Colour & Motif Notes",
        description:
          "[PLACEHOLDER: Notes on yarn tension, float control, and colour interaction.]",
        imagePlaceholderLabel: "Editable colour study notes",
      },
    },
  },
  {
    slug: "technical-dev-01",
    title: "[PLACEHOLDER: Oversized Cardigan — Technical Flats]",
    category: "Technical Development",
    year: "[Year]",
    shortDescription:
      "[PLACEHOLDER: Front and back technical flats, rib trim specifications, and stitch placement.]",
    artworkVariant: "technical-flat-cardigan",
    aspectRatio: "landscape",
    annotation: "Front / Back spec — Gauge & trim",
    tags: ["Technical Flat", "Front & Back", "Construction"],
    stages: {
      cover: {
        title: "Technical Drawing",
        description:
          "[PLACEHOLDER: Front and back garment flat from Shresth's portfolio.]",
        artworkVariant: "technical-flat-cardigan",
        imagePlaceholderLabel: "UPLOAD: Technical Flat Drawing",
      },
      introduction: {
        title: "Construction Overview",
        description:
          "[PLACEHOLDER: Garment measurements, seam finishes, and linking details if supplied.]",
        imagePlaceholderLabel: "Editable spec notes",
      },
      technicalDevelopment: {
        title: "Construction & Stitch Diagram",
        description:
          "[PLACEHOLDER: Detailed callouts for neckline, placket, and cuff ribbing.]",
        artworkVariant: "technical-flat-cardigan",
        imagePlaceholderLabel: "UPLOAD: Detail Callout Sheet",
      },
    },
  },
  {
    slug: "technical-dev-02",
    title: "[PLACEHOLDER: Structured Pullover — Pattern & Flats]",
    category: "Technical Development",
    year: "[Year]",
    shortDescription:
      "[PLACEHOLDER: Technical flat, raglan/drop-shoulder construction notes, and stitch diagram.]",
    artworkVariant: "technical-flat-pullover",
    aspectRatio: "landscape",
    annotation: "Pattern diagram & spec",
    tags: ["Garment Spec", "Pattern", "Diagram"],
    stages: {
      cover: {
        title: "Technical Flat",
        description: "[PLACEHOLDER: Pullover technical flat.]",
        artworkVariant: "technical-flat-pullover",
        imagePlaceholderLabel: "UPLOAD: Pullover Technical Flat",
      },
      introduction: {
        title: "Specification Notes",
        description:
          "[PLACEHOLDER: Garment measurements and construction sequence.]",
        imagePlaceholderLabel: "Editable spec notes",
      },
    },
  },
];
