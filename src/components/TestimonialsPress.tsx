import {useState} from 'react';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import {CLIENT_TESTIMONIALS} from '../data/luxuryCatalog';

export function TestimonialsPress() {
  const [activeIndex, setActiveIndex] = useState(0);

  const current = CLIENT_TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? CLIENT_TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === CLIENT_TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      aria-label="Client Testimonials and Architectural Press"
      className="border-b border-[#1C1B19]/12 bg-[#EFECE6] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Header & Controls */}
          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#C5A059]">
              Client Perspectives
            </p>
            <h2 className="font-display mt-3 text-4xl font-normal tracking-[-0.02em] text-[#1C1B19] text-balance">
              Trusted by Collectors, Principals &amp; Hoteliers.
            </h2>

            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#1C1B19]/18 bg-[#F9F7F3] text-[#1C1B19] transition-colors hover:border-[#C5A059] hover:text-[#B08B43]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#1C1B19]/18 bg-[#F9F7F3] text-[#1C1B19] transition-colors hover:border-[#C5A059] hover:text-[#B08B43]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <span className="ml-2 text-xs font-medium tracking-[0.14em] text-[#6E6A63] tabular-nums">
                0{activeIndex + 1} / 0{CLIENT_TESTIMONIALS.length}
              </span>
            </div>
          </div>

          {/* Right Editorial Pull-Quote */}
          <div className="rounded-2xl border border-[#1C1B19]/12 bg-[#F9F7F3] p-7 sm:p-10 lg:col-span-8">
            <blockquote className="font-display text-2xl font-normal italic leading-snug text-[#1C1B19] sm:text-3xl">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#1C1B19]/12 pt-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-semibold text-[#1C1B19]">
                  {current.author}
                </p>
                <p className="mt-0.5 text-xs text-[#6E6A63]">{current.role}</p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs font-medium text-[#1C1B19]">
                  {current.project}
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-[#C5A059]">
                  {current.outcome}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Monochrome SVG Architectural Press Marks */}
        <div className="mt-16 border-t border-[#1C1B19]/12 pt-10">
          <p className="text-center text-[10px] font-medium uppercase tracking-[0.22em] text-[#6E6A63]">
            Selected Features &amp; Editorial Press
          </p>
          <div className="mt-8 grid grid-cols-2 items-center justify-items-center gap-8 text-[#1C1B19]/65 sm:grid-cols-3 lg:grid-cols-5">
            {/* Architectural Digest */}
            <svg
              viewBox="0 0 210 32"
              className="h-6 w-auto"
              role="img"
              aria-label="Architectural Digest"
            >
              <text
                x="105"
                y="22"
                textAnchor="middle"
                fill="currentColor"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontSize="16"
                letterSpacing="3.2"
              >
                ARCHITECTURAL DIGEST
              </text>
            </svg>

            {/* Elle Decor */}
            <svg
              viewBox="0 0 150 32"
              className="h-6 w-auto"
              role="img"
              aria-label="Elle Decor"
            >
              <text
                x="75"
                y="22"
                textAnchor="middle"
                fill="currentColor"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontSize="18"
                letterSpacing="4"
              >
                ELLE DECOR
              </text>
            </svg>

            {/* Wallpaper* */}
            <svg
              viewBox="0 0 150 32"
              className="h-6 w-auto"
              role="img"
              aria-label="Wallpaper"
            >
              <text
                x="75"
                y="22"
                textAnchor="middle"
                fill="currentColor"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="15"
                fontWeight="500"
                letterSpacing="2.5"
              >
                WALLPAPER*
              </text>
            </svg>

            {/* Frame */}
            <svg
              viewBox="0 0 130 32"
              className="h-6 w-auto"
              role="img"
              aria-label="Frame Magazine"
            >
              <rect
                x="18"
                y="4"
                width="94"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <text
                x="65"
                y="20"
                textAnchor="middle"
                fill="currentColor"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="12"
                fontWeight="600"
                letterSpacing="4"
              >
                FRAME
              </text>
            </svg>

            {/* Sight Unseen */}
            <svg
              viewBox="0 0 160 32"
              className="col-span-2 h-6 w-auto sm:col-span-1"
              role="img"
              aria-label="Sight Unseen"
            >
              <text
                x="80"
                y="22"
                textAnchor="middle"
                fill="currentColor"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontStyle="italic"
                fontSize="18"
                letterSpacing="1.8"
              >
                Sight Unseen
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
