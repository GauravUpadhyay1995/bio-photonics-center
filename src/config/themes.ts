import type { ThemeDefinition } from "@/types";

export const THEMES: ThemeDefinition[] = [
  {
    id: "theme-1",
    number: "01",
    name: "Academic Excellence",
    tagline: "Prestigious University & National Research Authority",
    description:
      "Deep navy blue, crisp white, and refined gold accents paired with editorial serif headings. Structured split-layout hero, formal dropdown navigation, and traditional institutional credibility.",
    designDirection: ["Split-Layout Hero", "Formal Dropdown Nav", "Gold & Navy Authority"],
    typography: "Playfair Display + Inter",
    palette: [
      { name: "Deep Navy", hex: "#0B1F3A" },
      { name: "Refined Gold", hex: "#B99A54" },
      { name: "Pure White", hex: "#FFFFFF" },
      { name: "Slate Tint", hex: "#F1F5F9" },
    ],
    previewBg: "#0B1F3A",
    previewAccent: "#B99A54",
    previewText: "#FFFFFF",
    category: "institutional",
  },
  {
    id: "theme-2",
    number: "02",
    name: "Future of Photonics",
    tagline: "High-Contrast Dark Optics & Laser Telemetry",
    description:
      "Immersive dark-mode scientific interface inspired by ultrafast laser labs and optical interferometry. Cyan and indigo accents on deep obsidian with asymmetric technical layouts.",
    designDirection: ["Immersive Dark Hero", "Laser Telemetry Grid", "Asymmetric Cards"],
    typography: "Space Grotesk + Inter",
    palette: [
      { name: "Obsidian", hex: "#020617" },
      { name: "Deep Slate", hex: "#0F172A" },
      { name: "Laser Cyan", hex: "#22D3EE" },
      { name: "Indigo Pulse", hex: "#818CF8" },
    ],
    previewBg: "#020617",
    previewAccent: "#22D3EE",
    previewText: "#F8FAFC",
    category: "modern",
  },
  {
    id: "theme-3",
    number: "03",
    name: "Biomedical Innovation",
    tagline: "Translational Healthcare & Clinical Diagnostics",
    description:
      "Clean white and deep forest-teal design tailored for medical diagnostics, biosensors, and clinical translation. Spacious layouts, facility showcases, and human-centric clarity.",
    designDirection: ["Clinical Clarity", "Facility Showcase", "Teal & Mint Accents"],
    typography: "Manrope + DM Sans",
    palette: [
      { name: "Deep Forest", hex: "#064E3B" },
      { name: "Medical Teal", hex: "#0D9488" },
      { name: "Soft Mint", hex: "#CCFBF1" },
      { name: "Pure White", hex: "#FFFFFF" },
    ],
    previewBg: "#064E3B",
    previewAccent: "#0D9488",
    previewText: "#FFFFFF",
    category: "modern",
  },
  {
    id: "theme-4",
    number: "04",
    name: "Minimal Research",
    tagline: "Swiss-Inspired Editorial & Publication-First Grid",
    description:
      "International research institute aesthetic built on Swiss typographic precision. Monochrome black-and-white structure, 1px architectural hairlines, generous whitespace, and cobalt accents.",
    designDirection: ["Swiss Hairline Grid", "Publication-First", "Monochrome + Cobalt"],
    typography: "Inter",
    palette: [
      { name: "Carbon Ink", hex: "#171717" },
      { name: "Pure White", hex: "#FFFFFF" },
      { name: "Hairline Gray", hex: "#E5E5E5" },
      { name: "Precision Blue", hex: "#2563EB" },
    ],
    previewBg: "#FFFFFF",
    previewAccent: "#2563EB",
    previewText: "#171717",
    category: "editorial",
  },
  {
    id: "theme-5",
    number: "05",
    name: "Optical Innovation",
    tagline: "Spectrum-Inspired Photonics & Tech Transfer Hub",
    description:
      "Indigo and violet optical spectrum identity highlighting commercialization, TRL pipelines, and interactive technology cards. Features a modern research timeline and innovation focus.",
    designDirection: ["Indigo Spectrum", "TRL Innovation Hub", "Research Timeline"],
    typography: "Plus Jakarta Sans",
    palette: [
      { name: "Deep Indigo", hex: "#312E81" },
      { name: "Optical Violet", hex: "#7C3AED" },
      { name: "Soft Lavender", hex: "#A78BFA" },
      { name: "Violet Mist", hex: "#F5F3FF" },
    ],
    previewBg: "#312E81",
    previewAccent: "#7C3AED",
    previewText: "#FFFFFF",
    category: "modern",
  },
  {
    id: "theme-6",
    number: "06",
    name: "Institutional Heritage",
    tagline: "Formal Academic & Government-Funded Gravitas",
    description:
      "Burgundy, warm cream, and amber palette designed for government-funded institutes and traditional academies. Prominent official notices, Director's desk, and structured archives.",
    designDirection: ["Official Notice Board", "Director's Desk", "Burgundy & Cream"],
    typography: "Merriweather + Inter",
    palette: [
      { name: "Imperial Burgundy", hex: "#7F1D1D" },
      { name: "Burnished Amber", hex: "#B45309" },
      { name: "Warm Cream", hex: "#FFFBEB" },
      { name: "Pure White", hex: "#FFFFFF" },
    ],
    previewBg: "#7F1D1D",
    previewAccent: "#B45309",
    previewText: "#FFFBEB",
    category: "institutional",
  },
  {
    id: "theme-7",
    number: "07",
    name: "Immersive Science",
    tagline: "Cinematic Storytelling & Alternating Research Narratives",
    description:
      "Editorial scientific storytelling with full-bleed dark-slate visual chapters, alternating laboratory narratives, and sky-blue accents for high-impact research communication.",
    designDirection: ["Cinematic Chapters", "Alternating Narratives", "Motion Storytelling"],
    typography: "Manrope",
    palette: [
      { name: "Charcoal", hex: "#111827" },
      { name: "Oceanic Blue", hex: "#0369A1" },
      { name: "Sky Cyan", hex: "#38BDF8" },
      { name: "Cool Pearl", hex: "#F8FAFC" },
    ],
    previewBg: "#111827",
    previewAccent: "#38BDF8",
    previewText: "#F8FAFC",
    category: "editorial",
  },
];

export function getThemeById(id: string): ThemeDefinition {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}
