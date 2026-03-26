import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Natural Resource & Conservation Projects",
  description:
    "Habitat restoration, native meadow management, riparian buffer installation, wetland restoration, and wildlife management services from Advanced Ecology LLC in Delaware.",
  openGraph: {
    title: "Natural Resource & Conservation — Advanced Ecology LLC",
    description:
      "Restore ecosystems, sustain wildlife, and enrich your land with expert conservation services including landscape planning, reforestation, and wetland restoration.",
  },
};

export default function NaturalResourceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
