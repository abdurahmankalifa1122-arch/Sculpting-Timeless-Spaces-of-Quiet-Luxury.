import {useCallback, useRef, useState} from 'react';
import {MoveHorizontal} from 'lucide-react';
import {
  AFTER_TRANSFORMED_IMAGE_URL,
  BEFORE_SHELL_IMAGE_URL,
} from '../data/luxuryCatalog';
import {LuxuryImage} from './LuxuryImage';

export function TransformationSlider() {
  const [sliderPosition, setSliderPosition] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, Math.round(rawPct * 10) / 10));
    setSliderPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture already released
      }
      setIsDragging(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <section
      id="transformation"
      className="border-b border-[#1C1B19]/12 bg-[#F9F7F3] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#C5A059]">
              Bespoke Spaces · Spatial Transformation
            </p>
            <h2 className="font-display mt-3 text-4xl font-normal tracking-[-0.02em] text-[#1C1B19] text-balance sm:text-5xl">
              From Raw Architectural Shell to Lived-In Monograph.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#6E6A63]">
              Drag the Champagne Gold divider across the canvas to compare an
              unfinishing structural envelope against MAHI DECOR&apos;s
              completed limestone fireplace, custom millwork, and curated
              upholstery suite.
            </p>
          </div>
        </div>

        {/* Interactive Split-Screen Comparison Canvas */}
        <div className="mt-10">
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label="Before and after architectural interior comparison slider"
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(sliderPosition)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="relative aspect-[16/10] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl border border-[#1C1B19]/15 bg-[#161513] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059] sm:aspect-[16/9]"
          >
            {/* AFTER Layer (Base Full Width) */}
            <LuxuryImage
              src={AFTER_TRANSFORMED_IMAGE_URL}
              alt="Completed MAHI DECOR luxury living salon with limestone fireplace, linen sofas, and European oak flooring"
              fallbackTitle="Completed Luxury Residence"
              fallbackSubtitle="After Intervention"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              darkSurface
            />

            {/* BEFORE Layer (Clipped via clip-path so neither image stretches) */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{
                clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
              }}
            >
              <LuxuryImage
                src={BEFORE_SHELL_IMAGE_URL}
                alt="Pre-transformation raw plaster and structural masonry architectural shell"
                fallbackTitle="Raw Architectural Shell"
                fallbackSubtitle="Before Intervention"
                className="h-full w-full object-cover grayscale-[45%] contrast-95"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#161513]/15"
              />
            </div>

            {/* Subtle Top Contrast Scrim for Corner Labels */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/55 to-transparent"
            />

            {/* Corner Typographic State Labels */}
            <div className="pointer-events-none absolute left-5 top-5 z-10 sm:left-7 sm:top-6">
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#F9F7F3]">
                Before · Raw Architectural Shell
              </span>
            </div>
            <div className="pointer-events-none absolute right-5 top-5 z-10 text-right sm:right-7 sm:top-6">
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C5A059]">
                After · MAHI DECOR Turnkey
              </span>
            </div>

            {/* Draggable Champagne Gold Handle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 z-20 w-[2px] -translate-x-1/2 bg-[#C5A059] shadow-[0_0_16px_rgba(22,21,19,0.5)]"
              style={{left: `${sliderPosition}%`}}
            >
              <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F9F7F3] bg-[#C5A059] text-[#161513] shadow-lg transition-transform duration-150">
                <MoveHorizontal className="h-5 w-5" />
              </div>
            </div>
          </div>

          {/* Quick View Presets & Project Spec Strip */}
          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#1C1B19]/10 pt-5 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6E6A63]">
              <span className="font-medium text-[#1C1B19]">
                Case Study: Mayfair Limestone Salon
              </span>
              <span aria-hidden="true">·</span>
              <span>Structural Plaster Remediation</span>
              <span aria-hidden="true">·</span>
              <span>2,400K Concealed Architectural Lighting</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">18 Weeks</span>
            </div>

            <div className="flex items-center gap-2">
              {[
                {label: 'Raw Shell', value: 12},
                {label: '50 / 50 Split', value: 50},
                {label: 'Finished Salon', value: 88},
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setSliderPosition(preset.value)}
                  className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                    Math.abs(sliderPosition - preset.value) < 6
                      ? 'bg-[#161513] text-[#F9F7F3]'
                      : 'bg-[#EFECE6] text-[#1C1B19]/80 hover:bg-[#E5E0D6]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
