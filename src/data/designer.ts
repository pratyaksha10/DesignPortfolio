export interface DesignerProfile {
  name: string;
  tagline: string;
  heroHeadline: string;
  heroSubheading: string;
  heroIntroStatement: string;
  aboutHeading: string;
  aboutIntro: string;
  education: string;
  knitwearInterest: string;
  philosophy: string;
  inspiration: string;
  skills: string[];
  designLanguage: string[];
  contact: {
    headline: string;
    supporting: string;
    email: string;
    instagram: string;
    instagramUrl: string;
    linkedin: string;
    linkedinUrl: string;
    behance: string;
    behanceUrl: string;
    location: string;
  };
}

/**
 * Editable designer profile.
 * Note: Personal details, qualifications, and achievements are marked as
 * clearly labelled placeholders until Shresth's actual Canva portfolio
 * information is supplied.
 */
export const designerProfile: DesignerProfile = {
  name: "SHRESTH",
  tagline: "SHRESTH — KNITWEAR DESIGN PORTFOLIO",
  heroHeadline: "THE ART OF KNIT.",
  heroSubheading:
    "Exploring the relationship between yarn, structure, texture and form.",
  heroIntroStatement:
    "Every stitch tells a story. Every thread holds a possibility. My work explores the creative potential of knitwear through experimentation, illustration and material exploration.",
  aboutHeading: "THE MIND BEHIND THE THREAD.",
  aboutIntro:
    "[PLACEHOLDER: Add Shresth's personal introduction here — background, creative voice, and perspective as an independent knitwear designer.]",
  education:
    "[PLACEHOLDER: Add Shresth's educational background, institution, and degree/programme details from the portfolio.]",
  knitwearInterest:
    "[PLACEHOLDER: Add Shresth's statement on what draws them to knitwear — yarn behaviour, tactile construction, and structural experimentation.]",
  philosophy:
    "[PLACEHOLDER: Add Shresth's design philosophy from the Canva portfolio.]",
  inspiration:
    "[PLACEHOLDER: Add Shresth's primary creative inspirations and visual references.]",
  skills: [
    "[PLACEHOLDER: Knitting / Machine Gauge Skill]",
    "[PLACEHOLDER: Hand-Knit & Stitch Development]",
    "[PLACEHOLDER: Fashion Illustration & Croquis]",
    "[PLACEHOLDER: Technical Garment Flats & Spec]",
    "[PLACEHOLDER: Yarn & Fibre Research]",
  ],
  designLanguage: [
    "KNITWEAR",
    "TEXTURE",
    "FORM",
    "MATERIAL",
    "EXPERIMENTATION",
    "ILLUSTRATION",
    "CRAFT",
  ],
  contact: {
    headline: "LET'S CREATE SOMETHING BEAUTIFUL.",
    supporting: "Every great creation begins with an idea. Let's connect.",
    email: "shresth.knitwear@example.com",
    instagram: "@shresth.knitwear",
    instagramUrl: "https://instagram.com",
    linkedin: "linkedin.com/in/shresth-knitwear",
    linkedinUrl: "https://linkedin.com",
    behance: "behance.net/shresth-knitwear",
    behanceUrl: "https://behance.net",
    location: "[PLACEHOLDER: Studio / City]",
  },
};
