"use client";
 
import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
 
// ---------------------------------------------------------------------------
// Shared design tokens
// ---------------------------------------------------------------------------
 
const dm = "'DM Sans', sans-serif";
const playfair = "'Playfair Display', Georgia, serif";
const bg = "#111211";
const bgCard = "#161b17";
const border = "rgba(255,255,255,0.07)";
const borderFocus = "rgba(74,222,128,0.5)";
const muted = "rgba(255,255,255,0.4)";
const faint = "rgba(255,255,255,0.18)";
 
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
 
const anim = (inView: boolean, delay = 0) => ({
  opacity: inView ? 1 : 0,
  transform: inView ? "translateY(0)" : "translateY(22px)",
  transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
});
 
// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
 
interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}
 
type SubmitStatus = "idle" | "submitting" | "success" | "error";
 
// ---------------------------------------------------------------------------
// Contact info items
// ---------------------------------------------------------------------------
 
const contactItems = [
  {
    label: "Phone",
    value: "(302) 230-1265",
    href: "tel:3022301265",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M16 12.5c-1-.9-2.5-1-3.5 0l-1 1C9.5 12 6 8.5 4.5 6.5l1-1c1-1 .9-2.5 0-3.5L4 .5C3-.5 1.5-.5.5.5L-.5 1.5C-2 3 .5 8.5 4.5 12.5S15 20 16.5 18.5l1-1c1-1 .9-2.5 0-3.5L16 12.5z"
          stroke="#4ade80" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Email",
    value: "info@advancedecologyllc.com",
    href: "mailto:info@advancedecologyllc.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1" y="3.5" width="16" height="11" rx="2" stroke="#4ade80" strokeWidth="1.3" />
        <path d="M1 6.5l8 5 8-5" stroke="#4ade80" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Address",
    value: "1670 Porter Rd Unit B3\nBear, DE 19701",
    href: "https://maps.google.com/?q=1670+Porter+Rd+Bear+DE+19701",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 1C6.2 1 4 3.2 4 6C4 10 9 17 9 17C9 17 14 10 14 6C14 3.2 11.8 1 9 1Z"
          stroke="#4ade80" strokeWidth="1.3" />
        <circle cx="9" cy="6" r="2" stroke="#4ade80" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    label: "Hours",
    value: "Mon – Fri: 7:00 AM – 6:00 PM\nWeekends: By appointment",
    href: null,
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="7.5" stroke="#4ade80" strokeWidth="1.3" />
        <path d="M9 5v4.5l3 2" stroke="#4ade80" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];
 
const services = [
  "Natural Resource & Conservation",
  "Stormwater & Pond Maintenance",
  "Vegetation Management",
  "Multiple Services",
  "Not Sure Yet",
];
 
// ---------------------------------------------------------------------------
// Input component
// ---------------------------------------------------------------------------
 
interface InputProps {
  label: string;
  id: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  required?: boolean;
  as?: "input" | "textarea" | "select";
  children?: React.ReactNode;
}
 
const Field = ({ label, id, type = "text", placeholder, value, onChange, required, as = "input", children }: InputProps) => {
  const [focused, setFocused] = useState(false);
  const baseStyle: React.CSSProperties = {
    width: "100%",
    background: "rgba(255,255,255,0.04)",
    border: `1px solid ${focused ? borderFocus : border}`,
    borderRadius: 8,
    padding: as === "textarea" ? "12px 14px" : "11px 14px",
    color: "#f0f0eb",
    fontFamily: dm,
    fontSize: 14,
    outline: "none",
    transition: "border-color 0.2s ease, background 0.2s ease",
    resize: as === "textarea" ? "vertical" : undefined,
    minHeight: as === "textarea" ? 130 : undefined,
    appearance: as === "select" ? "none" : undefined,
  };
 
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[11px] font-bold uppercase tracking-widest" style={{ color: faint, fontFamily: dm }}>
        {label}{required && <span style={{ color: "#4ade80" }}> *</span>}
      </label>
      {as === "textarea" ? (
        <textarea id={id} value={value} onChange={onChange} placeholder={placeholder} required={required} style={baseStyle} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />
      ) : as === "select" ? (
        <div className="relative">
          <select id={id} value={value} onChange={onChange} required={required} style={baseStyle} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>
            {children}
          </select>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <path d="M2 4l4 4 4-4" stroke={faint} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ) : (
        <input id={id} type={type} value={value} onChange={onChange} placeholder={placeholder} required={required} style={baseStyle} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />
      )}
    </div>
  );
};
 
// ---------------------------------------------------------------------------
// Contact Form
// ---------------------------------------------------------------------------
 
const ContactForm = ({ inView }: { inView: boolean }) => {
  const [form, setForm] = useState<FormState>({ firstName: "", lastName: "", email: "", phone: "", service: "", message: "" });
  const [status, setStatus] = useState<SubmitStatus>("idle");
 
  const update = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
 
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Replace this with your actual form submission logic (e.g. API route, Formspree, etc.)
    await new Promise((res) => setTimeout(res, 1400));
    setStatus("success");
  };
 
  return (
    <div
      className="rounded-2xl p-8"
      style={{ background: bgCard, border: `1px solid ${border}`, ...anim(inView, 0.1) }}
    >
      <h2 className="font-extrabold uppercase leading-none mb-2" style={{ fontFamily: dm, fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)", letterSpacing: "-0.02em", color: "#f5f5f0" }}>
        Send Us a <span style={{ color: "#4ade80" }}>Message</span>
      </h2>
      <p className="text-sm mb-8" style={{ fontFamily: dm, color: muted }}>
        Fill out the form below and we'll be in touch within one business day.
      </p>
 
      {status === "success" ? (
        <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
          <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.3)" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="text-lg font-bold" style={{ fontFamily: dm, color: "#f0f0eb" }}>Message Sent!</p>
          <p className="text-sm" style={{ fontFamily: dm, color: muted }}>Thanks for reaching out. We'll get back to you within one business day.</p>
          <button onClick={() => { setStatus("idle"); setForm({ firstName: "", lastName: "", email: "", phone: "", service: "", message: "" }); }}
            className="mt-2 text-xs font-bold uppercase tracking-widest transition-colors hover:text-green-300" style={{ color: "#4ade80", fontFamily: dm }}>
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Name row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="First Name" id="firstName" value={form.firstName} onChange={update("firstName")} placeholder="John" required />
            <Field label="Last Name" id="lastName" value={form.lastName} onChange={update("lastName")} placeholder="Smith" required />
          </div>
 
          {/* Contact row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Email" id="email" type="email" value={form.email} onChange={update("email")} placeholder="john@example.com" required />
            <Field label="Phone" id="phone" type="tel" value={form.phone} onChange={update("phone")} placeholder="(302) 555-0100" />
          </div>
 
          {/* Service selector */}
          <Field label="Service of Interest" id="service" as="select" value={form.service} onChange={update("service")}>
            <option value="" style={{ background: "#161b17" }}>Select a service...</option>
            {services.map((s) => (
              <option key={s} value={s} style={{ background: "#161b17" }}>{s}</option>
            ))}
          </Field>
 
          {/* Message */}
          <Field label="Project Details" id="message" as="textarea" value={form.message} onChange={update("message")} placeholder="Describe your project, issue, or service request..." required />
 
          {/* Submit */}
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center justify-center gap-2.5 py-3.5 rounded-sm text-white text-[11px] font-bold uppercase tracking-widest transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
            style={{ background: "#15803d", fontFamily: dm, boxShadow: "0 4px 20px rgba(21,128,61,0.3)" }}
          >
            {status === "submitting" ? (
              <>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="animate-spin">
                  <circle cx="7" cy="7" r="5.5" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
                  <path d="M7 1.5A5.5 5.5 0 0 1 12.5 7" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                Sending...
              </>
            ) : (
              <>
                Submit Message
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M2 6.5h9M7 3.5l3 3-3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};
 
// ---------------------------------------------------------------------------
// Contact Info Panel
// ---------------------------------------------------------------------------
 
const ContactInfo = ({ inView }: { inView: boolean }) => (
  <div className="flex flex-col gap-6">
    {/* Header */}
    <div style={anim(inView, 0)}>
      <p className="text-[11px] font-bold uppercase tracking-[0.22em] mb-3" style={{ color: "#4ade80", fontFamily: dm }}>— Get In Touch</p>
      <h2 className="leading-tight mb-3" style={{ fontFamily: playfair, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", color: "#f5f5f0" }}>
        We're Here to <em style={{ color: "#4ade80", fontStyle: "italic" }}>Help.</em>
      </h2>
      <p className="text-sm leading-relaxed" style={{ fontFamily: dm, color: muted }}>
        Whether you have questions about our services, want to schedule a consultation, or need assistance
        with an existing project — our team is ready to assist you.
      </p>
    </div>
 
    {/* Contact details */}
    <div className="flex flex-col gap-4" style={anim(inView, 0.15)}>
      {contactItems.map((item) => (
        <div key={item.label}>
          {item.href ? (
            <a href={item.href} target={item.label === "Address" ? "_blank" : undefined} rel="noopener noreferrer"
              className="flex items-start gap-4 group p-4 rounded-xl transition-all duration-200"
              style={{ background: "rgba(255,255,255,0.02)", border: `1px solid ${border}` }}
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "rgba(74,222,128,0.07)", border: "1px solid rgba(74,222,128,0.12)" }}>
                {item.icon}
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: faint, fontFamily: dm }}>{item.label}</p>
                <p className="text-sm font-medium leading-snug whitespace-pre-line group-hover:text-green-400 transition-colors duration-200" style={{ color: "rgba(255,255,255,0.7)", fontFamily: dm }}>{item.value}</p>
              </div>
            </a>
          ) : (
            <div className="flex items-start gap-4 p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.02)", border: `1px solid ${border}` }}>
              <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "rgba(74,222,128,0.07)", border: "1px solid rgba(74,222,128,0.12)" }}>
                {item.icon}
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: faint, fontFamily: dm }}>{item.label}</p>
                <p className="text-sm font-medium leading-snug whitespace-pre-line" style={{ color: "rgba(255,255,255,0.7)", fontFamily: dm }}>{item.value}</p>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
 
    {/* Service area note */}
    <div className="px-4 py-3 rounded-xl" style={{ background: "rgba(74,222,128,0.04)", border: "1px solid rgba(74,222,128,0.1)", ...anim(inView, 0.25) }}>
      <p className="text-[11px] font-bold uppercase tracking-widest mb-1" style={{ color: "#4ade80", fontFamily: dm }}>Service Area</p>
      <p className="text-xs leading-relaxed" style={{ fontFamily: dm, color: muted }}>
        Delaware · Maryland · Pennsylvania · New Jersey and surrounding Mid-Atlantic communities.
      </p>
    </div>
  </div>
);
 
// ---------------------------------------------------------------------------
// Map embed
// ---------------------------------------------------------------------------
 
const MapEmbed = ({ inView }: { inView: boolean }) => (
  <div style={anim(inView, 0.2)}>
    <div className="rounded-2xl overflow-hidden" style={{ border: `1px solid ${border}`, height: 280 }}>
      <iframe
        title="Advanced Ecology Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3068.0!2d-75.693!3d39.607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c6e0b0b0b0b0b0%3A0x0!2s1670+Porter+Rd+Unit+B3%2C+Bear%2C+DE+19701!5e0!3m2!1sen!2sus!4v1"
        width="100%"
        height="100%"
        style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) saturate(0.6) brightness(0.85)" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
    <a
      href="https://maps.google.com/?q=1670+Porter+Rd+Bear+DE+19701"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 mt-3 text-[11px] font-bold uppercase tracking-widest transition-colors hover:text-green-300"
      style={{ color: "#4ade80", fontFamily: dm }}
    >
      Open in Google Maps
      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
        <path d="M2 9L9 2M9 2H4M9 2v5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  </div>
);
 
// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
 
export default function ContactPage() {
  const { ref, inView } = useInView(0.05);
 
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=DM+Sans:wght@400;500;600;700;800&display=swap');
        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.2); }
        select option { background: #161b17; color: #f0f0eb; }
      `}</style>
 
      <main style={{ background: bg }}>
        <Navbar />

        {/* ── Hero strip ── */}
        <section className="relative pt-32 pb-14 overflow-hidden" style={{ background: bg }}>
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundSize: "128px" }} />
 
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] mb-4" style={{ color: "#4ade80", fontFamily: dm }}>— Contact Us</p>
            <h1 className="leading-[1.05] tracking-tight mb-4" style={{ fontFamily: playfair, fontSize: "clamp(2.4rem, 5vw, 4rem)", color: "#f5f5f0" }}>
              Contact{" "}
              <em style={{ color: "#4ade80", fontStyle: "italic" }}>Advanced Ecology.</em>
            </h1>
            <p className="text-base leading-relaxed max-w-xl" style={{ fontFamily: dm, color: muted }}>
              Please reach out to us for any inquiries or assistance you may need. Our team is here to support you.
            </p>
          </div>
        </section>
 
        {/* ── Main content ── */}
        <section className="pb-24" style={{ background: bg, borderTop: `1px solid ${border}` }}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14" ref={ref}>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 items-start">
 
              {/* Left: form */}
              <ContactForm inView={inView} />
 
              {/* Right: info + map */}
              <div className="flex flex-col gap-8">
                <ContactInfo inView={inView} />
                <MapEmbed inView={inView} />
              </div>
 
            </div>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}