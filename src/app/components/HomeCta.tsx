"use client";
 
import { useEffect, useRef, useState } from "react";
 
// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
 
interface ServiceSummary {
  icon: React.ReactNode;
  label: string;
  blurb: string;
}
 
// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
 
const services: ServiceSummary[] = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2C10 2 3 7.5 3 12.5C3 15.5 6.1 18 10 18C13.9 18 17 15.5 17 12.5C17 7.5 10 2 10 2Z"
          stroke="#4ade80" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M10 18C10 18 10 12 15.5 9" stroke="#4ade80" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    label: "Natural Resource & Conservation",
    blurb: "Wetland creation, habitat restoration, riparian buffers & wildlife support.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 3C10 3 5 8 5 12C5 14.8 7.2 17 10 17C12.8 17 15 14.8 15 12C15 8 10 3 10 3Z"
          stroke="#4ade80" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M4 18C6 16.5 8 16.5 10 17.5C12 18.5 14 18.5 16 17" stroke="#4ade80" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    label: "Stormwater & Pond Maintenance",
    blurb: "BMP compliance, pond restoration, sediment control & water quality management.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 17V7" stroke="#4ade80" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M10 13C10 13 7 11 5 12" stroke="#4ade80" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M10 10C10 10 13 8 15 9" stroke="#4ade80" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M10 16C10 16 8 15 6 15.5" stroke="#4ade80" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="10" cy="5.5" r="1.8" stroke="#4ade80" strokeWidth="1.2" />
      </svg>
    ),
    label: "Vegetation Management",
    blurb: "Invasive species control, meadow planting, selective treatment & brush clearing.",
  },
];
 
// ---------------------------------------------------------------------------
// Intersection observer hook
// ---------------------------------------------------------------------------
 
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
 
// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------
 
export default function CallToAction() {
  const { ref, inView } = useInView(0.08);
 
  const anim = (delay: number) => ({
    opacity: inView ? 1 : 0,
    transform: inView ? "translateY(0)" : "translateY(28px)",
    transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
  });
 
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=DM+Sans:wght@400;500;600;700;800&display=swap');
 
        @keyframes floatLeaf {
          0%,100% { transform: translateY(0) rotate(0deg); opacity: 0.06; }
          50%      { transform: translateY(-18px) rotate(8deg); opacity: 0.10; }
        }
        @keyframes shimmerBtn {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .cta-btn {
          background: linear-gradient(270deg, #15803d, #16a34a, #15803d);
          background-size: 300% 100%;
          transition: all 0.3s ease;
        }
        .cta-btn:hover {
          background-position: 100% center;
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(21,128,61,0.45);
        }
        .cta-ghost-btn {
          transition: all 0.25s ease;
        }
        .cta-ghost-btn:hover {
          background: rgba(255,255,255,0.08);
          transform: translateY(-2px);
        }
        .service-pill:hover {
          border-color: rgba(74,222,128,0.4) !important;
          background: rgba(74,222,128,0.05) !important;
        }
      `}</style>
 
      <section
        className="relative overflow-hidden"
        style={{ background: "#0c150d" }}
        ref={ref}
      >
        {/* ── Decorative large leaf shapes ── */}
        {[
          { top: "-10%", left: "-6%",  size: 420, delay: "0s"   },
          { top: "40%",  right: "-8%", size: 340, delay: "1.5s" },
          { top: "70%",  left: "30%",  size: 200, delay: "3s"   },
        ].map((leaf, i) => (
          <div
            key={i}
            className="absolute pointer-events-none"
            style={{
              top: leaf.top, left: (leaf as any).left, right: (leaf as any).right,
              width: leaf.size, height: leaf.size,
              animation: `floatLeaf 8s ease-in-out ${leaf.delay} infinite`,
            }}
          >
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M100 10C100 10 20 55 20 110C20 155 56 190 100 190C144 190 180 155 180 110C180 55 100 10 100 10Z"
                fill="#4ade80"
                opacity="1"
              />
              <path d="M100 190C100 190 100 120 155 90" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.3" />
            </svg>
          </div>
        ))}
 
        {/* ── Top border accent ── */}
        <div className="w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(74,222,128,0.3), transparent)" }} />
 
        <div className="relative w-full px-4 sm:px-10 lg:px-20 py-28">
 
          {/* ── Eyebrow ── */}
          <div className="text-center mb-6" style={anim(0)}>
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.2em]"
              style={{
                background: "rgba(74,222,128,0.08)",
                border: "1px solid rgba(74,222,128,0.25)",
                color: "#4ade80",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" style={{ animation: "pulse 2s ease infinite" }} />
              Ready to Get Started?
            </span>
          </div>
 
          {/* ── Headline ── */}
          <div className="text-center mb-5" style={anim(0.1)}>
            <h2
              className="leading-[1.05] tracking-tight"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "clamp(2.6rem, 6vw, 5rem)",
                color: "#f5f5f0",
              }}
            >
              Let's Restore{" "}
              <em style={{ color: "#4ade80", fontStyle: "italic" }}>Your Land</em>
              <br />
              the Right Way.
            </h2>
          </div>
 
          {/* ── Sub-copy ── */}
          <div className="text-center mb-16 max-w-2xl mx-auto" style={anim(0.2)}>
            <p
              className="text-base leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.45)" }}
            >
              Advanced Ecology LLC brings environmentally driven expertise to every project —
              from wetland restoration to stormwater compliance. We assess your site, develop
              a plan, and deliver results that last.
            </p>
          </div>
 
          {/* ── Service summary pills — full width 3-col ── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
            {services.map((s, i) => (
              <div
                key={s.label}
                className="service-pill flex items-start gap-4 rounded-xl px-6 py-5 transition-all duration-300"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateY(0)" : "translateY(20px)",
                  transition: `opacity 0.55s ease ${0.3 + i * 0.1}s, transform 0.55s ease ${0.3 + i * 0.1}s, border-color 0.25s, background 0.25s`,
                }}
              >
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center mt-0.5"
                  style={{ background: "rgba(74,222,128,0.08)", border: "1px solid rgba(74,222,128,0.15)" }}
                >
                  {s.icon}
                </div>
                <div>
                  <p
                    className="text-sm font-bold mb-1"
                    style={{ fontFamily: "'DM Sans', sans-serif", color: "#f0f0eb" }}
                  >
                    {s.label}
                  </p>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.35)" }}
                  >
                    {s.blurb}
                  </p>
                </div>
              </div>
            ))}
          </div>
 
          {/* ── CTA buttons ── */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16" style={anim(0.55)}>
            <a
              href="/contact"
              className="cta-btn inline-flex items-center gap-3 px-9 py-4 rounded-full text-white font-bold text-sm"
              style={{ fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.02em" }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <rect x="2" y="4" width="14" height="10" rx="2" stroke="white" strokeWidth="1.4" />
                <path d="M2 7l7 4 7-4" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              Schedule a Free Consultation
            </a>
            <a
              href="tel:3022301265"
              className="cta-ghost-btn inline-flex items-center gap-3 px-9 py-4 rounded-full font-semibold text-sm"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: "rgba(255,255,255,0.75)",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M13.5 10.5c-.8-.8-2-.8-2.8 0l-.7.7C8.5 10 6 7.5 4.8 6l.7-.7c.8-.8.8-2 0-2.8L4.2 1.2C3.4.4 2.2.4 1.4 1.2L.8 1.8C-.4 3 .1 6.2 3.5 9.5S13 16.4 14.2 15.2l.6-.6c.8-.8.8-2 0-2.8l-1.3-1.3z"
                  stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
              (302) 230-1265
            </a>
          </div>
 
          {/* ── Service area note ── */}
          <div className="text-center" style={anim(0.65)}>
            <p
              className="text-xs"
              style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.2)" }}
            >
              Proudly serving{" "}
              <span style={{ color: "rgba(255,255,255,0.4)" }}>Delaware · Maryland · Pennsylvania · New Jersey</span>
              {" "}and surrounding Mid-Atlantic communities.
            </p>
          </div>
 
        </div>
 
        {/* ── Bottom border accent ── */}
        <div className="w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(74,222,128,0.15), transparent)" }} />
      </section>
    </>
  );
}