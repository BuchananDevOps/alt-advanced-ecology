"use client";
 
import { useEffect, useRef, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const dm= "'DM Sans', sans-serif";
const playfair = "'Playfair Display', Georgia, serif";
const bg = "#111211";
const bgCard = "#161b17";
const border = "rgba(255,255,255,0.07)";
const muted = "rgba(255,255,255,0.4)";
const faint = "rgba(255,255,255,0.22)";
 
function useInView(threshold = 0.1) {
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
 
const anim = (inView: boolean, delay = 0) => ({
  opacity: inView ? 1 : 0,
  transform: inView ? "translateY(0)" : "translateY(22px)",
  transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
});
 
const services = [
  {
    title: "County Compliance Repairs",
    image: "/services/stormwater-pond-maintenance/county-compliance-repairs.png",
    body: "We perform assessment and corrective action for all compliance-related items — from maintenance, management, and repair of deficiencies listed for adherence to local stormwater regulatory requirements. We work directly with the government agency and our client to assure compliance with any listed deficiencies.",
  },
  {
    title: "Riprap Repair",
    image: "/services/stormwater-pond-maintenance/riprap-repair.jpg",
    body: "Restoration of rock-lined channels, structures, and shorelines to prevent erosion, reduce nutrient loading, and protect infrastructure. Our experienced team ensures proper installation and long-lasting results.",
  },
  {
    title: "Woody Stem Removal",
    image: "/services/stormwater-pond-maintenance/woody-stem-removal.jpg",
    body: "Elimination of invasive or nuisance woody stems throughout the riparian buffer. Woody stem growth impacts erosion, stormwater structure integrity, BMP functionality, safety, and aesthetic appeal. We perform removal fast and clean with a personalized approach to meet client goals.",
  },
  {
    title: "Sediment Removal",
    image: "/services/stormwater-pond-maintenance/shoreline-stabilization.jpg",
    body: "Removal of sediment and organic buildup within stormwater structures. Often involved in routine maintenance or county inspections, we take a professional approach to restore your structure to a compliant and fully functional capacity.",
  },
  {
    title: "Aquatic Weed Management",
    image: "/services/vegetation-management/coastline-management.jpg",
    body: "Aquatic weeds come in a variety of forms, including submerged, emergent, and floating species. Due to the many varieties of aquatic weeds and the management behind each, it's important to have an experienced and professional team to assist with managing your aquatic landscape.",
  },
  {
    title: "Algae Control & Prevention",
    image: "/services/stormwater-pond-maintenance/algae-control-and-prevention.jpg",
    body: "We use an integrated approach of proactive and reactive methods and technologies to manage your waterbody. Each system receives a unique and detailed approach to reach your water quality goals, with accurate and timely assessments throughout the process.",
  },
  {
    title: "Water Quality Testing & Restoration",
    image: "/services/stormwater-pond-maintenance/water-quality-testing-and-restoration.jpg",
    body: "Water quality monitoring, testing, and restoration are the backbone of any long-term integrated lake or pond management program. Understanding and quantifying this information, combined with the knowledge to implement a balanced program, is the key to long-term success.",
  },
  {
    title: "Waterbody Aeration",
    image: "/services/stormwater-pond-maintenance/waterbody-aeration.jpg",
    body: "Aeration provides numerous benefits to your waterbody — increasing health through biological processes and improving aesthetics immediately. We perform aeration installation, maintenance, and repair.",
  },
  {
    title: "Pond Mowing",
    image: "/services/stormwater-pond-maintenance/pond-mowing.jpg",
    body: "Routine vegetation control around pond perimeters to maintain accessibility, visibility, and regulatory compliance. Keeping your pond edge tidy, safe, and inspection-ready year round.",
  },
];
 
const faqs = [
  { q: "What types of stormwater systems do you maintain?", a: "We maintain a wide range of stormwater systems including ponds, bioretention areas, swales, and other green infrastructure. Our services are tailored to meet the specific needs of each system." },
  { q: "How do you ensure compliance with local regulations?", a: "We stay up-to-date with local, state, and federal stormwater regulations. Our team conducts regular inspections and maintenance to ensure all systems meet compliance standards." },
  { q: "Can you handle emergency repairs?", a: "Yes, we offer emergency repair services for stormwater systems. Our team is available to respond quickly to urgent issues, ensuring minimal disruption and continued regulatory compliance." },
  { q: "Do you provide services for both public and private properties?", a: "Absolutely. We work with municipalities, HOAs, commercial properties, and private landowners to maintain stormwater systems across various settings." },
  { q: "What is the process for scheduling maintenance?", a: "Simply contact us through our website or give us a call. We will assess your needs and set up a maintenance plan that fits your schedule and requirements." },
];
 
const FaqAccordion = ({ items }: { items: { q: string; a: string }[] }) => {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div style={{ borderTop: `1px solid ${border}` }}>
      {items.map((item, i) => (
        <div key={i} style={{ borderBottom: `1px solid ${border}` }}>
          <button className="w-full flex items-center justify-between py-4 text-left gap-4 group" onClick={() => setOpen(open === i ? null : i)}>
            <span className="text-sm font-semibold transition-colors duration-200 group-hover:text-green-400" style={{ fontFamily: dm, color: open === i ? "#4ade80" : "rgba(255,255,255,0.75)" }}>{item.q}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0 transition-transform duration-300" style={{ transform: open === i ? "rotate(45deg)" : "rotate(0deg)", color: open === i ? "#4ade80" : faint }}>
              <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <div style={{ maxHeight: open === i ? 300 : 0, overflow: "hidden", transition: "max-height 0.35s ease" }}>
            <p className="pb-4 text-sm leading-relaxed" style={{ fontFamily: dm, color: muted }}>{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
 
const ServiceRow = ({ service, index, inView }: { service: typeof services[0]; index: number; inView: boolean }) => {
  const even = index % 2 === 0;
  return (
    <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-12 ${index > 0 ? "border-t" : ""}`} style={{ borderColor: border, ...anim(inView, index * 0.06) }}>
      <div className={even ? "lg:order-1" : "lg:order-2"}>
        <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${border}`, aspectRatio: "16/9" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={service.image} alt={service.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
        </div>
      </div>
      <div className={even ? "lg:order-2" : "lg:order-1"}>
        <h3 className="text-lg font-extrabold uppercase mb-3" style={{ fontFamily: dm, color: "#f0f0eb", letterSpacing: "-0.01em" }}>{service.title}</h3>
        <p className="text-sm leading-relaxed" style={{ fontFamily: dm, color: muted }}>{service.body}</p>
      </div>
    </div>
  );
};
 
const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Stormwater & Pond Maintenance",
  description: "Professional stormwater and pond maintenance including compliance repairs, riprap installation, sediment removal, algae control, water quality testing, aeration, and pond mowing in Delaware.",
  provider: {
    "@type": "LocalBusiness",
    name: "Advanced Ecology LLC",
    telephone: "(302) 230-1265",
    address: { "@type": "PostalAddress", streetAddress: "1670 Porter Rd Unit B3", addressLocality: "Bear", addressRegion: "DE", postalCode: "19701", addressCountry: "US" },
  },
  areaServed: { "@type": "State", name: "Delaware" },
  serviceType: "Stormwater Management",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Stormwater Services",
    itemListElement: services.map((s, i) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.body }, position: i + 1 })),
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function StormwaterPage() {
  const heroRef = useInView(0.05);
  const servicesRef = useInView(0.05);
  const faqRef = useInView(0.05);
 
  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=DM+Sans:wght@400;500;600;700;800&display=swap');`}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <main style={{ background: bg }}>
        <Navbar />

        {/* Hero */}
        <section className="relative pt-32 pb-16 overflow-hidden" style={{ background: bg }}>
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundSize: "128px" }} />
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={heroRef.ref}>
            <div style={anim(heroRef.inView, 0)}>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] mb-4 flex items-center gap-2" style={{ color: "#4ade80", fontFamily: dm }}>
                <a href="/services" style={{ color: faint }} className="hover:text-green-400 transition-colors">Services</a>
                <span style={{ color: faint }}>›</span>
                <span>Stormwater &amp; Pond Maintenance</span>
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div style={anim(heroRef.inView, 0.1)}>
                  <h1 className="leading-[1.05] tracking-tight mb-5" style={{ fontFamily: playfair, fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)", color: "#f5f5f0" }}>
                    Stormwater &amp; Pond <em style={{ color: "#4ade80", fontStyle: "italic" }}>Maintenance</em>
                  </h1>
                </div>
                <div style={anim(heroRef.inView, 0.2)}>
                  <p className="text-base leading-relaxed mb-8" style={{ fontFamily: dm, color: muted }}>
                    We offer a full suite of Stormwater and Pond Maintenance services to ensure the long-term performance, compliance, and visual appeal of your stormwater infrastructure. Our team combines technical expertise with state and federal Best Management Practices (BMPs) to restore and maintain healthy, functioning water systems.
                  </p>
                  <p className="text-sm leading-relaxed mb-8" style={{ fontFamily: dm, color: faint }}>
                    We work with municipalities, HOAs, commercial properties, and private landowners to keep stormwater systems compliant, attractive, and functioning as intended.
                  </p>
                </div>
                <div style={anim(heroRef.inView, 0.3)}>
                  <a href="/contact" className="inline-flex items-center gap-2.5 px-6 py-3 rounded-sm text-white text-sm font-bold uppercase tracking-widest transition-all duration-200 hover:-translate-y-0.5" style={{ background: "#15803d", fontFamily: dm, boxShadow: "0 4px 20px rgba(21,128,61,0.3)" }}>
                    Get Started
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 6.5h9M7 3.5l3 3-3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </a>
                </div>
              </div>
              <div style={anim(heroRef.inView, 0.2)}>
                <div className="rounded-2xl overflow-hidden" style={{ border: `1px solid ${border}`, aspectRatio: "16/9" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/steps-cta/build-management-lg.png" alt="Stormwater Maintenance" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>
 
        {/* Service details */}
        <section className="py-16" style={{ background: bgCard, borderTop: `1px solid ${border}` }}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={servicesRef.ref}>
            <div style={anim(servicesRef.inView, 0)}>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] mb-2" style={{ color: "#4ade80", fontFamily: dm }}>— What's Included</p>
              <h2 className="font-extrabold uppercase leading-none mb-10" style={{ fontFamily: dm, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", letterSpacing: "-0.02em", color: "#f5f5f0" }}>
                Our <span style={{ color: "#4ade80" }}>Services</span>
              </h2>
            </div>
            {services.map((s, i) => <ServiceRow key={s.title} service={s} index={i} inView={servicesRef.inView} />)}
          </div>
        </section>
 
        {/* FAQ + Testimonial */}
        <section className="py-20" style={{ background: bg, borderTop: `1px solid ${border}` }}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={faqRef.ref}>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-14">
              <div style={anim(faqRef.inView, 0)}>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] mb-2" style={{ color: "#4ade80", fontFamily: dm }}>— FAQ</p>
                <h2 className="font-extrabold uppercase leading-none mb-8" style={{ fontFamily: dm, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", letterSpacing: "-0.02em", color: "#f5f5f0" }}>
                  Your Questions <span style={{ color: "#4ade80" }}>Answered.</span>
                </h2>
                <FaqAccordion items={faqs} />
              </div>
              <div style={anim(faqRef.inView, 0.15)}>
                <div className="relative rounded-2xl overflow-hidden min-h-[340px]" style={{ border: `1px solid ${border}` }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/testimonials/testimonial-1.png" alt="Testimonial" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)" }} />
                  <figure className="absolute bottom-0 left-0 right-0 p-7">
                    <blockquote><p className="text-base leading-relaxed text-white mb-5" style={{ fontFamily: playfair, fontStyle: "italic" }}>"Their team transformed a natural low spot on our property by improving drainage, stabilizing the area, and planting native vegetation."</p></blockquote>
                    <figcaption className="pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.15)" }}>
                      <p className="text-xs font-bold text-white mb-0.5" style={{ fontFamily: dm }}>Melissa G., Homeowner</p>
                      <p className="text-xs" style={{ color: "#4ade80", fontFamily: dm }}>New Castle County, DE — Stormwater Management</p>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
            <div className="mt-14 pt-10 flex flex-col sm:flex-row items-center justify-between gap-5" style={{ borderTop: `1px solid ${border}` }}>
              <div>
                <p className="text-base font-semibold mb-1" style={{ fontFamily: dm, color: "#f5f5f0" }}>Keep your stormwater systems compliant, attractive, and functioning —</p>
                <p className="text-sm" style={{ fontFamily: dm, color: muted }}>we work with municipalities, HOAs, commercial properties, and private landowners across the Mid-Atlantic region.</p>
              </div>
              <a href="/contact" className="flex-shrink-0 inline-flex items-center gap-2.5 px-6 py-3 rounded-sm text-white text-[11px] font-bold uppercase tracking-widest transition-all duration-200 hover:-translate-y-0.5" style={{ background: "#15803d", fontFamily: dm, boxShadow: "0 4px 20px rgba(21,128,61,0.25)" }}>
                Schedule a Consultation
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 6.5h9M7 3.5l3 3-3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}