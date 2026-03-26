import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — Request a Free Consultation",
  description:
    "Get in touch with Advanced Ecology LLC for a free consultation. Call (302) 230-1265 or fill out our contact form. Located at 1670 Porter Rd, Bear, DE 19701. Mon–Fri 7 AM – 6 PM.",
  openGraph: {
    title: "Contact Advanced Ecology LLC",
    description:
      "Request a free consultation for conservation, stormwater, or vegetation management services in Delaware and the Mid-Atlantic region.",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
