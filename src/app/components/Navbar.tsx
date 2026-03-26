"use client";
 
import { useState, useEffect } from "react";
 
// --- Types ---
 
interface NavChild {
  label: string;
  href: string;
}
 
interface NavLinkItem {
  label: string;
  href: string;
  children?: NavChild[];
}
 
// --- Data ---
 
const navLinks: NavLinkItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Natural Resource & Conservation", href: "/services/natural-resource-and-conservation-projects" },
      { label: "Stormwater & Pond Maintenance", href: "/services/stormwater-and-pond-maintenance" },
      { label: "Vegetation Management", href: "/services/vegetation-management" },
    ],
  },
  { label: "About Us", href: "/about-us" },
  { label: "Success Stories", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
 
// --- Sub-components ---
 
interface LogoProps {
  scrolled: boolean;
}
 
const Logo = ({ scrolled }: LogoProps) => (
  <a href="/" className="flex items-center group" aria-label="Advanced Ecology Home">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src={scrolled ? "/logo.png" : "/logo-white.png"}
      alt="Advanced Ecology — Natural Resource Management"
      className="h-10 w-auto object-contain transition-all duration-300"
    />
  </a>
);
 
interface DropdownChevronProps {
  open: boolean;
}
 
const DropdownChevron = ({ open }: DropdownChevronProps) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
  >
    <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
 
interface NavLinkProps {
  link: NavLinkItem;
  scrolled: boolean;
}
 
const NavLink = ({ link, scrolled }: NavLinkProps) => {
  const [open, setOpen] = useState<boolean>(false);
  const hasChildren = (link.children?.length ?? 0) > 0;
 
  return (
    <div
      className="relative"
      onMouseEnter={() => hasChildren && setOpen(true)}
      onMouseLeave={() => hasChildren && setOpen(false)}
    >
      <a
        href={link.href}
        className={`flex items-center gap-1 px-1 py-2 text-sm font-medium tracking-wide transition-colors duration-200 border-b-2 border-transparent hover:border-green-500
          ${scrolled ? "text-stone-700 hover:text-green-700" : "text-white/90 hover:text-white"}`}
        style={{ fontFamily: "'DM Sans', sans-serif" }}
        onClick={(e: React.MouseEvent<HTMLAnchorElement>) => hasChildren && e.preventDefault()}
      >
        {link.label}
        {hasChildren && <DropdownChevron open={open} />}
      </a>
 
      {hasChildren && (
        <div
          className={`absolute left-0 top-full mt-1 w-64 transition-all duration-200 ${
            open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-1 pointer-events-none"
          }`}
        >
          {/* Subtle gap bridge so the menu doesn't close when moving from link to dropdown */}
          <div className="h-2" />
          <div className="rounded-xl border border-stone-200 bg-white shadow-xl shadow-stone-200/60 overflow-hidden">
            {link.children!.map((child) => (
              <a
                key={child.href}
                href={child.href}
                className="flex items-center gap-3 px-4 py-3 text-sm text-stone-700 hover:bg-green-50 hover:text-green-800 transition-colors duration-150 group"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 group-hover:bg-green-600 transition-colors flex-shrink-0" />
                {child.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
 
interface MobileMenuProps {
  open: boolean;
  scrolled: boolean;
  onClose: () => void;
}
 
const MobileMenu = ({ open, onClose }: MobileMenuProps) => (
  <div
    className={`absolute top-full left-0 right-0 transition-all duration-300 ease-in-out overflow-hidden ${
      open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
    }`}
  >
    <div className="bg-white border-t border-stone-100 shadow-xl px-4 py-4 space-y-1">
      {navLinks.map((link) => (
        <div key={link.label}>
          <a
            href={link.href}
            className="block px-3 py-2.5 text-sm font-medium text-stone-700 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            onClick={onClose}
          >
            {link.label}
          </a>
          {link.children?.map((child) => (
            <a
              key={child.href}
              href={child.href}
              className="flex items-center gap-2 px-6 py-2 text-xs text-stone-500 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              onClick={onClose}
            >
              <span className="w-1 h-1 rounded-full bg-green-400 flex-shrink-0" />
              {child.label}
            </a>
          ))}
        </div>
      ))}
      <div className="pt-2 pb-1">
        <a
          href="/contact"
          className="block w-full text-center px-4 py-2.5 bg-green-700 text-white text-sm font-semibold rounded-lg hover:bg-green-800 transition-colors"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
          onClick={onClose}
        >
          Schedule Consultation
        </a>
      </div>
    </div>
  </div>
);
 
// --- Main Component ---
 
export default function Navbar() {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
 
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
 
  return (
    <>
      {/* Google Fonts — move to layout.tsx <head> for production */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap');
      `}</style>
 
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-sm py-2"
            : "bg-transparent py-4"
        }`}
      >
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Logo scrolled={scrolled} />
 
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <NavLink key={link.label} link={link} scrolled={scrolled} />
              ))}
            </div>
 
            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <a
                href="/contact"
                className={`hidden md:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 ${
                  scrolled
                    ? "bg-green-700 text-white hover:bg-green-800 shadow-sm"
                    : "bg-white/15 text-white border border-white/40 hover:bg-white/25 backdrop-blur-sm"
                }`}
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Schedule Consultation
              </a>
 
              {/* Hamburger */}
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className={`md:hidden p-2 rounded-lg transition-colors ${
                  scrolled ? "text-stone-700 hover:bg-stone-100" : "text-white hover:bg-white/10"
                }`}
                aria-label="Toggle menu"
              >
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <path
                    d={mobileOpen ? "M4 4L18 18M18 4L4 18" : "M3 6h16M3 11h16M3 16h16"}
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>
 
          {/* Mobile Dropdown */}
          <div className="relative md:hidden">
            <MobileMenu open={mobileOpen} scrolled={scrolled} onClose={() => setMobileOpen(false)} />
          </div>
        </nav>
      </header>
    </>
  );
}


