import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stormwater & Pond Maintenance Services",
  description:
    "Professional stormwater and pond maintenance in Delaware — compliance repairs, riprap installation, sediment removal, algae control, water quality testing, aeration, and pond mowing by Advanced Ecology LLC.",
  openGraph: {
    title: "Stormwater & Pond Maintenance — Advanced Ecology LLC",
    description:
      "Keep your stormwater systems compliant and performing with expert pond maintenance, water quality restoration, and BMP compliance services.",
  },
};

export default function StormwaterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
