export interface MaterialStudy {
  id: string;
  title: string;
  category: string;
  notes: string;
  swatchHex: string;
  secondaryHex: string;
  placeholderLabel: string;
}

/**
 * Material & natural fibre research placeholders.
 * Only include sustainability claims supported by Shresth's actual portfolio.
 */
export const materialStudies: MaterialStudy[] = [
  {
    id: "natural-wool",
    title: "[PLACEHOLDER: Natural Wool & Undyed Fibres]",
    category: "Natural Fibres",
    notes:
      "[PLACEHOLDER: Add Shresth's actual wool/fibre observations, loft, warmth, and surface behaviour from the portfolio.]",
    swatchHex: "#E4D8C8",
    secondaryHex: "#DCCDB8",
    placeholderLabel: "UPLOAD: Wool Yarn & Fibre Close-up",
  },
  {
    id: "cotton-cellulose",
    title: "[PLACEHOLDER: Cotton & Plant-Based Yarns]",
    category: "Plant Fibres",
    notes:
      "[PLACEHOLDER: Add Shresth's notes on cotton/linen yarn weight, drape, and stitch definition.]",
    swatchHex: "#FAF7F0",
    secondaryHex: "#74785C",
    placeholderLabel: "UPLOAD: Cotton Swatch & Yarn Ball",
  },
  {
    id: "alternative-recycled",
    title: "[PLACEHOLDER: Alternative & Recycled Yarns]",
    category: "Material Exploration",
    notes:
      "[PLACEHOLDER: Add only material research and sustainability findings documented in Shresth's actual portfolio.]",
    swatchHex: "#DCCDB8",
    secondaryHex: "#A45D43",
    placeholderLabel: "UPLOAD: Alternative Fibre Sample",
  },
  {
    id: "natural-colour-study",
    title: "[PLACEHOLDER: Natural Colour Palette Study]",
    category: "Colour & Surface",
    notes:
      "[PLACEHOLDER: Add Shresth's colour palette studies and yarn winding experiments.]",
    swatchHex: "#74785C",
    secondaryHex: "#49362C",
    placeholderLabel: "UPLOAD: Yarn Winding Colour Study",
  },
];
