"use client";
 
import { useCallback, useEffect, useRef, useState } from "react";
 
// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
 
interface GalleryPhoto {
  src: string;
  thumb: string;
  caption: string;
  category: string;
}
 
interface BeforeAfter {
  before: string;
  after: string;
  label: string;
}
 
// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
 
const galleryPhotos: GalleryPhoto[] = [
  { src: "/general/service-1.jpg", thumb: "/general/service-1.jpg", caption: "Wetland restoration — riparian buffer installation", category: "Conservation" },
  { src: "/general/service-2.jpg", thumb: "/general/service-2.jpg", caption: "Stormwater basin maintenance in progress", category: "Stormwater" },
  { src: "/general/service-3.jpg", thumb: "/general/service-3.jpg", caption: "Native meadow planting — pollinator habitat", category: "Vegetation" },
  { src: "/general/service-4.jpg", thumb: "/general/service-4.jpg", caption: "Pond shoreline stabilisation", category: "Stormwater" },
  { src: "/general/service-5.jpg", thumb: "/general/service-5.jpg", caption: "Invasive species removal — before treatment", category: "Vegetation" },
  { src: "/general/service-6.jpg", thumb: "/general/service-6.jpg", caption: "Erosion control — rock rip-rap installation", category: "Conservation" },
];
 
const beforeAfter: BeforeAfter = {
  before: "/slider/riprap-before.png",
  after:  "/slider/riprap-after.png",
  label:  "RipRap Erosion Control",
};
 
const VIDEO_SRC = "/video/wildlife-pollinator-meadow-video.mp4";
 
// ---------------------------------------------------------------------------
// Helpers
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
// Photo Modal
// ---------------------------------------------------------------------------
 
interface ModalProps {
  photos: GalleryPhoto[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}
 
const PhotoModal = ({ photos, index, onClose, onPrev, onNext }: ModalProps) => {
  const photo = photos[index];
 
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onPrev, onNext]);
 
  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);
 
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      {/* Card */}
      <div
        className="relative flex flex-col max-w-4xl w-full mx-4 rounded-2xl overflow-hidden"
        style={{ background: "#0f1a11", border: "1px solid rgba(255,255,255,0.08)", maxHeight: "90vh" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div className="relative w-full overflow-hidden" style={{ maxHeight: "70vh", aspectRatio: "16/9" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.src} alt={photo.caption} className="w-full h-full object-cover" />
 
          {/* Gradient scrim */}
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)" }} />
 
          {/* Category pill */}
          <div className="absolute top-4 left-4">
            <span
              className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest"
              style={{ background: "rgba(74,222,128,0.15)", border: "1px solid rgba(74,222,128,0.3)", color: "#4ade80", fontFamily: "'DM Sans', sans-serif" }}
            >
              {photo.category}
            </span>
          </div>
 
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-200"
            style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.15)" }}
            aria-label="Close"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 2l10 10M12 2L2 12" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
 
          {/* Caption */}
          <div className="absolute bottom-4 left-5 right-16">
            <p className="text-white text-sm font-medium" style={{ fontFamily: "'DM Sans', sans-serif" }}>{photo.caption}</p>
            <p className="text-white/40 text-xs mt-0.5" style={{ fontFamily: "'DM Sans', sans-serif" }}>{index + 1} / {photos.length}</p>
          </div>
        </div>
 
        {/* Prev / Next */}
        <div className="flex items-center justify-between px-5 py-4" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          <button
            onClick={onPrev}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors duration-200"
            style={{ color: index === 0 ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.6)", fontFamily: "'DM Sans', sans-serif" }}
            disabled={index === 0}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Previous
          </button>
 
          {/* Dot strip */}
          <div className="flex items-center gap-1.5">
            {photos.map((_, i) => (
              <div
                key={i}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === index ? 20 : 6,
                  height: 6,
                  background: i === index ? "#4ade80" : "rgba(255,255,255,0.15)",
                }}
              />
            ))}
          </div>
 
          <button
            onClick={onNext}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors duration-200"
            style={{ color: index === photos.length - 1 ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.6)", fontFamily: "'DM Sans', sans-serif" }}
            disabled={index === photos.length - 1}
          >
            Next
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};
 
// ---------------------------------------------------------------------------
// Photo Gallery Grid
// ---------------------------------------------------------------------------
 
interface GalleryProps { inView: boolean; }
 
const PhotoGallery = ({ inView }: GalleryProps) => {
  const [modalIndex, setModalIndex] = useState<number | null>(null);
 
  const openModal = (i: number) => setModalIndex(i);
  const closeModal = () => setModalIndex(null);
  const prevPhoto = () => setModalIndex((i) => (i !== null && i > 0 ? i - 1 : i));
  const nextPhoto = () => setModalIndex((i) => (i !== null && i < galleryPhotos.length - 1 ? i + 1 : i));
 
  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
        {galleryPhotos.map((photo, i) => (
          <button
            key={photo.src}
            onClick={() => openModal(i)}
            className="relative group rounded-xl overflow-hidden cursor-pointer"
            style={{
              aspectRatio: i === 0 ? "16/9" : "4/3",
              gridColumn: i === 0 ? "span 2 / span 2" : "span 1",
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0) scale(1)" : "translateY(20px) scale(0.97)",
              transition: `opacity 0.55s ease ${0.05 + i * 0.07}s, transform 0.55s ease ${0.05 + i * 0.07}s`,
            }}
            aria-label={photo.caption}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.thumb}
              alt={photo.caption}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
 
            {/* Overlay */}
            <div
              className="absolute inset-0 transition-opacity duration-300"
              style={{
                background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)",
                opacity: 0,
              }}
            />
            <div
              className="absolute inset-0 flex items-center justify-center transition-opacity duration-300 opacity-0 group-hover:opacity-100"
              style={{ background: "rgba(0,0,0,0.35)" }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", backdropFilter: "blur(4px)" }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 2h5M2 2v5M14 14h-5M14 14v-5M2 14h5M2 14v-5M14 2h-5M14 2v5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
            </div>
 
            {/* Caption strip */}
            <div className="absolute bottom-0 left-0 right-0 px-3 pb-3 pt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)" }}
            >
              <p className="text-white text-xs font-medium truncate" style={{ fontFamily: "'DM Sans', sans-serif" }}>{photo.caption}</p>
            </div>
 
            {/* Category badge */}
            <div className="absolute top-2.5 left-2.5">
              <span
                className="px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest"
                style={{ background: "rgba(0,0,0,0.45)", color: "rgba(255,255,255,0.7)", fontFamily: "'DM Sans', sans-serif", backdropFilter: "blur(4px)" }}
              >
                {photo.category}
              </span>
            </div>
          </button>
        ))}
      </div>
 
      {modalIndex !== null && (
        <PhotoModal
          photos={galleryPhotos}
          index={modalIndex}
          onClose={closeModal}
          onPrev={prevPhoto}
          onNext={nextPhoto}
        />
      )}
    </div>
  );
};
 
// ---------------------------------------------------------------------------
// Before / After Slider
// ---------------------------------------------------------------------------
 
const BeforeAfterSlider = ({ inView }: { inView: boolean }) => {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
 
  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setPosition(pct);
  }, []);
 
  const onMouseDown = () => setDragging(true);
  const onMouseUp = () => setDragging(false);
  const onMouseMove = useCallback((e: MouseEvent) => { if (dragging) updatePosition(e.clientX); }, [dragging, updatePosition]);
  const onTouchMove = useCallback((e: TouchEvent) => { updatePosition(e.touches[0].clientX); }, [updatePosition]);
 
  useEffect(() => {
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [onMouseMove]);
 
  return (
    <div
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: "opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s",
      }}
    >
      <div
        ref={containerRef}
        className="relative select-none rounded-xl overflow-hidden cursor-col-resize"
        style={{ aspectRatio: "16/9", touchAction: "none" }}
        onMouseDown={onMouseDown}
        onTouchMove={(e) => onTouchMove(e.nativeEvent)}
        onTouchStart={(e) => updatePosition(e.touches[0].clientX)}
      >
        {/* After — base layer, full width */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={beforeAfter.after}
          alt="After"
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
 
        {/* Before — clipped to left portion using clipPath so the image itself is always full-size */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={beforeAfter.before}
            alt="Before"
            className="absolute inset-0 w-full h-full object-cover"
            draggable={false}
          />
        </div>
 
        {/* Divider line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 z-10"
          style={{ left: `${position}%`, background: "white", boxShadow: "0 0 8px rgba(0,0,0,0.5)" }}
        />
 
        {/* Handle */}
        <div
          className="absolute top-1/2 z-20 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center"
          style={{
            left: `${position}%`,
            background: "white",
            boxShadow: "0 2px 16px rgba(0,0,0,0.4)",
            cursor: "col-resize",
          }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M6 5l-3 4 3 4M12 5l3 4-3 4" stroke="#15803d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
 
        {/* Before label */}
        <div
          className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-widest"
          style={{ background: "rgba(0,0,0,0.55)", color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans', sans-serif", backdropFilter: "blur(4px)", opacity: position > 15 ? 1 : 0, transition: "opacity 0.2s" }}
        >
          Before
        </div>
 
        {/* After label */}
        <div
          className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-widest"
          style={{ background: "rgba(21,128,61,0.7)", color: "white", fontFamily: "'DM Sans', sans-serif", backdropFilter: "blur(4px)", opacity: position < 85 ? 1 : 0, transition: "opacity 0.2s" }}
        >
          After
        </div>
      </div>
 
      {/* Label */}
      <div className="mt-3 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans', sans-serif" }}>
          {beforeAfter.label}
        </p>
        <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)", fontFamily: "'DM Sans', sans-serif" }}>
          Drag to compare
        </p>
      </div>
    </div>
  );
};
 
// ---------------------------------------------------------------------------
// Video Spot
// ---------------------------------------------------------------------------
 
const VideoSpot = ({ inView }: { inView: boolean }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
 
  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setPlaying(true); }
    else { v.pause(); setPlaying(false); }
  };
 
  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };
 
  return (
    <div
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: "opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s",
      }}
    >
      <div
        className="relative rounded-xl overflow-hidden cursor-pointer group"
        style={{ aspectRatio: "9/16", maxHeight: "520px", margin: "0 auto" }}
        onClick={togglePlay}
      >
        <video
          ref={videoRef}
          src={VIDEO_SRC}
          className="w-full h-full object-cover"
          loop
          muted
          playsInline
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
 
        {/* Scrim */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)", opacity: playing ? 0 : 1 }}
        />
 
        {/* Play button */}
        <div
          className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
          style={{ opacity: playing ? 0 : 1 }}
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
            style={{ background: "rgba(255,255,255,0.15)", border: "2px solid rgba(255,255,255,0.4)", backdropFilter: "blur(6px)" }}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" style={{ marginLeft: 3 }}>
              <path d="M5 3l14 8L5 19V3z" fill="white" />
            </svg>
          </div>
        </div>
 
        {/* Pause overlay on hover when playing */}
        {playing && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="3" y="2" width="4" height="12" rx="1" fill="white" />
                <rect x="9" y="2" width="4" height="12" rx="1" fill="white" />
              </svg>
            </div>
          </div>
        )}
 
        {/* Mute toggle */}
        <button
          onClick={toggleMute}
          className="absolute bottom-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200 z-10"
          style={{ background: "rgba(0,0,0,0.45)", border: "1px solid rgba(255,255,255,0.15)", backdropFilter: "blur(4px)" }}
          aria-label={muted ? "Unmute" : "Mute"}
        >
          {muted ? (
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 4.5h2l3-2.5v9L4 8.5H2v-4zM10 4.5l2 2-2 2" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9 5.5l2.5 2.5" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 4.5h2l3-2.5v9L4 8.5H2v-4zM9 5a2.5 2.5 0 010 3.5" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
 
        {/* Live badge */}
        <div className="absolute top-3 left-3">
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest"
            style={{ background: "rgba(21,128,61,0.75)", color: "white", fontFamily: "'DM Sans', sans-serif", backdropFilter: "blur(4px)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-300 inline-block" style={{ animation: "pulse 2s ease infinite" }} />
            Field footage
          </span>
        </div>
      </div>
 
      <div className="mt-3">
        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans', sans-serif" }}>
          Pollinators in Action
        </p>
        <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.25)", fontFamily: "'DM Sans', sans-serif" }}>
          Wildlife &amp; meadow habitat — Delaware
        </p>
      </div>
    </div>
  );
};
 
// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------
 
export default function Portfolio() {
  const { ref: galleryRef, inView: galleryInView } = useInView(0.05);
  const { ref: bottomRef, inView: bottomInView } = useInView(0.05);
 
  const bg = "#111211";
 
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }
      `}</style>
 
      <section className="relative py-24 overflow-hidden">
 
        {/* Noise texture */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "128px",
          }}
        />
 
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
 
          {/* ── Section header ── */}
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <p
                className="text-[11px] font-bold uppercase tracking-[0.22em] mb-3"
                style={{ fontFamily: "'DM Sans', sans-serif", color: "#4ade80" }}
              >
                — Our Work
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
                Portfolio &amp;{" "}
                <span style={{ color: "#4ade80" }}>Field Work</span>
              </h2>
            </div>
            <p
              className="text-sm leading-relaxed max-w-[260px] sm:text-right"
              style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.35)" }}
            >
              A look at completed projects across Delaware and the Mid-Atlantic region.
            </p>
          </div>
 
          {/* ── Photo Gallery ── */}
          <div ref={galleryRef} className="mb-5">
            <p
              className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 flex items-center gap-2"
              style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'DM Sans', sans-serif" }}
            >
              <span className="w-4 h-px inline-block" style={{ background: "rgba(255,255,255,0.2)" }} />
              Project Gallery
            </p>
            <PhotoGallery inView={galleryInView} />
          </div>
 
          {/* Divider */}
          <div className="my-12" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }} />
 
          {/* ── Before / After + Video ── */}
          <div ref={bottomRef}>
            <p
              className="text-[10px] font-bold uppercase tracking-[0.2em] mb-8 flex items-center gap-2"
              style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'DM Sans', sans-serif" }}
            >
              <span className="w-4 h-px inline-block" style={{ background: "rgba(255,255,255,0.2)" }} />
              Before &amp; After · Field Footage
            </p>
 
            <div className="grid grid-cols-1 md:grid-cols-[1fr_260px] lg:grid-cols-[1fr_300px] gap-6 items-start">
              <BeforeAfterSlider inView={bottomInView} />
              <VideoSpot inView={bottomInView} />
            </div>
          </div>
 
        </div>
      </section>
    </>
  );
}