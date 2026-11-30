export interface ExperienceItem {
  title: string;
  organization: string;
  duration?: string;
  year: string;
  description: string;
}

export interface DesignerProfile {
  name: string;
  tagline: string;
  heroHeadline: string;
  heroSubheading: string;
  heroIntroStatement: string;
  aboutHeading: string;
  aboutIntro: string;
  education: {
    degree: string;
    institution: string;
    details: string;
    schooling: string[];
  };
  experience: ExperienceItem[];
  knitwearInterest: string;
  philosophy: string;
  inspiration: string;
  skills: string[];
  languages: string[];
  designLanguage: string[];
  achievements: string[];
  contact: {
    headline: string;
    supporting: string;
    email: string;
    phone: string;
    linkedin: string;
    linkedinUrl: string;
    behance: string;
    behanceUrl: string;
    location: string;
  };
}

export const designerProfile: DesignerProfile = {
  name: "SHRESTH",
  tagline: "SHRESTH — KNITWEAR DESIGN PORTFOLIO",
  heroHeadline: "THE ART OF KNIT.",
  heroSubheading:
    "Design • Innovation • Functionality",
  heroIntroStatement:
    "Hi, I’m Shresth, a Knitwear Design student at NIFT Delhi, passionate about exploring the creative possibilities of knitwear and garment design. My work focuses on experimenting with knit structures, textures, and materials to create innovative, functional, and visually engaging designs that blend craftsmanship with contemporary aesthetics.",
  aboutHeading: "ABOUT ME — SHRESTH",
  aboutIntro:
    "Hi, I’m Shresth, a Knitwear Design student at NIFT Delhi, passionate about exploring the creative possibilities of knitwear and garment design. My work focuses on experimenting with knit structures, textures, and materials to create innovative, functional, and visually engaging designs that blend craftsmanship with contemporary aesthetics.",
  education: {
    degree: "Knitwear Design (Knitwear Design)",
    institution: "NIFT, New Delhi",
    details: "CGPA: 8.5 | 2023–2027",
    schooling: [
      "12th — Satyam International School, Patna | 76.8% | 2021",
      "10th — D.A.V Public School Khagaul, Patna | 76% | 2019",
    ],
  },
  experience: [
    {
      title: "1. Internship",
      organization: "Shiv Naresh Sports Private Ltd.",
      duration: "8 weeks",
      year: "2026",
      description:
        "Gained practical experience in sportswear design, print development, garment construction, production techniques, visual merchandising, and digital marketing during an eight-week internship at Shiv Naresh.",
    },
    {
      title: "2. Craft Research & Design Development",
      organization: "Warangal Durries",
      year: "2025–2026",
      description:
        "Researched Warangal durries, documented traditional weaving techniques, and developed a contemporary design woven by a local artisan.",
    },
    {
      title: "3. Freelancer",
      organization: "Sandy Couture",
      year: "2026",
      description:
        "Developed hand-flat knitting swatches for Sandy Couture, exploring knit structures and textures.",
    },
  ],
  knitwearInterest:
    "Hand Knitting, Hand Flat Knitting, and Computerised Flat Knitting — exploring knit structures, surface manipulation, and functional garment construction.",
  philosophy:
    "Design • Innovation • Functionality — blending traditional craftsmanship with contemporary aesthetics.",
  inspiration:
    "Table Tennis speed & reflexes, 1970s–1990s nostalgia, Romantic Nomad travel poetry, Monet’s Water Lilies, sustainability, and Warangal Durrie craft heritage.",
  skills: [
    "Knitwear & Garment Design",
    "Hand Knitting",
    "Hand Flat Knitting",
    "Computerised Flat Knitting",
    "Material Exploration",
    "Product Design",
    "Mood Board Development",
    "Print Design",
    "Sportswear Design",
    "Activewear Design",
    "Basic Fabric Identification",
    "Terracotta / Ceramics",
    "Design Process",
    "Accessories Design (home decor)",
    "Pattern Making",
    "Surface Manipulation",
    "Block Printing",
    "Digital Illustration",
    "Creative Direction",
    "Leadership",
  ],
  languages: ["English", "Hindi"],
  designLanguage: [
    "KNITWEAR",
    "SPORTSWEAR",
    "HAND FLAT KNITTING",
    "PRINT DESIGN",
    "SURFACE MANIPULATION",
    "ILLUSTRATION",
    "CRAFT RESEARCH",
  ],
  achievements: [
    "Table Tennis: Silver Medal – Open Nationals U-16; State-Level Silver Medal; Two-Time District-Level Silver Medal.",
    "CONVERGE | NIFT Delhi (2023, 2024): Participated in the annual inter-college sports and cultural fest.",
  ],
  contact: {
    headline: "DESIGN • INNOVATION • FUNCTIONALITY.",
    supporting: "Knitwear Design Student — NIFT, New Delhi (Knitwear Design, 2026).",
    email: "shresth1412@gmail.com",
    phone: "7739979014",
    linkedin: "linkedin.com/in/shresth-shresth-449a0b3b7",
    linkedinUrl: "https://www.linkedin.com/in/shresth-shresth-449a0b3b7/",
    behance: "behance.net/shresthshankersharma",
    behanceUrl: "https://www.behance.net/shresthshankersharma",
    location: "NIFT, New Delhi",
  },
};
