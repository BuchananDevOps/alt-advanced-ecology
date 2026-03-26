"use client";
 
import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
 
// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
 
interface Credential {
  label: string;
}
 
// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
 
const credentials: Credential[] = [
  { label: "Certified Construction Reviewer (CCR)" },
  { label: "Delaware Gold Card Holder" },
  { label: "Licensed Pesticide Applicator — Delaware Dept. of Agriculture" },
  { label: "B.S. Forest Resource Management — West Virginia University" },
  { label: "Ducks Unlimited — WV Chairman of the Year, 2015" },
];
 
const galleryImages = [
  { src: "/general/riprap-built-to-last.png",             alt: "Riprap built to last" },
  { src: "/general/scheduled-pond-maintenace-mowing.png", alt: "Scheduled pond maintenance" },
  { src: "/general/vegetation-1.png",                     alt: "Vegetation management" },
  { src: "/general/stormwater-outlet-installation.png",   alt: "Stormwater outlet installation" },
];
 
// ---------------------------------------------------------------------------
// Design tokens
// ---------------------------------------------------------------------------
 
const BG      = "#111211";
const BG_DARK = "#0f1f13";
const BG_CARD = "#131f16";
const GREEN   = "#4ade80";
const BORDER  = "rgba(255,255,255,0.07)";
const DIM     = "rgba(255,255,255,0.4)";
const DIM_LO  = "rgba(255,255,255,0.2)";
const WHITE   = "#f5f5f0";
 
// ---------------------------------------------------------------------------
// Shared helpers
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
 
function animStyle(inView: boolean, delay = 0): React.CSSProperties {
  return {
    opacity: inView ? 1 : 0,
    transform: inView ? "translateY(0)" : "translateY(28px)",
    transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
  };
}
 
const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[11px] font-bold uppercase tracking-[0.22em] mb-3"
    style={{ color: GREEN, fontFamily: "'DM Sans', sans-serif" }}>
    — {children}
  </p>
);
 
const Heading = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-extrabold uppercase leading-none mb-6"
    style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", letterSpacing: "-0.025em", color: WHITE }}>
    {children}
  </h2>
);
 
const Body = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <p className={`text-sm leading-relaxed ${className}`}
    style={{ fontFamily: "'DM Sans', sans-serif", color: DIM }}>
    {children}
  </p>
);
 
const Divider = () => (
  <div className="my-0" style={{ borderTop: `1px solid ${BORDER}` }} />
);
 
// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------
 
function AboutHero() {
  const { ref, inView } = useInView(0.05);
  return (
    <section ref={ref} className="relative pt-36 pb-24 overflow-hidden" style={{ background: BG }}>
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(21,128,61,0.1) 0%, transparent 70%)" }} />
 
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div style={animStyle(inView, 0)}>
          <Eyebrow>About Us</Eyebrow>
        </div>
        <div style={animStyle(inView, 0.1)}>
          <h1 className="leading-[1.05] tracking-tight mb-6"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(2.8rem, 6.5vw, 5rem)", color: WHITE }}>
            Helping Landowners Restore{" "}
            <em style={{ color: GREEN, fontStyle: "italic" }}>Nature</em> with Purpose.
          </h1>
        </div>
        <div style={animStyle(inView, 0.2)}>
          <p className="text-base leading-relaxed max-w-2xl"
            style={{ fontFamily: "'DM Sans', sans-serif", color: DIM }}>
            At the core of our approach is a simple philosophy: help landowners do more with
            their land — while giving more back to the land itself.
          </p>
        </div>
      </div>
    </section>
  );
}
 
// ---------------------------------------------------------------------------
// What We Do
// ---------------------------------------------------------------------------
 
function WhatWeDo() {
  const { ref, inView } = useInView(0.05);
  return (
    <section className="relative py-20 overflow-hidden" style={{ background: BG }} ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
 
          {/* Text */}
          <div>
            <div style={animStyle(inView, 0)}>
              <Eyebrow>What We Do</Eyebrow>
              <Heading>Comprehensive <span style={{ color: GREEN }}>Ecological</span> Services</Heading>
            </div>
            <div style={animStyle(inView, 0.1)}>
              <Body className="mb-5">
                At Advanced Ecology LLC, we provide a comprehensive range of environmental and
                ecological services tailored to the needs of landowners, homeowners, developers,
                HOAs, conservation groups, and government agencies. Our mission is to support
                healthy, functional landscapes through practical, science-based solutions that
                balance ecological integrity with land-use goals.
              </Body>
              <Body>
                With 20 years of combined experience in Natural Resource, Stormwater and Coastal
                Management, we bring a deep understanding of natural systems, regulatory requirements,
                and field-tested best practices to every project. Our hands-on approach and commitment
                to measurable results deliver solutions that are as effective as they are
                environmentally sustainable.
              </Body>
            </div>
 
            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mt-10" style={animStyle(inView, 0.2)}>
              {[
                { value: "20+", label: "Years Combined Experience" },
                { value: "100+", label: "Projects Completed" },
                { value: "3", label: "Core Service Areas" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl px-4 py-5 flex flex-col gap-1"
                  style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}>
                  <span className="font-bold leading-none"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "2rem", color: GREEN }}>
                    {s.value}
                  </span>
                  <span className="text-[11px] leading-tight"
                    style={{ fontFamily: "'DM Sans', sans-serif", color: DIM_LO }}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
 
          {/* Image grid */}
          <div className="grid grid-cols-2 gap-4" style={animStyle(inView, 0.15)}>
            {galleryImages.map((img, i) => (
              <div key={img.src} className="overflow-hidden rounded-xl"
                style={{ aspectRatio: "1/1", marginTop: i % 2 !== 0 ? "-2rem" : "0", border: `1px solid ${BORDER}` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
            ))}
          </div>
 
        </div>
      </div>
    </section>
  );
}
 
// ---------------------------------------------------------------------------
// Our Approach
// ---------------------------------------------------------------------------
 
function OurApproach() {
  const { ref, inView } = useInView(0.05);
  return (
    <section className="relative py-20" style={{ background: BG_DARK }} ref={ref}>
      <div className="absolute -right-40 top-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(21,128,61,0.08) 0%, transparent 70%)" }} />
 
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl p-10 md:p-14" style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
 
            <div style={animStyle(inView, 0)}>
              <Eyebrow>Our Approach</Eyebrow>
              <Heading>Rooted in <span style={{ color: GREEN }}>Collaboration</span> &amp; Science</Heading>
              <Body className="mb-5">
                Our approach is rooted in collaboration, transparency, and ecological responsibility.
                We believe that effective land management begins with understanding the unique goals
                of each landowner, carefully balancing budget constraints, site conditions, and
                long-term sustainability.
              </Body>
              <Body>
                We take the time to walk each property, listen to your vision, and develop tailored
                strategies that reflect both your priorities and the ecological potential of the land.
                Whether you're aiming to improve habitat, restore a wetland, control invasive species,
                or comply with environmental regulations — our solutions deliver practical, lasting results.
              </Body>
            </div>
 
            <div style={animStyle(inView, 0.12)}>
              <Eyebrow>Our Commitment</Eyebrow>
              <Heading>Every Project, <span style={{ color: GREEN }}>Every Site</span></Heading>
              <Body className="mb-5">
                Our work is guided by a deep commitment to restoring and enhancing local ecosystems
                across the Delmarva Region. Every project — large or small — is approached with a
                stewardship mindset: improving soil health, supporting native wildlife, improving
                water quality, and increasing the resilience of natural landscapes.
              </Body>
              <Body>
                We combine scientific expertise, hands-on fieldwork, and the latest ecological
                management techniques to bridge the gap between environmental needs and real-world
                land use.
              </Body>
            </div>
 
          </div>
        </div>
      </div>
    </section>
  );
}
 
// ---------------------------------------------------------------------------
// Team / Founder
// ---------------------------------------------------------------------------
 
function Team() {
  const { ref, inView } = useInView(0.05);
  return (
    <section className="relative py-24 overflow-hidden" style={{ background: BG }} ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
 
        <div style={animStyle(inView, 0)} className="mb-14">
          <Eyebrow>Meet Advanced Ecology</Eyebrow>
          <Heading>Started with <span style={{ color: GREEN }}>Conservation</span> in Mind</Heading>
          <Body>Advanced Ecology bridges the gap between landowners and ecological management.</Body>
        </div>
 
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
 
          {/* Text + credentials */}
          <div style={animStyle(inView, 0.1)}>
            <Body className="mb-5">
              Advanced Ecology LLC was established in June 2020 by founder and owner Cory Cook,
              with a mission to deliver high-quality, science-based environmental services rooted
              in a deep respect for nature. Cory is a graduate of West Virginia University, where
              he earned a Bachelor of Science in Forest Resource Management. He began his career
              as a project supervisor and later as a project manager for a regional environmental
              consulting firm before pursuing his goal of starting his own company.
            </Body>
            <Body className="mb-5">
              Cory is a Certified Construction Reviewer (CCR), a Delaware Gold Card Holder, and a
              Licensed Pesticide Applicator with the Delaware Department of Agriculture — reflecting
              Advanced Ecology's commitment to industry standards, regulatory compliance, and safe,
              effective fieldwork.
            </Body>
            <Body>
              As an avid outdoorsman, conservationist, and lifelong hunter, Cory believes in
              "giving back more than you take." He formerly served as chairman of his local Ducks
              Unlimited chapter and was honored with the West Virginia Chairman of the Year Award
              in 2015.
            </Body>
 
            {/* Credentials card */}
            <div className="mt-8 rounded-xl p-6" style={{ background: BG_CARD, border: `1px solid ${BORDER}` }}>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4"
                style={{ color: DIM_LO, fontFamily: "'DM Sans', sans-serif" }}>
                Certifications &amp; Credentials
              </p>
              <ul className="flex flex-col gap-2.5">
                {credentials.map((c) => (
                  <li key={c.label} className="flex items-center gap-3 text-sm"
                    style={{ fontFamily: "'DM Sans', sans-serif", color: DIM }}>
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: GREEN }} />
                    {c.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
 
          {/* Image */}
          <div style={animStyle(inView, 0.15)}>
            <div className="rounded-2xl overflow-hidden" style={{ aspectRatio: "3/2", border: `1px solid ${BORDER}` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/general/ae-equipment.jpg" alt="Advanced Ecology team and equipment"
                className="w-full h-full object-cover" />
            </div>
          </div>
 
        </div>
      </div>
    </section>
  );
}
 
// ---------------------------------------------------------------------------
// Why Choose Us
// ---------------------------------------------------------------------------
 
const whyItems = [
  {
    number: "01",
    title: "20 Years of Field Experience",
    body: "Two decades of combined expertise in natural resource management, stormwater, and coastal ecosystems means we've seen — and solved — the full spectrum of land management challenges across the Mid-Atlantic region.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="9" stroke="#4ade80" strokeWidth="1.4" />
        <path d="M11 6v5.5l3.5 2" stroke="#4ade80" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Ecology-First Approach",
    body: "Every decision we make is filtered through an ecological lens. We don't just fix symptoms — we restore the underlying health of your land so results are sustainable for years to come.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 2C11 2 4 7.5 4 13C4 16.3 7.1 19 11 19C14.9 19 18 16.3 18 13C18 7.5 11 2 11 2Z"
          stroke="#4ade80" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M11 19C11 19 11 13 16 10" stroke="#4ade80" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Regulatory Compliance Expertise",
    body: "Navigating local, state, and federal environmental regulations is complex. As a Certified Construction Reviewer and licensed applicator, we handle compliance so you don't have to worry about it.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 2L4 5.5V11C4 15.1 7 18.8 11 20C15 18.8 18 15.1 18 11V5.5L11 2Z"
          stroke="#4ade80" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M8 11l2.5 2.5L14.5 8" stroke="#4ade80" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Tailored to Every Site",
    body: "No two properties are the same. We walk every site, listen to your goals, and develop a strategy built around your land's specific ecology, constraints, and long-term potential — not a template.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="#4ade80" strokeWidth="1.4" />
        <rect x="12" y="3" width="7" height="7" rx="1.5" stroke="#4ade80" strokeWidth="1.4" />
        <rect x="3" y="12" width="7" height="7" rx="1.5" stroke="#4ade80" strokeWidth="1.4" />
        <rect x="12" y="12" width="7" height="7" rx="1.5" stroke="#4ade80" strokeWidth="1.4" />
      </svg>
    ),
  },
];
 
function WhyChooseUs() {
  const { ref, inView } = useInView(0.05);
  return (
    <section className="relative py-24 overflow-hidden" style={{ background: BG_CARD, borderTop: `1px solid ${BORDER}` }} ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
 
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14">
          <div style={animStyle(inView, 0)}>
            <Eyebrow>Why Choose Us</Eyebrow>
            <Heading>What Sets Us <span style={{ color: GREEN }}>Apart.</span></Heading>
          </div>
          <p className="text-sm max-w-xs sm:text-right mb-6" style={{ fontFamily: "'DM Sans', sans-serif", color: DIM, ...animStyle(inView, 0.1) }}>
            Trusted by landowners, municipalities, and HOAs across Delaware and the Mid-Atlantic.
          </p>
        </div>
 
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {whyItems.map((item, i) => (
            <div
              key={item.number}
              className="group flex items-start gap-5 p-6 rounded-xl transition-all duration-300 hover:bg-white/[0.02]"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: `1px solid ${BORDER}`,
                ...animStyle(inView, 0.1 + i * 0.08),
              }}
            >
              {/* Icon */}
              <div className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(74,222,128,0.07)", border: "1px solid rgba(74,222,128,0.15)" }}>
                {item.icon}
              </div>
              <div>
                {/* Ghost number */}
                <span className="text-[10px] font-bold uppercase tracking-widest block mb-1.5"
                  style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(74,222,128,0.35)" }}>
                  {item.number}
                </span>
                <h3 className="font-bold text-sm uppercase tracking-tight mb-2 group-hover:text-green-400 transition-colors duration-200"
                  style={{ fontFamily: "'DM Sans', sans-serif", color: WHITE, letterSpacing: "-0.01em" }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif", color: DIM }}>
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
 
// ---------------------------------------------------------------------------
// Our Process
// ---------------------------------------------------------------------------
 
const processSteps = [
  {
    number: "01",
    title: "Site Visit",
    subtitle: "We come to you",
    body: "Every engagement starts with a thorough on-site assessment. We walk the property, document conditions, identify challenges, and listen carefully to your goals before recommending anything.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="10" r="3.5" stroke="#4ade80" strokeWidth="1.4" />
        <path d="M12 2C8.1 2 5 5.1 5 9C5 14 12 22 12 22C12 22 19 14 19 9C19 5.1 15.9 2 12 2Z"
          stroke="#4ade80" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Custom Plan",
    subtitle: "Built around your land",
    body: "We develop a tailored strategy that balances your ecological goals, regulatory requirements, site conditions, and budget — presented clearly before any work begins.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="3" width="16" height="18" rx="2" stroke="#4ade80" strokeWidth="1.4" />
        <path d="M8 8h8M8 12h8M8 16h5" stroke="#4ade80" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Execute",
    subtitle: "Expert fieldwork",
    body: "Our experienced crew gets to work — using the right combination of mechanical, chemical, and ecological techniques to deliver measurable results safely and efficiently.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M14.5 2.5l7 7L9 22H2v-7L14.5 2.5Z" stroke="#4ade80" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M12 5l7 7" stroke="#4ade80" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Maintain",
    subtitle: "Long-term stewardship",
    body: "Restoration is an ongoing commitment. We offer long-term maintenance plans to protect your investment, adapt to seasonal changes, and ensure your land continues to thrive.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"
          stroke="#4ade80" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
];
 
function OurProcess() {
  const { ref, inView } = useInView(0.05);
  return (
    <section className="relative py-24 overflow-hidden" style={{ background: BG, borderTop: `1px solid ${BORDER}` }} ref={ref}>
 
      {/* Faint connecting line behind the steps */}
      <div className="absolute top-[50%] left-0 right-0 h-px pointer-events-none hidden lg:block"
        style={{ background: "linear-gradient(90deg, transparent, rgba(74,222,128,0.08) 20%, rgba(74,222,128,0.08) 80%, transparent)" }} />
 
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div style={animStyle(inView, 0)}>
            <Eyebrow>How It Works</Eyebrow>
          </div>
          <div style={animStyle(inView, 0.1)}>
            <Heading>Our <span style={{ color: GREEN }}>Process.</span></Heading>
          </div>
          <p className="text-sm leading-relaxed max-w-xl mx-auto" style={{ fontFamily: "'DM Sans', sans-serif", color: DIM, ...animStyle(inView, 0.15) }}>
            From first contact to long-term stewardship — a clear, collaborative process designed around your land and your goals.
          </p>
        </div>
 
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {processSteps.map((step, i) => (
            <div
              key={step.number}
              className="relative flex flex-col gap-5 p-6 rounded-2xl"
              style={{
                background: BG_CARD,
                border: `1px solid ${BORDER}`,
                ...animStyle(inView, 0.1 + i * 0.1),
              }}
            >
              {/* Step number — large ghost */}
              <div className="absolute top-4 right-5 text-[3.5rem] font-bold leading-none select-none pointer-events-none"
                style={{ fontFamily: "'Playfair Display', serif", color: "rgba(74,222,128,0.06)" }}>
                {step.number}
              </div>
 
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(74,222,128,0.07)", border: "1px solid rgba(74,222,128,0.15)" }}>
                {step.icon}
              </div>
 
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest mb-1"
                  style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(74,222,128,0.5)" }}>
                  Step {step.number}
                </p>
                <h3 className="font-extrabold uppercase text-base mb-0.5" style={{ fontFamily: "'DM Sans', sans-serif", color: WHITE, letterSpacing: "-0.01em" }}>
                  {step.title}
                </h3>
                <p className="text-xs font-semibold mb-3" style={{ fontFamily: "'DM Sans', sans-serif", color: GREEN }}>
                  {step.subtitle}
                </p>
                <p className="text-sm leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif", color: DIM }}>
                  {step.body}
                </p>
              </div>
 
              {/* Arrow connector — hidden on last */}
              {i < processSteps.length - 1 && (
                <div className="absolute -right-3 top-1/2 -translate-y-1/2 z-10 hidden lg:flex w-6 h-6 items-center justify-center rounded-full"
                  style={{ background: BG, border: `1px solid ${BORDER}` }}>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5h6M6 3l2 2-2 2" stroke="rgba(74,222,128,0.4)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
 
// ---------------------------------------------------------------------------
// Field Work Gallery
// ---------------------------------------------------------------------------
 
const galleryItems = [
  { src: "/general/service-1.jpg", alt: "Wetland restoration project", span: "col-span-2" },
  { src: "/general/service-2.jpg", alt: "Stormwater basin maintenance", span: "col-span-1" },
  { src: "/general/service-3.jpg", alt: "Native meadow planting", span: "col-span-1" },
  { src: "/general/service-4.jpg", alt: "Pond shoreline stabilisation", span: "col-span-1" },
  { src: "/general/service-5.jpg", alt: "Invasive species removal", span: "col-span-1" },
  { src: "/general/service-6.jpg", alt: "Erosion control installation", span: "col-span-2" },
];
 
function FieldGallery() {
  const { ref, inView } = useInView(0.05);
  return (
    <section className="relative py-24 overflow-hidden" style={{ background: BG_CARD, borderTop: `1px solid ${BORDER}` }} ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
 
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div style={animStyle(inView, 0)}>
            <Eyebrow>Field Work</Eyebrow>
            <Heading>Our Work in <span style={{ color: GREEN }}>the Field.</span></Heading>
          </div>
          <p className="text-sm max-w-xs sm:text-right mb-6" style={{ fontFamily: "'DM Sans', sans-serif", color: DIM, ...animStyle(inView, 0.1) }}>
            A snapshot of completed projects across Delaware and the Mid-Atlantic region.
          </p>
        </div>
 
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {galleryItems.map((img, i) => (
            <div
              key={img.src}
              className={`relative group rounded-xl overflow-hidden ${img.span}`}
              style={{
                aspectRatio: img.span === "col-span-2" ? "16/7" : "4/3",
                border: `1px solid ${BORDER}`,
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0) scale(1)" : "translateY(20px) scale(0.97)",
                transition: `opacity 0.55s ease ${0.05 + i * 0.07}s, transform 0.55s ease ${0.05 + i * 0.07}s`,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt={img.alt} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "rgba(0,0,0,0.35)" }} />
              <div className="absolute bottom-0 left-0 right-0 px-4 pb-4 pt-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)" }}>
                <p className="text-white text-xs font-medium" style={{ fontFamily: "'DM Sans', sans-serif" }}>{img.alt}</p>
              </div>
            </div>
          ))}
        </div>
 
        {/* CTA */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-5 pt-10"
          style={{ borderTop: `1px solid ${BORDER}`, ...animStyle(inView, 0.5) }}>
          <p className="text-sm" style={{ fontFamily: "'DM Sans', sans-serif", color: DIM }}>
            Ready to start your project?
          </p>
          <a href="/contact"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-sm text-white text-[11px] font-bold uppercase tracking-widest transition-all duration-200 hover:-translate-y-0.5"
            style={{ background: "#15803d", fontFamily: "'DM Sans', sans-serif", boxShadow: "0 4px 20px rgba(21,128,61,0.3)" }}>
            Schedule a Consultation
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 6.5h9M7 3.5l3 3-3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
 
// ---------------------------------------------------------------------------
// Page export
// ---------------------------------------------------------------------------
 
export default function AboutPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=DM+Sans:wght@300;400;500;600;700;800&display=swap');
      `}</style>
      <main style={{ background: BG }} className="overflow-hidden">
        <Navbar />
        <AboutHero />
        <WhatWeDo />
        <OurApproach />
        <Team />
        <WhyChooseUs />
        <OurProcess />
        <FieldGallery />
       <Footer />
      </main>
    </>
  );
}
 