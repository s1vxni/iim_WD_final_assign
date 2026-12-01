import { useState } from "react";
import { Coffee } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

function JasmineTeaArtwork({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Warm Jasmine Green Tea served in clear glass cup"
      className={`relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1E2219] via-[#141610] to-[#0D0A08] overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(200,155,110,0.16),transparent_65%)]"
      />
      <svg
        viewBox="0 0 240 180"
        className="w-full h-full max-w-[260px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Dark slate coaster */}
        <ellipse cx="120" cy="144" rx="68" ry="12" fill="#0B0907" stroke="#D4A373" strokeOpacity="0.28" />
        {/* Glass teapot / cup */}
        <path
          d="M78 72H162L153 132C151.5 140 144 145 135 145H105C96 145 88.5 140 87 132L78 72Z"
          fill="#2B301E"
          fillOpacity="0.72"
          stroke="#E2B887"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        {/* Golden green tea surface */}
        <ellipse cx="120" cy="84" rx="39" ry="7" fill="#C4B454" fillOpacity="0.48" />
        {/* Cup handle */}
        <path
          d="M160 84H172C179 84 184 90 184 98C184 106 179 112 172 112H157"
          stroke="#E2B887"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Floating jasmine blossom & tea leaves */}
        <ellipse cx="112" cy="84" rx="6" ry="2.5" transform="rotate(-14 112 84)" fill="#7A9A5B" />
        <ellipse cx="131" cy="85" rx="5.5" ry="2.2" transform="rotate(18 131 85)" fill="#8CAB6A" />
        <circle cx="121" cy="83" r="3" fill="#F5EFE6" fillOpacity="0.9" />
        {/* Delicate steam */}
        <path d="M106 60C106 52 112 49 112 41" stroke="#E2B887" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M122 57C122 48 128 45 128 36" stroke="#E2B887" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M137 61C137 53 142 50 142 43" stroke="#E2B887" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
        {/* Sprig beside cup */}
        <path d="M52 146C60 138 69 135 79 136" stroke="#7A9A5B" strokeWidth="1.5" strokeLinecap="round" />
        <ellipse cx="64" cy="133" rx="6" ry="3" transform="rotate(-25 64 133)" fill="#7A9A5B" fillOpacity="0.85" />
      </svg>
    </div>
  );
}

function EspressoTonicArtwork({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Citrus Espresso Tonic layered in chilled highball glass"
      className={`relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#231811] via-[#150F0B] to-[#0C0907] overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(226,184,135,0.18),transparent_62%)]"
      />
      <svg
        viewBox="0 0 240 180"
        className="w-full h-full max-w-[260px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Slate stone base */}
        <ellipse cx="120" cy="154" rx="62" ry="10" fill="#0B0907" stroke="#D4A373" strokeOpacity="0.28" />
        {/* Highball glass */}
        <path
          d="M90 36H150L144 148C144 151 141 154 137 154H103C99 154 96 151 96 148L90 36Z"
          fill="#1B130E"
          fillOpacity="0.55"
          stroke="#E2B887"
          strokeOpacity="0.6"
          strokeWidth="1.5"
        />
        {/* Sparkling golden tonic bottom layer */}
        <path
          d="M95 86H145L143 148C143 150 140 152 137 152H103C100 152 97 150 97 148L95 86Z"
          fill="#D4A373"
          fillOpacity="0.28"
        />
        {/* Dark espresso top float */}
        <path d="M92 52H148L145 86H95L92 52Z" fill="#2E1B11" fillOpacity="0.92" />
        {/* Citrus wheel garnish */}
        <circle cx="145" cy="50" r="14" fill="#E89E3C" fillOpacity="0.9" stroke="#F5EFE6" strokeOpacity="0.7" strokeWidth="1.5" />
        <circle cx="145" cy="50" r="9" fill="#F2B857" fillOpacity="0.75" />
        {/* Ice cubes & tonic bubbles */}
        <rect x="104" y="64" width="16" height="16" rx="3" transform="rotate(8 104 64)" fill="#F5EFE6" fillOpacity="0.16" stroke="#F5EFE6" strokeOpacity="0.25" />
        <rect x="122" y="72" width="14" height="14" rx="3" transform="rotate(-10 122 72)" fill="#F5EFE6" fillOpacity="0.14" stroke="#F5EFE6" strokeOpacity="0.25" />
        <circle cx="109" cy="112" r="2" fill="#F5EFE6" fillOpacity="0.5" />
        <circle cx="128" cy="126" r="1.8" fill="#F5EFE6" fillOpacity="0.45" />
        <circle cx="117" cy="136" r="2.2" fill="#F5EFE6" fillOpacity="0.4" />
        {/* Straw */}
        <line x1="132" y1="22" x2="118" y2="140" stroke="#C89B6E" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function SafeImage({
  src,
  alt,
  className = "",
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (src === "art:jasmine-tea") {
    return <JasmineTeaArtwork className={className} />;
  }

  if (src === "art:espresso-tonic") {
    return <EspressoTonicArtwork className={className} />;
  }

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#231A15] via-[#18120E] to-[#120D0A] text-[#C89B6E]/80 p-4 text-center ${className}`}
      >
        <Coffee className="w-8 h-8 mb-2 stroke-[1.5]" aria-hidden="true" />
        <span className="text-xs font-medium text-[#B8ADA2] line-clamp-2 max-w-[180px]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
