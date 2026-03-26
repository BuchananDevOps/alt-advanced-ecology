"use client";
 
import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
 
// ---------------------------------------------------------------------------
// Design tokens
// ---------------------------------------------------------------------------
 
const BG      = "#111211";
const BG_CARD = "#161b17";
const BG_DEEP = "#0c150d";
const GREEN   = "#4ade80";
const BORDER  = "rgba(255,255,255,0.07)";
const DIM     = "rgba(255,255,255,0.4)";
const DIM_LO  = "rgba(255,255,255,0.2)";
const WHITE   = "#f5f5f0";
const DM      = "'DM Sans', sans-serif";
const PF      = "'Playfair Display', Georgia, serif";
 
// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
 
function useInView(threshold = 0.08) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}
 
const anim = (inView: boolean, delay = 0, dir: "up" | "left" | "right" = "up"): React.CSSProperties => ({
  opacity: inView ? 1 : 0,
  transform: inView ? "translate(0,0)" : dir === "left" ? "translateX(-28px)" : dir === "right" ? "translateX(28px)" : "translateY(28px)",
  transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
});
 
// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
 
interface BenefitItem {
  title: string;
  body: string;
}
 
interface SubService {
  label: string;
}
 
interface ServiceData {
  number: string;
  id: string;
  label: string;
  tagline: string;
  description: string;
  image: string;
  href: string;
  color: string;
  benefits: BenefitItem[];
  subServices: SubService[];
  whoWeHelp: string[];
  icon: React.ReactNode;
}
 
export const services: ServiceData[] = [
  {
    number: "01",
    id: "natural-resource",
    label: "Natural Resource & Conservation",
    tagline: "Restore ecosystems. Sustain wildlife. Enrich your land.",
    description: "Our Natural Resource and Conservation services are focused on enhancing and restoring natural ecosystems to support wildlife, improve biodiversity, and promote long-term environmental health. We work with public and private landowners to implement ecologically sound solutions that balance land use with conservation goals.",
    image: "/general/natural-resource-management-service.jpg",
    href: "/services/natural-resource-and-conservation-projects",
    color: "#4ade80",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3C14 3 5 10 5 17C5 21.4 9.1 25 14 25C18.9 25 23 21.4 23 17C23 10 14 3 14 3Z"
          stroke="#4ade80" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M14 25C14 25 14 16 21 12" stroke="#4ade80" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
    benefits: [
      { title: "Improve Biodiversity", body: "Native plantings and habitat design attract and sustain a wider range of wildlife species — from pollinators to birds and small mammals." },
      { title: "Reduce Erosion & Runoff", body: "Riparian buffers and reforested areas slow surface runoff, filter pollutants, and stabilize vulnerable shorelines and slopes." },
      { title: "Meet Conservation Goals", body: "Whether you're pursuing regulatory compliance, conservation easements, or personal stewardship goals, we design plans that get you there." },
      { title: "Increase Property Value", body: "Healthy, ecologically restored landscapes are more resilient, more beautiful, and more valuable over the long term." },
    ],
    subServices: [
      { label: "Conservation Landscape Planning (CLP)" },
      { label: "Native Wildflower & Meadow Management" },
      { label: "Riparian Buffer & Reforestation Restoration" },
      { label: "Wetland Management & Restoration" },
      { label: "Wildlife Management & Habitat Improvement" },
    ],
    whoWeHelp: ["Private Landowners", "Conservation Groups", "Government Agencies", "HOAs & Communities", "Nonprofit Organizations"],
  },
  {
    number: "02",
    id: "stormwater",
    label: "Stormwater & Pond Maintenance",
    tagline: "Clean water. Compliant systems. Long-term performance.",
    description: "We offer a full suite of Stormwater and Pond Maintenance services to ensure the long-term performance, compliance, and visual appeal of your stormwater infrastructure. Our team combines technical expertise with state and federal Best Management Practices (BMPs) to restore and maintain healthy, functioning water systems.",
    image: "/general/storm-water-and-pond-maintenance-service.jpg",
    href: "/services/stormwater-and-pond-maintenance",
    color: "#38bdf8",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4C14 4 8 10 8 15C8 18.3 10.7 21 14 21C17.3 21 20 18.3 20 15C20 10 14 4 14 4Z"
          stroke="#38bdf8" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M6 23C8.5 21 11 21 14 22C17 23 19.5 23 22 21" stroke="#38bdf8" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
    benefits: [
      { title: "Stay Compliant", body: "We keep your stormwater systems aligned with local, state, and federal regulations — handling inspections, corrective actions, and ongoing BMP compliance." },
      { title: "Protect Infrastructure", body: "Unchecked sediment, erosion, and woody stem growth degrade your infrastructure over time. Regular maintenance prevents costly repairs down the road." },
      { title: "Improve Water Quality", body: "Healthy ponds and stormwater systems actively filter runoff, reduce nutrient loading, and support cleaner water for surrounding ecosystems and communities." },
      { title: "Enhance Visual Appeal", body: "A well-maintained pond or basin is a community asset. We keep your water features clean, clear, and aesthetically valuable year-round." },
    ],
    subServices: [
      { label: "County Compliance Repairs" },
      { label: "Riprap Repair & Installation" },
      { label: "Woody Stem & Sediment Removal" },
      { label: "Aquatic Weed & Algae Management" },
      { label: "Water Quality Testing & Restoration" },
      { label: "Waterbody Aeration" },
      { label: "Pond Mowing & Perimeter Management" },
    ],
    whoWeHelp: ["Municipalities", "HOAs & Communities", "Commercial Properties", "Private Landowners", "Property Managers"],
  },
  {
    number: "03",
    id: "vegetation",
    label: "Vegetation Management",
    tagline: "Healthy landscapes. Responsible control. Lasting results.",
    description: "Our comprehensive Vegetation Management services are designed to promote healthy ecosystems, enhance landscapes, and control unwanted or invasive plant growth. We utilize industry-best practices and environmentally responsible techniques to meet the unique needs of each site.",
    image: "/general/vegetation-management-service.jpg",
    href: "/services/vegetation-management",
    color: "#a3e635",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 24V10" stroke="#a3e635" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M14 18C14 18 10 15.5 7 17" stroke="#a3e635" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M14 13C14 13 18 10.5 21 12" stroke="#a3e635" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M14 22C14 22 11 20.5 8 21" stroke="#a3e635" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="14" cy="7" r="3" stroke="#a3e635" strokeWidth="1.4" />
      </svg>
    ),
    benefits: [
      { title: "Eliminate Invasive Species", body: "Left unchecked, invasive plants choke out native species and degrade habitat quality. We remove them using targeted, environmentally responsible methods." },
      { title: "Improve Accessibility & Safety", body: "Overgrown vegetation reduces visibility, blocks access, and creates safety hazards. Routine mowing and clearing keeps your land safe and navigable." },
      { title: "Enhance Ecological Value", body: "By removing low-value species and introducing native plantings, we shift your landscape toward higher ecological productivity and biodiversity." },
      { title: "Protect Views & Property Value", body: "Strategic clearing and view-shed management preserve scenic views, open up sight lines, and improve the overall appeal and value of your property." },
    ],
    subServices: [
      { label: "Invasive Species Control" },
      { label: "Targeted Herbicide Application" },
      { label: "Mowing & Brush Hogging" },
      { label: "View-Shed Management" },
      { label: "Shoreline & Coastal Vegetation Control" },
    ],
    whoWeHelp: ["Private Landowners", "HOAs & Communities", "Municipalities", "Conservation Districts", "Developers"],
  },
];
 
// ---------------------------------------------------------------------------
// Service Deep-Dive Section
// ---------------------------------------------------------------------------
 
interface ServiceSectionProps {
  service: ServiceData;
  flipped: boolean;
}
 
function ServiceSection({ service, flipped }: ServiceSectionProps) {
  const { ref, inView } = useInView(0.06);
  const [activeTab, setActiveTab] = useState<"benefits" | "services">("benefits");
 
  return (
    <section
      ref={ref}
      className="relative py-24 overflow-hidden"
      style={{ background: flipped ? BG_CARD : BG, borderTop: `1px solid ${BORDER}` }}
    >
      {/* Subtle glow behind image */}
      <div className="absolute pointer-events-none" style={{
        width: 500, height: 500, borderRadius: "50%",
        background: `radial-gradient(circle, ${service.color}10 0%, transparent 70%)`,
        top: "-20%",
        [flipped ? "left" : "right"]: "-10%",
      }} />
 
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
 
        {/* ── Top: number + label + tagline ── */}
        <div className="flex items-start gap-5 mb-14" style={anim(inView, 0)}>
          <span
            className="text-[4.5rem] font-bold leading-none select-none flex-shrink-0 hidden sm:block"
            style={{ fontFamily: PF, color: `${service.color}14` }}
          >
            {service.number}
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] mb-2" style={{ color: service.color, fontFamily: DM }}>
              — Service {service.number}
            </p>
            <h2
              className="font-extrabold uppercase leading-none mb-3"
              style={{ fontFamily: DM, fontSize: "clamp(1.9rem, 3.8vw, 3rem)", letterSpacing: "-0.025em", color: WHITE }}
            >
              {service.label}
            </h2>
            <p className="text-base font-medium" style={{ fontFamily: DM, color: service.color }}>
              {service.tagline}
            </p>
          </div>
        </div>
 
        {/* ── Main two-col layout ── */}
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${flipped ? "lg:grid-flow-dense" : ""}`}>
 
          {/* Image */}
          <div
            className={flipped ? "lg:col-start-2" : ""}
            style={anim(inView, 0.1, flipped ? "right" : "left")}
          >
            <div className="relative rounded-2xl overflow-hidden group" style={{ aspectRatio: "4/3", border: `1px solid ${BORDER}` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={service.image}
                alt={service.label}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Color tint overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(135deg, ${service.color}20, transparent)` }} />
            </div>
 
            {/* Who we help */}
            <div className="mt-4 flex flex-wrap gap-2" style={anim(inView, 0.2)}>
              <span className="text-[10px] font-bold uppercase tracking-widest self-center mr-1" style={{ color: DIM_LO, fontFamily: DM }}>Serves:</span>
              {service.whoWeHelp.map((w) => (
                <span key={w} className="px-2.5 py-1 rounded-sm text-[10px] font-semibold uppercase tracking-wide"
                  style={{ border: `1px solid ${BORDER}`, color: DIM, fontFamily: DM, background: "rgba(255,255,255,0.02)" }}>
                  {w}
                </span>
              ))}
            </div>
          </div>
 
          {/* Content */}
          <div className={flipped ? "lg:col-start-1 lg:row-start-1" : ""} style={anim(inView, 0.15, flipped ? "left" : "right")}>
 
            {/* Description */}
            <p className="text-sm leading-relaxed mb-8" style={{ fontFamily: DM, color: DIM }}>
              {service.description}
            </p>
 
            {/* Tab switcher */}
            <div className="flex gap-1 mb-6 p-1 rounded-lg w-fit" style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${BORDER}` }}>
              {(["benefits", "services"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="px-4 py-2 rounded-md text-[11px] font-bold uppercase tracking-widest transition-all duration-200"
                  style={{
                    fontFamily: DM,
                    background: activeTab === tab ? service.color === "#38bdf8" ? "rgba(56,189,248,0.15)" : "rgba(74,222,128,0.12)" : "transparent",
                    color: activeTab === tab ? service.color : DIM_LO,
                    border: activeTab === tab ? `1px solid ${service.color}40` : "1px solid transparent",
                  }}
                >
                  {tab === "benefits" ? "How It Helps" : "What's Included"}
                </button>
              ))}
            </div>
 
            {/* Benefits tab */}
            {activeTab === "benefits" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.benefits.map((b, i) => (
                  <div
                    key={b.title}
                    className="p-4 rounded-xl"
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      border: `1px solid ${BORDER}`,
                      opacity: inView ? 1 : 0,
                      transform: inView ? "translateY(0)" : "translateY(12px)",
                      transition: `opacity 0.5s ease ${0.2 + i * 0.07}s, transform 0.5s ease ${0.2 + i * 0.07}s`,
                    }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: service.color }} />
                      <p className="text-xs font-bold uppercase tracking-tight" style={{ fontFamily: DM, color: WHITE }}>{b.title}</p>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ fontFamily: DM, color: DIM }}>{b.body}</p>
                  </div>
                ))}
              </div>
            )}
 
            {/* Sub-services tab */}
            {activeTab === "services" && (
              <div className="flex flex-col gap-2">
                {service.subServices.map((s, i) => (
                  <div
                    key={s.label}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl"
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      border: `1px solid ${BORDER}`,
                      opacity: inView ? 1 : 0,
                      transform: inView ? "translateX(0)" : "translateX(-12px)",
                      transition: `opacity 0.45s ease ${0.1 + i * 0.06}s, transform 0.45s ease ${0.1 + i * 0.06}s`,
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2 7h10M8 4l3 3-3 3" stroke={service.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="text-sm" style={{ fontFamily: DM, color: DIM }}>{s.label}</span>
                  </div>
                ))}
              </div>
            )}
 
            {/* CTA */}
            <div className="mt-8">
              <a
                href={service.href}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-sm text-white text-[11px] font-bold uppercase tracking-widest transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: "#15803d", fontFamily: DM, boxShadow: "0 4px 20px rgba(21,128,61,0.25)" }}
              >
                Learn More About This {service.label}
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M2 6.5h9M7 3.5l3 3-3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
 
// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------
 
function ServicesHero() {
  const { ref, inView } = useInView(0.05);
 
  return (
    <section ref={ref} className="relative pt-36 pb-20 overflow-hidden" style={{ background: BG }}>
      {/* Noise */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundSize: "128px",
      }} />
 
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
 
        {/* Eyebrow */}
        <div style={anim(inView, 0)}>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] mb-5" style={{ color: GREEN, fontFamily: DM }}>
            — Our Services
          </p>
        </div>
 
        {/* Headline + sub split */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 items-end mb-16">
          <div>
            <div style={anim(inView, 0.1)}>
              <h1 className="leading-[1.02] tracking-tight mb-5" style={{ fontFamily: PF, fontSize: "clamp(2.8rem, 6vw, 5rem)", color: WHITE }}>
                Comprehensive Services for{" "}
                <em style={{ color: GREEN, fontStyle: "italic" }}>Healthy Landscapes.</em>
              </h1>
            </div>
            <div style={anim(inView, 0.2)}>
              <p className="text-base leading-relaxed max-w-2xl" style={{ fontFamily: DM, color: DIM }}>
                From wetland restoration to stormwater compliance and vegetation control — Advanced Ecology delivers
                science-based, environmentally responsible solutions tailored to the unique needs of every site.
              </p>
            </div>
          </div>
 
          {/* Quick-nav cards */}
          <div className="flex flex-col gap-2.5" style={anim(inView, 0.25)}>
            {services.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="flex items-center gap-3 px-4 py-3 rounded-xl group transition-all duration-200 hover:bg-white/[0.04]"
                style={{ background: "rgba(255,255,255,0.02)", border: `1px solid ${BORDER}` }}
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(74,222,128,0.07)", border: "1px solid rgba(74,222,128,0.12)" }}>
                  {s.icon}
                </div>
                <span className="text-sm font-semibold flex-1 group-hover:text-white transition-colors" style={{ fontFamily: DM, color: DIM }}>
                  {s.label}
                </span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <path d="M2 6h8M6 3l3 3-3 3" stroke={GREEN} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ))}
          </div>
        </div>
 
        {/* Trust bar */}
        <div
          className="flex items-stretch divide-x overflow-hidden w-full max-w-3xl mx-auto rounded-2xl shadow-2xl border"
          style={{
            background: "#1a2e1e",
            borderColor: "#ffffff14",
            ...anim(inView, 0.3),
          }}
        >
          {[
            {
              icon: (
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <path d="M11 2L4 5.5V10.5C4 14.5 7 18.2 11 19.5C15 18.2 18 14.5 18 10.5V5.5L11 2Z" stroke="#4ade80" strokeWidth="1.5" strokeLinejoin="round"/>
                  <path d="M8 11L10 13L14 9" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              label: "Fully Licensed",
              sub: "State of Delaware",
            },
            {
              icon: (
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <rect x="3" y="6" width="16" height="12" rx="2" stroke="#4ade80" strokeWidth="1.5"/>
                  <path d="M7 6V5C7 3.9 7.9 3 9 3H13C14.1 3 15 3.9 15 5V6" stroke="#4ade80" strokeWidth="1.5"/>
                  <path d="M11 11V14M9.5 12.5H12.5" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              ),
              label: "Fully Insured",
              sub: "General & Liability",
            },
            {
              icon: (
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <circle cx="11" cy="11" r="8" stroke="#4ade80" strokeWidth="1.5"/>
                  <path d="M11 7C9.3 7 8 8.3 8 10C8 12.5 11 15 11 15C11 15 14 12.5 14 10C14 8.3 12.7 7 11 7Z" stroke="#4ade80" strokeWidth="1.5" strokeLinejoin="round"/>
                  <circle cx="11" cy="10" r="1.2" fill="#4ade80"/>
                </svg>
              ),
              label: "Eco-Certified",
              sub: "Best Mgmt. Practices",
            },
            {
              icon: (
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <path d="M11 3C11 3 5 7 5 12C5 15.3 7.7 18 11 18C14.3 18 17 15.3 17 12C17 7 11 3 11 3Z" stroke="#4ade80" strokeWidth="1.5" strokeLinejoin="round"/>
                  <path d="M11 18C11 18 11 12 16 9" stroke="#4ade80" strokeWidth="1.3" strokeLinecap="round"/>
                </svg>
              ),
              label: "Environmentally Driven",
              sub: "Sustainable Practices",
            },
          ].map((badge) => (
            <div
              key={badge.label}
              className="flex-1 flex flex-col items-center justify-center gap-1.5 py-4 px-3 text-center group transition-colors duration-200"
              style={{ borderColor: "#ffffff10" }}
            >
              <div className="opacity-80 group-hover:opacity-100 transition-opacity">
                {badge.icon}
              </div>
              <p className="text-white/90 text-xs font-semibold leading-tight" style={{ fontFamily: DM }}>
                {badge.label}
              </p>
              <p className="text-white/35 text-[10px] leading-tight" style={{ fontFamily: DM }}>
                {badge.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
 
// ---------------------------------------------------------------------------
// Final CTA
// ---------------------------------------------------------------------------
 
function ServicesCTA() {
  const { ref, inView } = useInView(0.1);
  return (
    <section ref={ref} className="relative py-24 overflow-hidden" style={{ background: BG_DEEP, borderTop: `1px solid ${BORDER}` }}>
      {/* Floating leaves */}
      {[
        { top: "-15%", left: "-8%",  size: 380, delay: "0s"   },
        { top: "40%",  right: "-6%", size: 300, delay: "2s"   },
      ].map((leaf, i) => (
        <div key={i} className="absolute pointer-events-none" style={{
          top: leaf.top, left: (leaf as any).left, right: (leaf as any).right,
          width: leaf.size, height: leaf.size,
          animation: `floatLeaf 9s ease-in-out ${leaf.delay} infinite`,
        }}>
          <svg viewBox="0 0 200 200" fill="none">
            <path d="M100 10C100 10 20 55 20 110C20 155 56 190 100 190C144 190 180 155 180 110C180 55 100 10 100 10Z" fill="#4ade80" opacity="1" />
            <path d="M100 190C100 190 100 120 155 90" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.25" />
          </svg>
        </div>
      ))}
 
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div style={anim(inView, 0)}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] mb-6"
            style={{ background: "rgba(74,222,128,0.08)", border: "1px solid rgba(74,222,128,0.2)", color: GREEN, fontFamily: DM }}>
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" style={{ animation: "pulse 2s ease infinite" }} />
            Ready to Get Started?
          </span>
        </div>
        <div style={anim(inView, 0.1)}>
          <h2 className="leading-[1.05] tracking-tight mb-5" style={{ fontFamily: PF, fontSize: "clamp(2.2rem, 5vw, 3.8rem)", color: WHITE }}>
            Not Sure Which Service <em style={{ color: GREEN, fontStyle: "italic" }}>You Need?</em>
          </h2>
        </div>
        <div style={anim(inView, 0.2)}>
          <p className="text-base leading-relaxed max-w-xl mx-auto mb-10" style={{ fontFamily: DM, color: DIM }}>
            We'll assess your site and recommend the right approach — no obligation.
            A free consultation starts with a conversation about your land and your goals.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4" style={anim(inView, 0.3)}>
          <a href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-white font-bold text-sm transition-all duration-200 hover:-translate-y-1"
            style={{ background: "linear-gradient(135deg, #15803d, #16a34a)", fontFamily: DM, boxShadow: "0 8px 28px rgba(21,128,61,0.4)" }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <rect x="2" y="4" width="14" height="10" rx="2" stroke="white" strokeWidth="1.4" />
              <path d="M2 7l7 4 7-4" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            Schedule a Free Consultation
          </a>
          <a href="tel:3022301265"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-semibold text-sm transition-all duration-200 hover:-translate-y-1 hover:bg-white/[0.08]"
            style={{ color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.15)", fontFamily: DM }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M13.5 10.5c-.8-.8-2-.8-2.8 0l-.7.7C8.5 10 6 7.5 4.8 6l.7-.7c.8-.8.8-2 0-2.8L4.2 1.2C3.4.4 2.2.4 1.4 1.2L.8 1.8C-.4 3 .1 6.2 3.5 9.5S13 16.4 14.2 15.2l.6-.6c.8-.8.8-2 0-2.8l-1.3-1.3z"
                stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            (302) 230-1265
          </a>
        </div>
      </div>
    </section>
  );
}
 
// ---------------------------------------------------------------------------
// Page export
// ---------------------------------------------------------------------------
 
export default function ServicesPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=DM+Sans:wght@300;400;500;600;700;800&display=swap');
        @keyframes floatLeaf {
          0%,100% { transform: translateY(0) rotate(0deg); opacity: 0.05; }
          50%      { transform: translateY(-20px) rotate(6deg); opacity: 0.09; }
        }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }
      `}</style>
 
      <main style={{ background: BG }} className="overflow-hidden">
        <Navbar  />
        <ServicesHero />

        {services.map((service, i) => (
          <div key={service.id} id={service.id}>
            <ServiceSection service={service} flipped={i % 2 !== 0} />
          </div>
        ))}

        <ServicesCTA />
        <Footer />
      </main>
    </>
  );
}
 