import React from "react";

export function CostaLogo({
  compact = false,
  inverted = false,
}: {
  compact?: boolean;
  inverted?: boolean;
}) {
  const bg = inverted ? "#FFFFFF" : "#6B1831";
  const fg = inverted ? "#6B1831" : "#FFFFFF";

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Mocha Italia Signature Taste Stamp SVG */}
      <svg
        viewBox="0 0 100 100"
        className="w-11 h-11 md:w-12 md:h-12 shrink-0 drop-shadow-xs"
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="48" fill={bg} />
        <defs>
          <path id={`topArc-${inverted ? "inv" : "def"}`} d="M 18,50 A 32,32 0 1,1 82,50" />
          <path id={`botArc-${inverted ? "inv" : "def"}`} d="M 15,53 A 35,35 0 0,0 85,53" />
        </defs>

        <text
          fill={fg}
          fontSize="10.2"
          fontWeight="700"
          letterSpacing="2.1"
          fontFamily="sans-serif"
        >
          <textPath
            href={`#topArc-${inverted ? "inv" : "def"}`}
            startOffset="50%"
            textAnchor="middle"
          >
            MOCHA ITALIA
          </textPath>
        </text>

        <circle cx="14" cy="50" r="2.3" fill={fg} />
        <circle cx="86" cy="50" r="2.3" fill={fg} />

        <text
          fill={fg}
          fontSize="8.8"
          fontWeight="700"
          letterSpacing="1.6"
          fontFamily="sans-serif"
        >
          <textPath
            href={`#botArc-${inverted ? "inv" : "def"}`}
            startOffset="50%"
            textAnchor="middle"
          >
            SIGNATURE TASTE
          </textPath>
        </text>

        {/* Three center coffee beans */}
        <g fill={fg}>
          <ellipse cx="40" cy="48" rx="6.2" ry="9.5" transform="rotate(-18 40 48)" />
          <path
            d="M38.5 41.2c1.4 4.2 1.4 9.5 0 13.6"
            stroke={bg}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <ellipse cx="58" cy="44" rx="6.4" ry="9.8" transform="rotate(14 58 44)" />
          <path
            d="M58.4 36.8c-1.2 4.4-1.2 10 0 14.4"
            stroke={bg}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <ellipse cx="49" cy="58" rx="6.4" ry="9.6" transform="rotate(32 49 58)" />
          <path
            d="M51.2 51.4c-1.8 4.1-2.8 9.2-2.2 13.4"
            stroke={bg}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </g>
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-headline font-bold tracking-[0.06em] text-[17px] md:text-[19px] uppercase ${
            inverted ? "text-white" : "text-[#6B1831]"
          }`}
        >
          COSTA COFFEE
        </span>
        {!compact && (
          <span
            className={`font-body text-[10px] font-semibold tracking-[0.16em] uppercase mt-0.5 ${
              inverted ? "text-[#F2E2DA]" : "text-[#8C3447]"
            }`}
          >
            Oʻzbekiston
          </span>
        )}
      </div>
    </div>
  );
}
