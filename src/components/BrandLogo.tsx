import { useId, useState } from "react";
import { SITE_CONFIG } from "../config";

interface BrandLogoProps {
  tone?: "light" | "dark";
  size?: "sm" | "md";
}

export function BrandLogo({ tone = "dark", size = "sm" }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);
  const pathId = useId().replace(/:/g, "");
  const { brand } = SITE_CONFIG;

  const dimensionClass = size === "md" ? "w-14 h-14" : "w-11 h-11";
  const ringBorder =
    tone === "light"
      ? "border-[var(--color-primary)]/80 bg-[#1B120E]"
      : "border-[var(--color-primary)] bg-[#231510]";

  if (brand.logoUrl && !failed) {
    return (
      <span
        className={`relative inline-flex items-center justify-center rounded-full border ${ringBorder} overflow-hidden shrink-0 ${dimensionClass}`}
      >
        <img
          src={brand.logoUrl}
          alt={brand.name}
          width={56}
          height={56}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover rounded-full"
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center rounded-full border ${ringBorder} shrink-0 ${dimensionClass}`}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <path
            id={`ring-${pathId}`}
            d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
          />
        </defs>

        <circle
          cx="50"
          cy="50"
          r="46"
          stroke="#C4A265"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
        <circle
          cx="50"
          cy="50"
          r="25"
          stroke="#C4A265"
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />

        <text
          fill="#E9D3A4"
          fontSize="6.7"
          fontWeight="600"
          letterSpacing="1.1"
          fontFamily="Inter, sans-serif"
        >
          <textPath href={`#ring-${pathId}`} startOffset="2%">
            DRA. VERA CORDEIRO • ESTÉTICA AVANÇADA •
          </textPath>
        </text>

        {/* Minimalist stylized feminine silhouette */}
        <path
          d="M50 33.5c3.2 0 5.4 2.5 5.4 5.7 0 2.6-1.4 4.7-2.7 6.3-.9 1.1-.8 2.4.5 3.2 3.3 2 6.8 5.4 7.3 10.7.2 1.8-.9 3.6-3 3.6H42.5c-2.1 0-3.2-1.8-3-3.6.5-5.3 4-8.7 7.3-10.7 1.3-.8 1.4-2.1.5-3.2-1.3-1.6-2.7-3.7-2.7-6.3 0-3.2 2.2-5.7 5.4-5.7Z"
          stroke="#E9D3A4"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M46.2 35.8c-1.8 2.2-1.9 5.5-.5 8.1"
          stroke="#C4A265"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
