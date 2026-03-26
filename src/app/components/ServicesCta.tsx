"use client";
 
import { useEffect, useRef, useState } from "react";
 
// --- Types ---
 
interface ServiceItem {
  id: string;
  number: string;
  label: string;
  description: string;
  href: string;
  image: string;
  tags: string[];
  color: string;
}
 
// --- Data ---
 
const services: ServiceItem[] = [
  {
    id: "natural-resource",
    number: "01",
    label: "Natural Resource & Conservation",
    description:
      "Enhancing and restoring natural ecosystems to support wildlife, improve biodiversity, and promote long-term environmental health. We work with public and private landowners to implement ecologically sound solutions.",
    href: "/services/natural-resource-and-conservation-projects",
    image: "/general/natural-resource-management-service.jpg",
    tags: ["Habitat Restoration", "Biodiversity", "Land Management", "Wildlife Support"],
    color: "#4ade80",
  },
  {
    id: "stormwater",
    number: "02",
    label: "Stormwater & Pond Maintenance",
    description:
      "Full suite of stormwater and pond maintenance services ensuring long-term performance, compliance, and visual appeal of your infrastructure using state and federal Best Management Practices.",
    href: "/services/stormwater-and-pond-maintenance",
    image: "/general/storm-water-and-pond-maintenance-service.jpg",
    tags: ["BMP Compliance", "Water Quality", "Pond Health", "Sediment Control"],
    color: "#38bdf8",
  },
  {
    id: "vegetation",
    number: "03",
    label: "Vegetation Management",
    description:
      "Comprehensive vegetation management promoting healthy ecosystems, enhanced landscapes, and control of invasive plant growth using industry-best and environmentally responsible techniques.",
    href: "/services/vegetation-management",
    image: "/general/service-2.jpg",
    tags: ["Invasive Species", "Selective Treatment", "Meadow Restoration", "Brush Clearing"],
    color: "#a3e635",
  },
];
 
// --- Intersection observer hook ---
 
function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}
 
// --- Service Row ---
 
interface ServiceRowProps {
  service: ServiceItem;
  index: number;
  inView: boolean;
}
 
const ServiceRow = ({ service, index, inView }: ServiceRowProps) => {
  const [hovered, setHovered] = useState(false);
 
  return (
    <div
      className="relative grid grid-cols-1 md:grid-cols-[56px_1fr_260px] lg:grid-cols-[72px_1fr_320px] last:border-b-0"
      style={{
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.65s ease ${index * 0.13}s, transform 0.65s ease ${index * 0.13}s`,
        background: hovered ? "rgba(255,255,255,0.03)" : "transparent",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ── Image column (top on mobile, right on desktop) ── */}
      <div
        className="relative overflow-hidden md:order-3 md:border-l md:border-l-[rgba(255,255,255,0.07)]"
        style={{ minHeight: "220px" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={service.image}
          alt={service.label}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out"
          style={{ transform: hovered ? "scale(1.07)" : "scale(1.0)" }}
        />
 
        {/* Dark overlay */}
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background: "linear-gradient(135deg, #0a1a0e 0%, #0f2d1a 100%)",
            opacity: hovered ? 0.2 : 0.65,
          }}
        />
 
        {/* Center chevron icon */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 transition-opacity duration-300"
          style={{ opacity: hovered ? 0 : 1 }}
        >
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ border: "1px solid rgba(255,255,255,0.2)" }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M4 2l6 5-6 5" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
 
        {/* Hover pill */}
        <div
          className="absolute bottom-4 left-0 right-0 flex justify-center transition-all duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateY(0)" : "translateY(6px)",
          }}
        >
          <span
            className="px-3 py-1 rounded-full text-white text-[10px] uppercase tracking-widest font-semibold"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(6px)",
              border: "1px solid rgba(255,255,255,0.15)",
            }}
          >
            View Service
          </span>
        </div>
      </div>

      {/* ── Number column ── */}
      <div
        className="hidden md:flex items-start justify-center pt-9 md:order-1"
        style={{ borderRight: "1px solid rgba(255,255,255,0.07)" }}
      >
        <span
          className="text-[2.8rem] lg:text-[3.5rem] font-bold select-none leading-none transition-colors duration-500"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            color: hovered ? `${service.color}33` : "rgba(255,255,255,0.06)",
          }}
        >
          {service.number}
        </span>
      </div>

      {/* ── Content column ── */}
      <div className="py-6 px-5 md:py-9 md:px-7 lg:px-10 flex flex-col justify-between gap-5 md:gap-6 md:min-h-[220px] md:order-2">
        <div>
          {/* Mobile number + label row */}
          <div className="flex items-center gap-3 mb-3 md:hidden">
            <span
              className="text-[1.5rem] font-bold select-none leading-none"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                color: `${service.color}40`,
              }}
            >
              {service.number}
            </span>
            <h3
              className="font-extrabold uppercase leading-tight transition-colors duration-300"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "1.15rem",
                letterSpacing: "-0.01em",
                color: service.color,
              }}
            >
              {service.label}
            </h3>
          </div>

          {/* Desktop label */}
          <h3
            className="hidden md:block font-extrabold uppercase leading-tight mb-4 transition-colors duration-300"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
              letterSpacing: "-0.01em",
              color: hovered ? service.color : "#f5f5f0",
            }}
          >
            {service.label}
          </h3>

          <p
            className="text-sm leading-relaxed max-w-md"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              color: "rgba(255,255,255,0.45)",
            }}
          >
            {service.description}
          </p>
        </div>

        {/* Tags + link */}
        <div className="flex flex-wrap items-center gap-2">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest rounded-sm transition-all duration-200"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                border: `1px solid ${hovered ? `${service.color}4D` : "rgba(255,255,255,0.12)"}`,
                color: hovered ? service.color : "rgba(255,255,255,0.35)",
                background: hovered ? `${service.color}0F` : "transparent",
              }}
            >
              {tag}
            </span>
          ))}

          <a
            href={service.href}
            className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest transition-all duration-200 hover:gap-3"
            style={{ color: service.color, fontFamily: "'DM Sans', sans-serif" }}
          >
            Learn More
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 6.5h9M7 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};
 
// --- Main Component ---
 
export default function ServicesCta() {
  const { ref, inView } = useInView(0.05);
 
  // Dark background color — matches hero bottom
  const bg = "#111211";
  const bgCard = "#131f16";
  const border = "rgba(255,255,255,0.08)";
 
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600;700;800&display=swap');
      `}</style>
 
      <section
        className="relative pt-16 pb-24 overflow-hidden"
      >
        {/* Subtle noise texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "128px",
          }}
        />
 
 
 
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
 
          {/* Section header */}
          <div
            className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}
          >
            <div>
              <p
                className="text-[11px] font-bold uppercase tracking-[0.22em] mb-3"
                style={{ fontFamily: "'DM Sans', sans-serif", color: "#4ade80" }}
              >
                — Our Services
              </p>
              <h2
                className="font-extrabold uppercase leading-none"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  letterSpacing: "-0.025em",
                  color: "#f5f5f0",
                }}
              >
                What We{" "}
                <span style={{ color: "#4ade80" }}>Offer</span>
              </h2>
            </div>
 
            <p
              className="text-sm leading-relaxed max-w-[260px] sm:text-right"
              style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.35)" }}
            >
              Environmentally driven solutions for Delaware and the Mid-Atlantic region.
            </p>
          </div>
 
          {/* Service rows container */}
          <div
            ref={ref}
            className="rounded-xl overflow-hidden"
            style={{ background: bgCard, border: `1px solid ${border}` }}
          >
            {services.map((service, i) => (
              <ServiceRow key={service.id} service={service} index={i} inView={inView} />
            ))}
          </div>
 
        </div>
      </section>
    </>
  );
}
 