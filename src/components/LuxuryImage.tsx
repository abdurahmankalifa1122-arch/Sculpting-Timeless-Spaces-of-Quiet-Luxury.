import {useState} from 'react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  eager?: boolean;
  darkSurface?: boolean;
}

export function LuxuryImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'MAHI DECOR',
  fallbackSubtitle = 'Architectural Study',
  eager = false,
  darkSurface = false,
}: LuxuryImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6 text-center ${
          darkSurface
            ? 'bg-gradient-to-br from-[#1C1A17] via-[#161513] to-[#26221C] text-[#F9F7F3]'
            : 'bg-gradient-to-br from-[#EFECE6] via-[#E5E0D6] to-[#D8D1C4] text-[#1C1B19]'
        } ${className}`}
      >
        <svg
          width="56"
          height="56"
          viewBox="0 0 56 56"
          fill="none"
          aria-hidden="true"
          className="mb-4 opacity-50"
        >
          <rect
            x="6"
            y="6"
            width="44"
            height="44"
            rx="4"
            stroke="#C5A059"
            strokeWidth="1"
          />
          <path
            d="M16 44V26C16 19.3726 21.3726 14 28 14C34.6274 14 40 19.3726 40 26V44"
            stroke="#C5A059"
            strokeWidth="1"
          />
          <line
            x1="28"
            y1="14"
            x2="28"
            y2="44"
            stroke="#C5A059"
            strokeWidth="0.75"
            strokeDasharray="2 3"
          />
        </svg>
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#C5A059]">
          {fallbackSubtitle}
        </span>
        <span className="font-display mt-1.5 text-xl font-medium tracking-tight">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
