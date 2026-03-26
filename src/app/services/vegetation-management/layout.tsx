import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vegetation Management Services",
  description:
    "Expert vegetation management in Delaware — invasive species control, targeted herbicide application, mowing, brush hogging, and view-shed management by Advanced Ecology LLC.",
  openGraph: {
    title: "Vegetation Management — Advanced Ecology LLC",
    description:
      "Control invasive plants, restore healthy landscapes, and protect property value with professional vegetation management services across Delaware and the Mid-Atlantic.",
  },
};

export default function VegetationLayout({ children }: { children: React.ReactNode }) {
  return children;
}
