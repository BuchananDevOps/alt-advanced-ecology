import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services — Conservation, Stormwater & Vegetation Management",
  description:
    "Explore the full range of ecological services from Advanced Ecology LLC: natural resource conservation, stormwater and pond maintenance, and vegetation management for Delaware and the Mid-Atlantic.",
  openGraph: {
    title: "Services — Advanced Ecology LLC",
    description:
      "Natural resource conservation, stormwater infrastructure maintenance, and vegetation management — tailored ecological solutions for landowners, HOAs, and municipalities.",
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
