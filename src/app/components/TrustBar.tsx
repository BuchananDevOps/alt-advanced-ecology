type TrustBadge = {
  icon: React.ReactNode;
  label: string;
  sub: string;
};

export const trustBadges: TrustBadge[] = [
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
 
export default function TrustBar({ mounted }: { mounted: boolean }) {
  return (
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
      )
  }