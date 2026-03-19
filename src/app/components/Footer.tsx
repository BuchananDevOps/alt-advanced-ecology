"use client";
 
// ---------------------------------------------------------------------------
// Footer — Advanced Ecology LLC
// ---------------------------------------------------------------------------
 
const FooterLogo = () => (
  <a href="/" className="inline-flex items-center gap-3 group" aria-label="Advanced Ecology Home">
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M18 3C18 3 6 12 6 21C6 27.627 11.373 33 18 33C24.627 33 30 27.627 30 21C30 12 18 3 18 3Z"
        fill="url(#leafGradFooter)"
      />
      <path
        d="M18 33C18 18 28 12 28 12"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.6"
      />
      <defs>
        <linearGradient id="leafGradFooter" x1="18" y1="3" x2="18" y2="33" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
      </defs>
    </svg>
    <div className="flex flex-col leading-none gap-0.5">
      <span
        className="text-white font-bold text-[15px] tracking-tight group-hover:text-green-300 transition-colors duration-200"
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      >
        Advanced Ecology
      </span>
      <span
        className="text-[9px] font-medium uppercase tracking-[0.18em] text-green-500"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        Natural Resource Management
      </span>
    </div>
  </a>
);
 
const FacebookIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor" width="22" height="22">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16 8.05C16 3.603 12.418 0 8 0S0 3.604 0 8.05c0 4.016 2.926 7.346 6.75 7.95v-5.624H4.718V8.05H6.75V6.276c0-2.017 1.194-3.131 3.022-3.131.875 0 1.79.157 1.79.157v1.98h-1.008c-.994 0-1.304.62-1.304 1.257v1.51h2.219l-.355 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.95z"
    />
  </svg>
);
 
const InstagramIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor" width="22" height="22">
    <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.374.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z" />
  </svg>
);
 
export default function Footer() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
        .footer-contact-link { transition: color 0.2s ease; }
        .footer-contact-link:hover { color: #4ade80; }
        .footer-social-btn { transition: all 0.2s ease; color: rgba(255,255,255,0.45); }
        .footer-social-btn:hover { color: #4ade80; transform: translateY(-2px); }
      `}</style>
 
      <footer
        className="w-full"
        style={{
          background: "#090f0a",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
 
        {/* ── Main body — content constrained to match navbar ── */}
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8">
 
            {/* ── Left: Logo + contact ── */}
            <div className="flex flex-col gap-5">
              <FooterLogo />
 
              <div className="flex flex-col gap-2.5">
                <a
                  href="tel:3022301265"
                  className="footer-contact-link text-sm"
                  style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}
                >
                  <span style={{ color: "rgba(255,255,255,0.25)", fontWeight: 600 }}>Phone: </span>
                  (302) 230-1265
                </a>
                <a
                  href="mailto:cory@advancedecologyllc.com"
                  className="footer-contact-link text-sm"
                  style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}
                >
                  <span style={{ color: "rgba(255,255,255,0.25)", fontWeight: 600 }}>Email: </span>
                  cory@advancedecologyllc.com
                </a>
                <a
                  href="https://maps.google.com/?q=1670+Porter+Rd+Bear+DE+19701"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-contact-link text-sm"
                  style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}
                >
                  <span style={{ color: "rgba(255,255,255,0.25)", fontWeight: 600 }}>Address: </span>
                  1670 Porter Rd Unit B3, Bear, DE 19701
                </a>
              </div>
            </div>
 
            {/* ── Right: Social icons ── */}
            <div className="flex items-center gap-5 sm:pt-1">
              <a
                href="https://www.facebook.com/AdvancedEcologyllc/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit us on Facebook"
                className="footer-social-btn"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://www.instagram.com/advancedecologyllc/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit us on Instagram"
                className="footer-social-btn"
              >
                <InstagramIcon />
              </a>
            </div>
 
          </div>
        </div>
 
        {/* ── Bottom copyright bar ── */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p
              className="text-[11px]"
              style={{ color: "rgba(255,255,255,0.2)", fontFamily: "'DM Sans', sans-serif" }}
            >
              © 2026 Advanced Ecology LLC. All rights reserved.
            </p>
            <p
              className="text-[11px]"
              style={{ color: "rgba(255,255,255,0.15)", fontFamily: "'DM Sans', sans-serif" }}
            >
              Designed &amp; Developed by{" "}
              <a
                href="https://buchanancomputer.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-link"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                Buchanan Computer
              </a>
            </p>
          </div>
        </div>
 
      </footer>
    </>
  );
}