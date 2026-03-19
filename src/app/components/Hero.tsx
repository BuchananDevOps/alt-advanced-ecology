"use client";
 
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
 
// --- Types ---
 
interface Slide {
  src: string;
  alt: string;
  location: string;
}
 
interface TrustBadge {
  icon: ReactNode;
  label: string;
  sub: string;
}
 
// --- Data ---
 
const slides: Slide[] = [
  {
    src: "/carousel/slide-1.jpg",
    alt: "Natural Resource Management",
    location: "Wetland Restoration, Delaware",
  },
  {
    src: "/carousel/slide-2.jpg",
    alt: "Stormwater Management",
    location: "Stormwater Basin, Bear DE",
  },
  {
    src: "/carousel/slide-3.jpg",
    alt: "Vegetation Management",
    location: "Meadow Restoration, New Castle County",
  },
  {
    src: "/carousel/slide-4.jpg",
    alt: "Conservation Projects",
    location: "Riparian Buffer, Christina River",
  },
  {
    src: "/carousel/slide-5.jpg",
    alt: "Environmental Solutions",
    location: "Pollinator Habitat, Delaware",
  },
];
 
const services: string[] = [
  "Natural Resource & Conservation",
  "Stormwater & Pond Maintenance",
  "Vegetation Management",
];
 
// --- Trust Bar ---
 
const trustBadges: TrustBadge[] = [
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
];
 
const TrustBar = ({ mounted }: { mounted: boolean }) => (
  <div
    className={`scale-in absolute bottom-0 left-0 right-0 z-30 translate-y-1/2 flex justify-center px-4 transition-all duration-700 ${
      mounted ? "opacity-100" : "opacity-0"
    }`}
  >
    <div
      className="flex items-stretch divide-x overflow-hidden w-full max-w-3xl rounded-2xl shadow-2xl border"
      style={{
        background: "#1a2e1e",
        borderColor: "#ffffff14",
        divideColor: "#ffffff10",
      }}
    >
      {trustBadges.map((badge) => (
        <div
          key={badge.label}
          className="flex-1 flex flex-col items-center justify-center gap-1.5 py-4 px-3 text-center group transition-colors duration-200"
          style={{ borderColor: "#ffffff10" }}
        >
          <div className="opacity-80 group-hover:opacity-100 transition-opacity">
            {badge.icon}
          </div>
          <p
            className="text-white/90 text-xs font-semibold leading-tight"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            {badge.label}
          </p>
          <p
            className="text-white/35 text-[10px] leading-tight"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            {badge.sub}
          </p>
        </div>
      ))}
    </div>
  </div>
);
 
// --- Main Component ---
 
export default function Hero() {
  const [current, setCurrent] = useState<number>(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [transitioning, setTransitioning] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);
  const [activeService, setActiveService] = useState<number>(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
 
  // Mount animation trigger
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);
 
  // Rotating service tag
  useEffect(() => {
    const t = setInterval(() => {
      setActiveService((v) => (v + 1) % services.length);
    }, 2800);
    return () => clearInterval(t);
  }, []);
 
  // Auto-advance slides
  const goTo = (index: number) => {
    if (transitioning || index === current) return;
    setPrev(current);
    setTransitioning(true);
    setCurrent(index);
    setTimeout(() => {
      setPrev(null);
      setTransitioning(false);
    }, 900);
  };
 
  const next = () => goTo((current + 1) % slides.length);
 
  useEffect(() => {
    intervalRef.current = setInterval(next, 5500);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [current, transitioning]);
 
  const resetInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(next, 5500);
  };
 
  const handleDotClick = (i: number) => {
    goTo(i);
    resetInterval();
  };
 
  return (
    <>
      {/* Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&family=DM+Sans:wght@300;400;500&display=swap');
 
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(18px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes kenBurns {
          from { transform: scale(1.0); }
          to   { transform: scale(1.07); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.96); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes pulse-ring {
          0%   { transform: scale(1);   opacity: 0.6; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        @keyframes tagCycle {
          0%   { opacity: 0; transform: translateY(6px); }
          15%  { opacity: 1; transform: translateY(0);   }
          85%  { opacity: 1; transform: translateY(0);   }
          100% { opacity: 0; transform: translateY(-6px);}
        }
 
        .hero-img-enter  { animation: fadeIn 0.9s ease forwards; }
        .hero-img-exit   { animation: fadeIn 0.9s ease reverse forwards; }
        .ken-burns       { animation: kenBurns 6s ease-out forwards; }
        .fade-up-1       { animation: fadeSlideUp 0.8s ease both; animation-delay: 0.15s; }
        .fade-up-2       { animation: fadeSlideUp 0.8s ease both; animation-delay: 0.35s; }
        .fade-up-3       { animation: fadeSlideUp 0.8s ease both; animation-delay: 0.55s; }
        .fade-up-4       { animation: fadeSlideUp 0.8s ease both; animation-delay: 0.75s; }
        .fade-up-5       { animation: fadeSlideUp 0.8s ease both; animation-delay: 0.95s; }
        .tag-cycle        { animation: tagCycle 2.8s ease infinite; }
        .scale-in        { animation: scaleIn 0.6s ease both; animation-delay: 1.1s; }
 
        .cta-primary {
          background: linear-gradient(135deg, #15803d, #166534);
          transition: all 0.25s ease;
        }
        .cta-primary:hover {
          background: linear-gradient(135deg, #166534, #14532d);
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(21,128,61,0.35);
        }
        .cta-ghost {
          transition: all 0.25s ease;
        }
        .cta-ghost:hover {
          background: rgba(255,255,255,0.15);
          transform: translateY(-1px);
        }
 
        .location-badge {
          animation: slideInRight 0.5s ease both;
        }
        .stat-divider::before {
          content: '';
          display: block;
          width: 1px;
          height: 36px;
          background: rgba(255,255,255,0.2);
          margin: 0 auto 12px;
        }
      `}</style>
 
      <section className="relative w-full h-screen min-h-[600px] max-h-[920px]">
 
        {/* ── Background image stack ── */}
        <div className="absolute inset-0 overflow-hidden">
          {slides.map((slide, i) => (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-900 ${
                i === current ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.src}
                alt={slide.alt}
                className={`w-full h-full object-cover ${i === current ? "ken-burns" : ""}`}
              />
            </div>
          ))}
 
          {/* Layered gradient overlays for depth */}
          <div className="absolute inset-0 z-20 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
 
          {/* Subtle noise texture */}
          <div
            className="absolute inset-0 z-20 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
              backgroundRepeat: "repeat",
              backgroundSize: "128px",
            }}
          />
        </div>
 
        {/* ── Main content ── */}
        <div className="relative z-30 h-full flex flex-col justify-center">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
 
              {/* Eyebrow tag */}
              {mounted && (
                <div className="fade-up-1 flex items-center gap-3 mb-6">
                  <div className="flex items-center gap-2 bg-green-700/30 border border-green-500/40 backdrop-blur-sm rounded-full px-3.5 py-1.5">
                    {/* Pulse dot */}
                    <div className="relative w-2 h-2">
                      <span className="absolute inset-0 rounded-full bg-green-400" />
                      <span
                        className="absolute inset-0 rounded-full bg-green-400"
                        style={{ animation: "pulse-ring 1.8s ease-out infinite" }}
                      />
                    </div>
                    <span
                      className="text-green-300 text-xs font-medium tracking-widest uppercase"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Serving Delaware &amp; the Mid-Atlantic
                    </span>
                  </div>
                </div>
              )}
 
              {/* Headline */}
              {mounted && (
                <h1
                  className="fade-up-2 text-white leading-[1.08] tracking-tight mb-3"
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: "clamp(2.6rem, 6vw, 4.5rem)",
                  }}
                >
                  Natural Resource
                  <br />
                  <em className="not-italic text-green-300">Management</em> Experts.
                </h1>
              )}
 
              {/* Rotating service tag */}
              {mounted && (
                <div
                  className="fade-up-3 flex items-center gap-2 mb-6 h-7 overflow-hidden"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  <span className="text-white/50 text-sm">Specializing in</span>
                  <div className="relative h-full overflow-hidden">
                    <span
                      key={activeService}
                      className="tag-cycle inline-block text-sm font-medium text-green-300 border-b border-green-400/50 pb-0.5"
                    >
                      {services[activeService]}
                    </span>
                  </div>
                </div>
              )}
 
              {/* Body copy */}
              {mounted && (
                <p
                  className="fade-up-3 text-white/70 text-base leading-relaxed mb-8 max-w-xl"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Advanced Ecology LLC delivers environmentally driven, sustainable solutions
                  for conservation, stormwater infrastructure, and vegetation management —
                  balancing land use with lasting ecological health.
                </p>
              )}
 
              {/* CTAs */}
              {mounted && (
                <div className="fade-up-4 flex flex-wrap items-center gap-3">
                  <a
                    href="/contact"
                    className="cta-primary inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-white text-sm font-semibold"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2 8h12M9 4l5 4-5 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Schedule a Consultation
                  </a>
                  <a
                    href="/services"
                    className="cta-ghost inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-sm font-medium border border-white/30 backdrop-blur-sm"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Explore Services
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
 
        {/* ── Slide location badge (bottom-left) ── */}
        <div className="absolute bottom-32 left-4 sm:left-8 lg:left-[calc((100vw-72rem)/2+2rem)] z-30">
          <div
            key={current}
            className="location-badge flex items-center gap-2 bg-black/30 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <circle cx="5" cy="4" r="2" stroke="#86efac" strokeWidth="1.2" />
              <path d="M5 10C5 10 2 6.5 2 4a3 3 0 116 0c0 2.5-3 6-3 6z" stroke="#86efac" strokeWidth="1.2" />
            </svg>
            <span
              className="text-white/80 text-[11px] tracking-wide"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {slides[current].location}
            </span>
          </div>
        </div>
 
        {/* ── Slide controls (bottom center) ── */}
        <div className="absolute bottom-16 left-0 right-0 z-30 flex justify-center items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => handleDotClick(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`transition-all duration-300 rounded-full ${
                i === current
                  ? "w-6 h-2 bg-green-400"
                  : "w-2 h-2 bg-white/35 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
 
        {/* ── Trust bar (bottom, overlapping) ── */}
        <TrustBar mounted={mounted} />
 
        {/* ── Scroll indicator ── */}
        {mounted && (
          <div className="fade-up-5 absolute bottom-10 right-6 sm:right-10 z-30 hidden md:flex flex-col items-center gap-2">
            <span
              className="text-white/30 text-[10px] uppercase tracking-[0.2em] rotate-90 mb-2"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Scroll
            </span>
            <div className="w-px h-10 bg-gradient-to-b from-white/0 via-white/40 to-white/0" />
          </div>
        )}
      </section>
 
      {/* Spacer so content below clears the trust bar overlap — must match ServicesCta background */}
      <div className="h-20" style={{ background: "#0f1f13" }} />
    </>
  );
}
 