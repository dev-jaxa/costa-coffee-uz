import React from "react";

export function SnowCap({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 left-0 right-0 z-20 h-6 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1200 32"
        preserveAspectRatio="none"
        className="w-full h-full drop-shadow-[0_3px_6px_rgba(0,0,0,0.22)]"
      >
        <defs>
          <linearGradient id="snowcap-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#DCE8F5" />
          </linearGradient>
        </defs>
        <path
          d="M0,0 L1200,0 L1200,10 C1155,18 1110,8 1060,15 C1010,22 965,9 910,16 C855,23 805,10 750,17 C695,24 645,11 590,18 C535,24 485,10 430,17 C375,24 320,9 265,16 C210,23 155,10 100,17 C55,22 22,14 0,10 Z"
          fill="url(#snowcap-grad)"
        />
      </svg>
    </div>
  );
}

export function FrostCorners() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Top-right delicate frost branch */}
      <svg
        viewBox="0 0 160 120"
        className="absolute top-2 right-0 w-36 h-28 text-white/25"
        fill="none"
      >
        <path
          d="M160 0 L122 38 M138 22 L120 18 M138 22 L142 40 M122 38 L94 46 M108 42 L100 30 M122 38 L112 66 M117 52 L130 56"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="94" cy="46" r="1.8" fill="currentColor" />
        <circle cx="112" cy="66" r="1.5" fill="currentColor" />
        <circle cx="142" cy="40" r="1.2" fill="currentColor" />
      </svg>
      {/* Top-left delicate frost branch */}
      <svg
        viewBox="0 0 160 120"
        className="absolute top-2 left-0 w-32 h-24 text-white/20"
        fill="none"
      >
        <path
          d="M0 0 L34 34 M20 20 L36 16 M20 20 L16 36 M34 34 L58 40 M34 34 L40 58"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="58" cy="40" r="1.5" fill="currentColor" />
        <circle cx="40" cy="58" r="1.5" fill="currentColor" />
      </svg>
    </div>
  );
}
