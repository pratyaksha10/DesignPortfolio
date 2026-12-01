export type PortfolioCategory =
  | "Knitwear Collections"
  | "Print Design"
  | "Fashion Illustrations";

export interface ColourSwatch {
  name: string;
  hex: string;
  pantone?: string;
  note?: string;
}

export interface ProjectStage {
  title: string;
  description: string;
  annotation?: string;
  image?: string;
  images?: string[];
}

export interface PortfolioProject {
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  category: PortfolioCategory;
  year: string;
  shortDescription: string;
  coverImage: string;
  secondaryImage?: string;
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

export const portfolioProjects: PortfolioProject[] = [
  /* ═══════════════════════════════════════════════════
     PROJECT 01 — TABLE TENNIS SPORTSWEAR "NEURAL REFLEX"
  ═══════════════════════════════════════════════════ */
  {
    number: "01",
    slug: "neural-reflex-table-tennis-sportswear",
    title: "NEURAL REFLEX",
    subtitle: "Table Tennis Sportswear",
    category: "Knitwear Collections",
    year: "2026",
    shortDescription:
      "Neural Reflex is a futuristic activewear concept inspired by the intense speed, sharp reflexes, and precision-driven movements of Table Tennis.",
    coverImage: "/portfolio/page-03.jpg",
    secondaryImage: "/portfolio/page-14.jpg",
    aspectRatio: "portrait",
    annotation: "Project 01 — Competitive activewear",
    tags: ["Table Tennis", "Sportswear", "Neural Reflex", "Range Plan"],
    colourStory: [
      { name: "Deep Navy", hex: "#1A2340", pantone: "2345 C" },
      { name: "Vibrant Yellow", hex: "#EAB308", pantone: "123 C" },
      { name: "Sky Mist", hex: "#93C5FD", pantone: "550 C" },
      { name: "Muted Olive", hex: "#74785C", pantone: "451 C" },
      { name: "Teal Slate", hex: "#0F4C5C", pantone: "7474 C" },
      { name: "Warm Sand", hex: "#C2B2A3", pantone: "7604 C" },
    ],
    stages: {
      cover: {
        title: "Table Tennis Sportswear — Neural Reflex",
        description:
          "Rapid response, competitive focus, precision motion, neural speed, dynamic balance. Project 01 explores competitive activewear engineered for high-speed table tennis gameplay.",
        image: "/portfolio/page-03.jpg",
        annotation: "PORTFOLIO | SHRESTH — PROJECT 01",
      },
      introduction: {
        title: "Theme / Concept: Neural Reflex",
        description:
          "Neural Reflex is a futuristic activewear concept inspired by the intense speed, sharp reflexes, and precision-driven movements of Table Tennis. The theme explores the connection between the human nervous system and athletic performance, where rapid decision-making and controlled motion become the core of competitive focus. The visual language combines dynamic movement, digital energy, and technical precision to create a high-performance sports aesthetic. Keywords: Rapid Response, Precision Motion, Neural Speed, Dynamic Balance, Competitive Focus, Reflex Energy, Kinetic Performance, Adaptive Movement.",
        images: ["/portfolio/page-04.jpg", "/portfolio/page-05.jpg"],
        annotation: "Keywords & Pantone Colours (2345 C, 123 C, 550 C, 451 C, 7474 C, 7604 C)",
      },
      inspiration: {
        title: "Trend Study — Rise of Social & Leisure Sports Culture",
        description:
          "Women’s activewear is shifting beyond performance into a space of community, identity, and social connection. Sports are becoming a lifestyle and cultural movement, especially among Gen Z and Gen Alpha, where teams, fandom, and recreational play influence fashion aesthetics. Silhouettes: Layered training separates, cropped jerseys and fitted tops, oversized letterman jackets, sporty skirts, shorts, leggings, transitional indoor-to-outdoor activewear. Key Elements: Varsity graphics, letterman typography, badge and patch detailing, number placements, contrast paneling, athletic stripes, team logos and sporty trims.",
        image: "/portfolio/page-06.jpg",
        annotation: "Trend Study & Design Direction",
      },
      moodboard: {
        title: "Consumer Profiles & Visual Board",
        description:
          "Consumer 1: Yash (30, Male, Table Tennis Player) — Slow living, eco conscious, buy less buy better; Earth tone casual, neutral wardrobe, modern traditional mix. Consumer 2: Manika Bhatra (31, Female, Table Tennis Player) — Active, health-conscious, fashion-forward; Sporty, modern, bold, youthful; Body-positive, sustainable, self-expressive, active-ready.",
        images: ["/portfolio/page-07.jpg", "/portfolio/page-08.jpg"],
        annotation: "Consumer Profiles & Visual Research",
      },
      technicalDevelopment: {
        title: "Design Development (1–68) & Range Plan",
        description:
          "68 exploratory design sketches translated into Range Plan technical flats and construction details: zipper, armhole finish, logo waistband detail, 2D patterns, panel print, flared skirt, button square cutout, polo t-shirt collar with placket, piping, raglan sleeve, side stripe panels, and elliptical cutout detail.",
        images: [
          "/portfolio/page-09.jpg",
          "/portfolio/page-10.jpg",
          "/portfolio/page-11.jpg",
          "/portfolio/page-12.jpg",
          "/portfolio/page-13.jpg",
        ],
        annotation: "Design Development, Range Plan & Construction Details",
      },
      finalOutcome: {
        title: "Final Lineup & Photoshoot",
        description:
          "Completed Neural Reflex final garment lineup and studio photoshoot showcasing the finished Table Tennis Sportswear collection.",
        images: ["/portfolio/page-14.jpg", "/portfolio/page-15.jpg"],
        annotation: "Final Lineup & Photoshoot",
      },
    },
  },

  /* ═══════════════════════════════════════════════════
     PROJECT 02 — PRAHAR (BOXING COSTUME)
  ═══════════════════════════════════════════════════ */
  {
    number: "02",
    slug: "prahar-boxing-costume",
    title: "PRAHAR",
    subtitle: "Boxing Costume Design",
    category: "Knitwear Collections",
    year: "2026",
    shortDescription:
      "Memory Maker — driven by the desire to touch and experience real things, IRL. Embodying the soft glow of ’70s nostalgia through warm tones, tactile materials and analogue souvenirs.",
    coverImage: "/portfolio/page-16.jpg",
    secondaryImage: "/portfolio/page-30.jpg",
    aspectRatio: "portrait",
    annotation: "Project 02 — Combat sportswear",
    tags: ["Boxing Costume", "Memory Maker", "Distortion", "SS/27"],
    stages: {
      cover: {
        title: "PRAHAR — Boxing Costume",
        description:
          "Project 02 explores combat-sport costume design through tactile nostalgia, motion distortion, and high-impact performance silhouettes.",
        image: "/portfolio/page-16.jpg",
        annotation: "PORTFOLIO | SHRESTH — PROJECT 02",
      },
      introduction: {
        title: "Concept: Memory Maker & Distortion",
        description:
          "Memory Maker (SS/27): Driven by the desire to touch and experience real things, IRL. This theme embodies the soft glow of ’70s nostalgia through warm tones, tactile materials and analogue souvenirs. Design strategies: Reference experiences through badges, raised embroidery and textures; use unexpected materials and textures in performance apparel, such as wool and plaids; incorporate block stripes and retro slogans and motifs. Distortion Keywords: Afterimage & Echo, Speed & Movement, Reflex & Transition, Rhythm & Sequence, Blur & Distortion, Memory.",
        images: [
          "/portfolio/page-17.jpg",
          "/portfolio/page-18.jpg",
          "/portfolio/page-19.jpg",
        ],
        annotation: "Memory Maker SS/27 & Distortion Study",
      },
      inspiration: {
        title: "Look Board & Client Profile",
        description:
          "Look Board references: Dolce & Gabbana Spring 2022 Menswear, Sibling Fall/Winter 2016, Fenty Puma by Rihanna NYFW 2016, Nasir Mazhar, KTZ Spring 2015 Menswear. Client Profile (Age 15–35, Male & Female — Students, Amateur Boxers, Professional Athletes, Coaches, Fitness Enthusiasts): Active and sports-oriented, regular training and gym sessions, values durable breathable fabrics, comfortable flexible fit, and affordable performance apparel.",
        images: ["/portfolio/page-20.jpg", "/portfolio/page-21.jpg"],
        annotation: "Look Board & Client Profile",
      },
      moodboard: {
        title: "Print Development",
        description:
          "Custom print explorations translating afterimage distortion, boxing ring energy, and tactile retro motifs onto performance textiles.",
        image: "/portfolio/page-22.jpg",
        annotation: "Print Development",
      },
      technicalDevelopment: {
        title: "Design Development (1–15) & Flats with Print",
        description:
          "15 numbered boxing costume design developments followed by detailed garment flats integrated with custom print placements.",
        images: [
          "/portfolio/page-23.jpg",
          "/portfolio/page-24.jpg",
          "/portfolio/page-25.jpg",
          "/portfolio/page-26.jpg",
        ],
        annotation: "Design Development No. 1–15 & Flats with Print",
      },
      finalOutcome: {
        title: "Final Looks & AI Generated Photoshoot",
        description:
          "Final PRAHAR boxing costume presentation sheets and AI-generated editorial photoshoot visualizing the garments in motion.",
        images: [
          "/portfolio/page-27.jpg",
          "/portfolio/page-28.jpg",
          "/portfolio/page-29.jpg",
          "/portfolio/page-30.jpg",
        ],
        annotation: "Final Garment Sheets & AI Generated Photoshoot",
      },
    },
  },

  /* ═══════════════════════════════════════════════════
     PROJECT 03 — SUTRA (HAND FLAT KNITTING — ROMANTIC NOMAD)
  ═══════════════════════════════════════════════════ */
  {
    number: "03",
    slug: "sutra-hand-flat-knitting",
    title: "SUTRA",
    subtitle: "Hand Flat Knitting — Romantic Nomad",
    category: "Knitwear Collections",
    year: "2026",
    shortDescription:
      "“WHERE FREEDOM MEETS ROMANCE IN MOTION.” The Romantic Nomad theme explores a lifestyle rooted in freedom, exploration, and emotional connection to place and self through hand flat knitting.",
    coverImage: "/portfolio/page-31.jpg",
    secondaryImage: "/portfolio/page-32.jpg",
    aspectRatio: "portrait",
    annotation: "Project 03 — Hand flat knitting",
    tags: ["Hand Flat Knitting", "Romantic Nomad", "SUTRA", "Knitwear"],
    stages: {
      cover: {
        title: "SUTRA — Hand Flat Knitting",
        description:
          "Project 03 investigates hand flat knitting craftsmanship, stitch structure, and tactile drape under the Romantic Nomad theme.",
        image: "/portfolio/page-31.jpg",
        annotation: "PORTFOLIO | SHRESTH — PROJECT 03",
      },
      introduction: {
        title: "Theme: Romantic Nomad",
        description:
          "“WHERE FREEDOM MEETS ROMANCE IN MOTION.” The Romantic Nomad theme explores a lifestyle rooted in freedom, exploration, and emotional connection to place and self. It captures the poetry of travel through nostalgic elements, natural textures, and layered visuals that suggest motion and journey. The theme balances romance and practicality, creating an atmosphere that feels calm, adventurous, and deeply personal.",
        image: "/portfolio/page-32.jpg",
        annotation: "Romantic Nomad Theme Statement",
      },
      stitchExploration: {
        title: "Hand Flat Knitting Swatches & Structure Studies",
        description:
          "Hand flat knitted textile developments exploring gauge, yarn tension, surface relief, and organic movement.",
        images: ["/portfolio/page-33.jpg", "/portfolio/page-34.jpg"],
        annotation: "Hand Flat Knitting Exploration",
      },
      finalOutcome: {
        title: "Final Hand Flat & Computerised Knitted Outcomes",
        description:
          "Completed hand flat knitting ensemble alongside the AI-assisted computerised knitting machine presentation featuring Basket Knit Structure and Single Jersey in Warm Ivory, Sky Blue, and Burnt Orange.",
        images: [
          "/portfolio/page-35.jpg",
          "/portfolio/sutra-computerised-knit.jpg",
        ],
        annotation: "Final Presentation — Hand Flat & Computerised Knitting",
      },
    },
  },

  /* ═══════════════════════════════════════════════════
     PROJECT 04 — JHALAK (PRINT DESIGN — CHHAP)
  ═══════════════════════════════════════════════════ */
  {
    number: "04",
    slug: "jhalak-print-design",
    title: "JHALAK",
    subtitle: "Print Design — Chhap",
    category: "Print Design",
    year: "2026",
    shortDescription:
      "Three SS 2027 print design capsules under Metamorphosis: Floating Dreams (Toddler Wear), Rewind Rhythm (Women’s Swimwear), and Ecological Reorientation (Men’s Casual Wear).",
    coverImage: "/portfolio/page-36.jpg",
    secondaryImage: "/portfolio/page-44.jpg",
    aspectRatio: "landscape",
    annotation: "Project 04 — Print design & repeats",
    tags: ["Print Design", "Floating Dreams", "Rewind Rhythm", "Ecological Reorientation"],
    colourStory: [
      { name: "Sky Mist", hex: "#93C5FD", pantone: "550 C" },
      { name: "Ochre Earth", hex: "#B58D3D", pantone: "1245 C" },
      { name: "Warm Parchment", hex: "#D6D1C4", pantone: "7527 C" },
      { name: "Sage Moss", hex: "#768247", pantone: "7495 C" },
      { name: "Warm Taupe", hex: "#C2B2A3", pantone: "7604 C" },
      { name: "Olive Stone", hex: "#74785C", pantone: "451 C" },
    ],
    stages: {
      cover: {
        title: "JHALAK — Print Design Collection",
        description:
          "Project 04 brings together three distinct SS 2027 print stories — Floating Dreams, Rewind Rhythm, and Ecological Reorientation — spanning traditional repeat development and AI-assisted print exploration.",
        image: "/portfolio/page-36.jpg",
        annotation: "PORTFOLIO | SHRESTH — PROJECT 04",
      },
      introduction: {
        title: "Capsule I — Floating Dreams (Toddler Wear SS 2027)",
        description:
          "Inspired by Claude Monet’s Water Lilies, Floating Dreams explores soft watercolor florals, floating lily motifs, coral forms, gentle ripples, fish, and water reflections through dreamy pastel colours. Keywords: Dreamy Softness, Playful Fluidity, Pastel Harmony, Ethereal Glow, Whimsical Fantasy. Includes Metamorphosis final prints, print developments, and AI-assisted explorations.",
        images: [
          "/portfolio/page-37.jpg",
          "/portfolio/page-38.jpg",
          "/portfolio/page-39.jpg",
          "/portfolio/page-40.jpg",
          "/portfolio/page-41.jpg",
        ],
        annotation: "Floating Dreams, Print Developments & AI-Assisted",
      },
      inspiration: {
        title: "Capsule II — Rewind Rhythm (Women’s Swimwear SS 2027)",
        description:
          "Inspired by the nostalgia of 1970s–1990s music and retro fashion — stars, disco balls, vibrant lights, and soundwaves. The collection brings together bold florals, checkerboards, disco swirls, soundwaves, and pixelated patterns celebrating movement, individuality, confidence, and self-expression. Keywords: Retro, Glamour, Colourful, Energetic, Playful.",
        images: [
          "/portfolio/page-42.jpg",
          "/portfolio/page-43.jpg",
          "/portfolio/page-44.jpg",
          "/portfolio/page-45.jpg",
          "/portfolio/page-46.jpg",
        ],
        annotation: "Rewind Rhythm, Print Developments & AI-Assisted",
      },
      finalOutcome: {
        title: "Capsule III — Ecological Reorientation (Men’s Casual Wear SS 2027)",
        description:
          "Influenced by sustainability, slow living, and environmental consciousness. Inspired by solar panels, industrial emissions, tyre marks, and aquatic elements, the prints combine organic forms, earthy textures, botanical motifs, and minimal geometric patterns. Keywords: Unstructured, Restoration, Ethereal Atmosphere, Textural Complexity. Pantones: 550 C, 1245 C, 7527C, 7495 C, 7604 C, 451 C.",
        images: [
          "/portfolio/page-47.jpg",
          "/portfolio/page-48.jpg",
          "/portfolio/page-49.jpg",
          "/portfolio/page-50.jpg",
          "/portfolio/page-51.jpg",
        ],
        annotation: "Ecological Reorientation, Final Prints & AI-Assisted",
      },
    },
  },

  /* ═══════════════════════════════════════════════════
     PROJECT 05 — ILLUSTRATION SERIES (WARANGAL CRAFT CLUSTER)
  ═══════════════════════════════════════════════════ */
  {
    number: "05",
    slug: "warangal-illustration-series",
    title: "ILLUSTRATION",
    subtitle: "Warangal Craft Cluster Field Studies",
    category: "Fashion Illustrations",
    year: "2026",
    shortDescription:
      "Six original illustrations documenting rural childhood, Muggu morning rituals, Hyderabad street culture, yarn preparation, and Warangal Durrie craft heritage.",
    coverImage: "/portfolio/page-52.jpg",
    secondaryImage: "/portfolio/page-57.jpg",
    aspectRatio: "portrait",
    annotation: "Project 05 — Craft cluster field studies",
    tags: ["Illustration", "Warangal", "Durrie Heritage", "Field Study"],
    stages: {
      cover: {
        title: "Illustration Series — Warangal & Hyderabad",
        description:
          "Six narrative illustrations rooted in first-hand observation during the Warangal Craft Cluster visit and surrounding cultural experiences.",
        image: "/portfolio/page-52.jpg",
        annotation: "PORTFOLIO | SHRESTH — PROJECT 05",
      },
      introduction: {
        title: "Illustration 01 — Children’s Farewell (Warangal)",
        description:
          "This illustration captures a heartwarming moment from our craft cluster visit to Warangal, where children wave goodbye while looking towards the camera. Inspired by the warmth of village life, the artwork reflects the simplicity, innocence and joyful spirit of rural childhood. It is a visual memory of the people, culture and experiences we encountered during our field visit.",
        image: "/portfolio/page-53.jpg",
        annotation: "Rural childhood & field memory",
      },
      inspiration: {
        title: "Illustration 02 — Morning Muggu Tradition",
        description:
          "This illustration depicts the morning tradition of Muggu (traditional rangoli) in Warangal, Telangana, where women draw intricate patterns using rice flour at the entrance of their homes, usually around 6 AM. The artwork also captures a playful hen from our artisan’s household, freely roaming around and accidentally disturbing a freshly drawn Muggu, reflecting the charm and simplicity of everyday village life.",
        image: "/portfolio/page-54.jpg",
        annotation: "6 AM Muggu ritual & playful hen",
      },
      moodboard: {
        title: "Illustration 03 — Hyderabad Street Culture",
        description:
          "This illustration captures Hyderabad’s vibrant street culture, local food traditions and everyday charm. I incorporated iconic elements like an Irani Chai stall, a Chicken Biryani handi and local surroundings. To add a fun, playful touch, I illustrated a chicken running away after spotting the biryani handi. I aimed to portray the city’s unique character.",
        image: "/portfolio/page-55.jpg",
        annotation: "Irani Chai stall & Chicken Biryani handi",
      },
      fashionIllustrations: {
        title: "Illustrations 04–06 — Durrie Motifs, Yarn Winding & Village Life",
        description:
          "Three further field studies: a hen resting on a clothesline surrounded by drying garments adorned with traditional Warangal Durrie-inspired motifs; an artisan winding yarn onto a small tin cone for shuttle weaving alongside a playful hen interacting with loose yarn, Warangal Durrie wall motifs, and a hanging Nazar Raksha Kavach; and children playing together with a coconut seller on his bicycle framed by Warangal Durrie motifs on walls and stairs.",
        images: [
          "/portfolio/page-56.jpg",
          "/portfolio/page-57.jpg",
          "/portfolio/page-58.jpg",
        ],
        annotation: "Warangal Durrie Craft & Artisan Households",
      },
    },
  },
];

export interface LookbookPage {
  page: number;
  src: string;
  section: string;
  label: string;
}

const sectionPlateCounters: Record<string, number> = {};

const baseLookbookPages: LookbookPage[] = Array.from({ length: 60 }, (_, idx) => {
  const page = idx + 1;
  const padded = String(page).padStart(2, "0");
  let section = "Introduction";
  let titlePrefix = "Portfolio Plate";

  if (page === 1) {
    section = "Designer Profile";
    titlePrefix = "About Me, Education, Experience & Skills";
  } else if (page === 2) {
    section = "Contents";
    titlePrefix = "Portfolio Contents (Projects 01–05)";
  } else if (page >= 3 && page <= 15) {
    section = "01 · Neural Reflex";
    titlePrefix = "Table Tennis Sportswear";
  } else if (page >= 16 && page <= 30) {
    section = "02 · Prahar";
    titlePrefix = "Boxing Costume";
  } else if (page >= 31 && page <= 35) {
    section = "03 · Sutra";
    titlePrefix = "Hand Flat Knitting (Romantic Nomad)";
  } else if (page >= 36 && page <= 51) {
    section = "04 · Jhalak";
    titlePrefix = "Print Design Collection";
  } else if (page >= 52 && page <= 58) {
    section = "05 · Illustration";
    titlePrefix = "Warangal Craft Cluster";
  } else if (page === 59) {
    section = "Contact";
    titlePrefix = "Shresth — NIFT, New Delhi Contact";
  } else if (page === 60) {
    section = "Back Cover";
    titlePrefix = "2026 · SHRESTH · Knitwear Design · NIFT DELHI";
  }

  sectionPlateCounters[section] = (sectionPlateCounters[section] || 0) + 1;
  const secCount = String(sectionPlateCounters[section]).padStart(2, "0");

  const label =
    page <= 2 || page >= 59
      ? titlePrefix
      : `${titlePrefix} — ${secCount}`;

  return {
    page,
    src: `/portfolio/page-${padded}.jpg`,
    section,
    label,
  };
});

// Insert Sutra Computerised Knitting Machine plate right after page 35 in 03 · Sutra
const sutraInsertIdx = baseLookbookPages.findIndex((p) => p.page === 35);
export const allLookbookPages: LookbookPage[] = [
  ...baseLookbookPages.slice(0, sutraInsertIdx + 1),
  {
    page: 61,
    src: "/portfolio/sutra-computerised-knit.jpg",
    section: "03 · Sutra",
    label: "Computerised Knitting Machine — 06",
  },
  ...baseLookbookPages.slice(sutraInsertIdx + 1),
];
