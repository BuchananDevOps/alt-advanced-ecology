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
    title: "Invasive Species Control",
    image: "/services/vegetation-management/invasive-species-control.jpg",
    body: "Utilizing both chemical and mechanical methods to control a variety of invasives and nuisance vegetation within aquatic, terrestrial, and woodland habitats. Personalized treatment plans are created based on vegetation density, species, seasonality, and life cycle stage. Common species include Bamboo, Phragmites, Hydrilla, Japanese Honeysuckle, and Multi-Floral Rose.",
  },
  {
    title: "Targeted Herbicide Application",
    image: "/services/vegetation-management/targeted-herbicide-application.jpg",
    body: "We use an integrated herbicidal application approach on specific targeted species of plants. This approach removes low ecological value species, invasive or nuisance species, or species that host other invasive plants or animals. We aim to add value, biodiversity, and positive ecological impact while remaining safe and precise in our application method.",
  },
  {
    title: "Mowing & Brush Hogging",
    image: "/services/vegetation-management/mowing-bush-hogging.jpg",
    body: "Routine vegetation control within desired areas to maintain accessibility, visibility, regulatory compliance, seasonal reseeding of natives, and other beneficial species. Our mowing efforts focus on meadows, open spaces, stormwater facilities, and riparian buffers.",
  },
  {
    title: "View-Shed Management",
    image: "/services/vegetation-management/view-shed-management.jpg",
    body: "We perform selective clearing and pruning to preserve or enhance scenic views, improve property value, and support land-use goals. Methods include herbicidal treatment, clear cutting, stump removal, and woody stem removal. Additional plants, shrubs, or trees can be installed to increase aesthetic appeal depending on the area and client goals.",
  },
];
 
const faqs = [
  { q: "What types of vegetation do you manage?", a: "We manage a wide range of vegetation types, including invasive species, overgrown areas, aquatic plants, and shoreline vegetation. Our services are tailored to the specific needs of each site." },
  { q: "How do you ensure environmental safety during herbicide application?", a: "We use targeted herbicide application techniques that minimize impact on non-target species and the surrounding environment. Our team follows all safety protocols and regulations." },
  { q: "Can you help with shoreline vegetation management?", a: "Yes, we specialize in coastline management, including phragmites control and other shoreline invaders to maintain healthy ecosystems." },
  { q: "Do you create customized treatment plans?", a: "Absolutely. Every treatment plan is personalized based on vegetation density, species identification, seasonality, and life cycle stage to ensure the most effective and realistic results for your property." },
  { q: "How long does vegetation management take to show results?", a: "Results vary depending on the species and extent of invasion, but most clients see significant improvement within one growing season. We provide regular assessments and adjust our approach as needed." },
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
    <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-12 ${index > 0 ? "border-t" : ""}`} style={{ borderColor: border, ...anim(inView, index * 0.08) }}>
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
  name: "Vegetation Management",
  description: "Expert vegetation management including invasive species control, targeted herbicide application, mowing, brush hogging, and view-shed management in Delaware.",
  provider: {
    "@type": "LocalBusiness",
    name: "Advanced Ecology LLC",
    telephone: "(302) 230-1265",
    address: { "@type": "PostalAddress", streetAddress: "1670 Porter Rd Unit B3", addressLocality: "Bear", addressRegion: "DE", postalCode: "19701", addressCountry: "US" },
  },
  areaServed: { "@type": "State", name: "Delaware" },
  serviceType: "Vegetation Management",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Vegetation Services",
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

export default function VegetationPage() {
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
                <span>Vegetation Management</span>
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div style={anim(heroRef.inView, 0.1)}>
                  <h1 className="leading-[1.05] tracking-tight mb-5" style={{ fontFamily: playfair, fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)", color: "#f5f5f0" }}>
                    Vegetation <em style={{ color: "#4ade80", fontStyle: "italic" }}>Management</em>
                  </h1>
                </div>
                <div style={anim(heroRef.inView, 0.2)}>
                  <p className="text-base leading-relaxed mb-4" style={{ fontFamily: dm, color: muted }}>
                    Our comprehensive Vegetation Management services are designed to promote healthy ecosystems, enhance landscapes, and control unwanted or invasive plant growth. We utilize industry-best practices and environmentally responsible techniques to meet the unique needs of each site.
                  </p>
                  <p className="text-sm leading-relaxed mb-8" style={{ fontFamily: dm, color: faint }}>
                    We tailor our approach to fit the ecological, aesthetic, and functional goals of your property or project.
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
                  <img src="/general/vegetation-management-service.jpg" alt="Vegetation Management" className="w-full h-full object-cover" />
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
                  <img src="/testimonials/testimonial-2.png" alt="Testimonial" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)" }} />
                  <figure className="absolute bottom-0 left-0 right-0 p-7">
                    <blockquote><p className="text-base leading-relaxed text-white mb-5" style={{ fontFamily: playfair, fontStyle: "italic" }}>"After just one season with their vegetation management plan, our property is healthier, safer, and easier to maintain."</p></blockquote>
                    <figcaption className="pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.15)" }}>
                      <p className="text-xs font-bold text-white mb-0.5" style={{ fontFamily: dm }}>Private Landowner</p>
                      <p className="text-xs" style={{ color: "#4ade80", fontFamily: dm }}>New Castle County — Vegetation Management</p>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
            <div className="mt-14 pt-10 flex flex-col sm:flex-row items-center justify-between gap-5" style={{ borderTop: `1px solid ${border}` }}>
              <div>
                <p className="text-base font-semibold mb-1" style={{ fontFamily: dm, color: "#f5f5f0" }}>Tailored to fit the ecological, aesthetic, and functional goals of your property —</p>
                <p className="text-sm" style={{ fontFamily: dm, color: muted }}>we bring environmentally responsible techniques and industry-best practices to every project.</p>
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
 