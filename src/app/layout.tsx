import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Advanced Ecology LLC | Natural Resource Management in Delaware",
    template: "%s | Advanced Ecology LLC",
  },
  description:
    "Advanced Ecology LLC delivers environmentally driven solutions for conservation, stormwater infrastructure, and vegetation management across Delaware and the Mid-Atlantic region.",
  metadataBase: new URL("https://advancedecologyllc.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Advanced Ecology LLC",
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Advanced Ecology LLC",
  description:
    "Advanced Ecology LLC delivers environmentally driven solutions for conservation, stormwater infrastructure, and vegetation management across Delaware and the Mid-Atlantic region.",
  url: "https://advancedecologyllc.com",
  telephone: "(302) 230-1265",
  email: "info@advancedecologyllc.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1670 Porter Rd Unit B3",
    addressLocality: "Bear",
    addressRegion: "DE",
    postalCode: "19701",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 39.6201,
    longitude: -75.6613,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "18:00",
    },
  ],
  areaServed: {
    "@type": "GeoCircle",
    geoMidpoint: { "@type": "GeoCoordinates", latitude: 39.6201, longitude: -75.6613 },
    geoRadius: "100 mi",
  },
  sameAs: [],
  image: "https://advancedecologyllc.com/logo.png",
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        {children}
        <GoogleAnalytics gaId="G-QN8KLVY9TJ" />
      </body>
    </html>
  );
}
