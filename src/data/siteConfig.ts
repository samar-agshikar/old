export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  aspectClass: string;
  slotInstruction: string;
  caption?: string;
}

export const SITE_CONFIG = {
  name: "SAMAR AGSHIKAR",
  monogram: "SA.",
  location: "AHMEDABAD, INDIA",
  coordinates: "23.0225° N, 72.5714° E",
  roleLabel: "INDEPENDENT BUILDER",
  eraLabel: "2026 — PRESENT",
  heroStatement:
    "Building at the intersection of technology, intelligence, and imagination.",
  heroSubStatement:
    "An independent thinker. A builder. A student of what's next.",
  philosophy:
    "Curiosity is only the beginning. Building is where ideas become real.",
  // Verified links only. Set `email` once confirmed from your personal records.
  email: null as string | null,
  socials: {
    linkedin: "https://www.linkedin.com/in/samar-agshikar/",
    github: "https://github.com/samar-agshikar",
  },
} as const;

export const MEDIA_MANIFEST: Record<string, MediaAsset> = {
  heroPortrait: {
    id: "heroPortrait",
    src: "/media/samar-hero.jpg",
    alt: "Samar Agshikar — Editorial Portrait",
    aspectClass: "aspect-[4/5]",
    slotInstruction: "public/media/samar-hero.jpg",
    caption: "SAMAR AGSHIKAR // AHMEDABAD",
  },
  aboutEditorial: {
    id: "aboutEditorial",
    src: "/media/samar-editorial.jpg",
    alt: "Samar Agshikar — Workspace & Study",
    aspectClass: "aspect-[4/5]",
    slotInstruction: "public/media/samar-editorial.jpg",
    caption: "FROM SAXONY TO GUJARAT // FIELD ARCHIVE",
  },
  certSofMath: {
    id: "certSofMath",
    src: "/media/cert-sof-math-2025.jpg",
    alt: "SOF Mathematics Gold Medal of Excellence Certificate (2025)",
    aspectClass: "aspect-[4/3]",
    slotInstruction: "public/media/cert-sof-math-2025.jpg",
  },
  certAssetMath: {
    id: "certAssetMath",
    src: "/media/cert-asset-math.jpg",
    alt: "ASSET Mathematics 98th Percentile Gold Distinction",
    aspectClass: "aspect-[4/3]",
    slotInstruction: "public/media/cert-asset-math.jpg",
  },
  certAssetScience: {
    id: "certAssetScience",
    src: "/media/cert-asset-science.jpg",
    alt: "ASSET Science 93rd Percentile Silver Distinction",
    aspectClass: "aspect-[4/3]",
    slotInstruction: "public/media/cert-asset-science.jpg",
  },
  certRoundSquare: {
    id: "certRoundSquare",
    src: "/media/cert-round-square.jpg",
    alt: "Round Square Student Committee 2026–27 Documentation",
    aspectClass: "aspect-[4/3]",
    slotInstruction: "public/media/cert-round-square.jpg",
  },
  certInternshala: {
    id: "certInternshala",
    src: "/media/cert-internshala.jpg",
    alt: "Internshala Student Partner Recognition",
    aspectClass: "aspect-[4/3]",
    slotInstruction: "public/media/cert-internshala.jpg",
  },
};
