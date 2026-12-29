/**
 * HandDrawnDoodles Component
 * Renders subtle, low-opacity abstract geometric line sketches floating softly
 * in the background negative space behind content sections.
 */

export default function HandDrawnDoodles() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* 1. Top Right: Concentric Arch Lines */}
      <div className="absolute top-20 -right-12 md:right-8 opacity-[0.07] text-[#C5A059] animate-float-1 transform scale-90 md:scale-110">
        <svg width="200" height="260" viewBox="0 0 120 160" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
          <path d="M20 150 V70 A40 40 0 0 1 100 70 V150" />
          <path d="M35 150 V70 A25 25 0 0 1 85 70 V150" strokeDasharray="3 4" />
          <circle cx="60" cy="70" r="10" />
        </svg>
      </div>

      {/* 2. Top Left: Soft Wave Lines */}
      <div className="absolute top-48 -left-8 md:left-12 opacity-[0.08] text-[#C5A059] animate-float-2">
        <svg width="200" height="220" viewBox="0 0 120 140" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
          <path d="M15 20 Q45 45 25 75 T35 125" />
          <path d="M50 15 Q80 40 60 70 T70 120" />
          <path d="M85 25 Q110 50 92 80 T102 128" strokeDasharray="4 4" />
        </svg>
      </div>

      {/* 3. Mid-Right: Overlapping Minimalist Circles */}
      <div className="absolute top-[38%] right-4 md:right-16 opacity-[0.06] text-[#C5A059] animate-float-3 transform scale-100 md:scale-125">
        <svg width="180" height="180" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="48" cy="52" r="32" />
          <circle cx="72" cy="68" r="28" strokeDasharray="4 3" />
          <line x1="20" y1="95" x2="100" y2="25" />
        </svg>
      </div>

      {/* 4. Mid-Left: Angled Diamond Frame */}
      <div className="absolute top-[58%] -left-10 md:left-10 opacity-[0.07] text-[#C5A059] animate-float-1 transform -rotate-12 scale-90 md:scale-110">
        <svg width="200" height="160" viewBox="0 0 140 120" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
          <polygon points="70,12 124,60 70,108 16,60" />
          <polygon points="70,28 106,60 70,92 34,60" strokeDasharray="3 3" />
          <circle cx="70" cy="60" r="6" />
        </svg>
      </div>

      {/* 5. Lower-Right: Minimalist Dot & Ring Orbit */}
      <div className="absolute top-[75%] right-6 md:right-20 opacity-[0.07] text-[#C5A059] animate-float-2">
        <svg width="180" height="180" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="60" cy="60" r="42" />
          <ellipse cx="60" cy="60" rx="42" ry="18" transform="rotate(-25 60 60)" strokeDasharray="3 3" />
          <circle cx="96" cy="43" r="3.5" fill="currentColor" />
        </svg>
      </div>

      {/* 6. Lower-Left: Horizon Curve */}
      <div className="absolute bottom-24 left-8 md:left-24 opacity-[0.08] text-[#C5A059] animate-float-3 transform scale-110">
        <svg width="200" height="100" viewBox="0 0 160 80" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
          <path d="M10 60 Q80 12 150 60" />
          <path d="M26 68 Q80 30 134 68" strokeDasharray="3 4" />
        </svg>
      </div>
    </div>
  );
}
