import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — 20+ Years of Ecological Expertise",
  description:
    "Learn about Advanced Ecology LLC — a licensed Delaware team with 20+ years of combined experience in natural resource management, stormwater solutions, and conservation-driven land stewardship.",
  openGraph: {
    title: "About Us — Advanced Ecology LLC",
    description:
      "Meet the team restoring ecosystems across Delaware and the Mid-Atlantic. Licensed, insured, and eco-certified professionals with 20+ years of combined field experience.",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
