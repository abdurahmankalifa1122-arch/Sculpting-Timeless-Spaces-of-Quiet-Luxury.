import {ArrowDownRight, ArrowRight} from 'lucide-react';
import {HERO_IMAGE_URL} from '../data/luxuryCatalog';
import {LuxuryImage} from './LuxuryImage';

interface HeroSectionProps {
  onExploreCollections: () => void;
  onOpenEstimator: () => void;
}

const HERO_METRICS = [
  {value: '140+', label: 'Bespoke Residences'},
  {value: '12', label: 'Design Awards'},
  {value: 'Turnkey', label: 'Global Execution'},
];

export function HeroSection({
  onExploreCollections,
  onOpenEstimator,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden bg-[#161513] text-[#F9F7F3]"
    >
      {/* Full-bleed Architectural Backdrop */}
      <div className="absolute inset-0">
        <LuxuryImage
          src={HERO_IMAGE_URL}
          alt="Moody luxury residential salon with deep obsidian walls, recessed warm brass lighting, walnut millwork, and tactile wool seating"
          className="h-full w-full object-cover object-center"
          fallbackTitle="MAHI DECOR"
          fallbackSubtitle="Bespoke Interior Architecture"
          eager
          darkSurface
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/80"
        />
      </div>

      {/* Main Editorial Copy */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 py-20 lg:px-12 lg:py-24">
        <div className="max-w-4xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C5A059] sm:text-xs">
            BESPOKE INTERIOR ARCHITECTURE &amp; CURATED OBJECTS
          </p>

          <h1
            className="font-display mt-5 font-normal tracking-[-0.02em] text-[#F9F7F3] text-balance"
            style={{
              fontSize: 'clamp(2.75rem, 6vw, 5.5rem)',
              lineHeight: 1.02,
            }}
          >
            Sculpting Timeless Spaces of Quiet Luxury.
          </h1>

          <p className="mt-6 max-w-2xl text-base font-light leading-relaxed text-[#F9F7F3]/85 sm:text-lg">
            Tailored residential sanctuaries, boutique hospitality destinations,
            and executive environments crafted from quarry-direct travertine,
            hand-rubbed bronze, and enduring architectural proportion.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreCollections}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-3 whitespace-nowrap rounded-lg bg-[#C5A059] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#161513] transition-colors duration-200 hover:bg-[#B08B43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9F7F3]"
            >
              <span>Explore Curated Collections</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenEstimator}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-3 whitespace-nowrap rounded-lg border border-[#F9F7F3]/35 bg-[#161513]/45 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F9F7F3] backdrop-blur-md transition-colors duration-200 hover:border-[#C5A059] hover:bg-[#161513]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
            >
              <span>Calculate Project Investment</span>
              <ArrowDownRight className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Metrics Bar */}
      <div className="relative z-10 border-t border-[#F9F7F3]/15 bg-[#161513]/65 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-[#F9F7F3]/12 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-12">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="flex items-baseline justify-between gap-4 py-5 sm:justify-start sm:px-6 sm:first:pl-0 sm:last:pr-0"
            >
              <span className="font-display text-2xl font-medium tracking-tight text-[#C5A059] tabular-nums sm:text-3xl">
                {metric.value}
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F9F7F3]/80">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
