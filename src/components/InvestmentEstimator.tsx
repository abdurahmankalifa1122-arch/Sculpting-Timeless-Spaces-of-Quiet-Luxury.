import {useMemo, useState} from 'react';
import {ArrowRight, Check} from 'lucide-react';
import type {
  ConsultationPrefill,
  DesignTier,
  SpaceType,
} from '../data/luxuryCatalog';

interface InvestmentEstimatorProps {
  onLockEstimate: (prefill: ConsultationPrefill) => void;
}

const SPACE_TYPES: {label: SpaceType; multiplier: number; note: string}[] = [
  {
    label: 'Penthouse / Villa',
    multiplier: 1.25,
    note: 'Multi-zone private residence with custom stone & joinery',
  },
  {
    label: 'Luxury Residence',
    multiplier: 1.0,
    note: 'Apartment, townhouse, or primary residential floorplate',
  },
  {
    label: 'Boutique Hotel / Lounge',
    multiplier: 1.35,
    note: 'Hospitality grade acoustics, lighting & public reception',
  },
  {
    label: 'Executive Office',
    multiplier: 1.1,
    note: 'Boardroom, private gallery lounge & acoustic millwork',
  },
];

const DESIGN_TIERS: {
  label: DesignTier;
  ratePerSqm: number;
  baseWeeks: number;
  summary: string;
  deliverables: string[];
}[] = [
  {
    label: 'Curated Styling',
    ratePerSqm: 220,
    baseWeeks: 8,
    summary: 'Bespoke furniture, textiles, art curation & ambient lighting.',
    deliverables: [
      'Spatial layout & furniture circulation dossier',
      'Custom upholstery, rug & window drapery sourcing',
      'Decorative lighting & sculptural object placement',
      'White-glove delivery & final salon styling',
    ],
  },
  {
    label: 'Full Interior Architecture',
    ratePerSqm: 440,
    baseWeeks: 14,
    summary: 'Architectural millwork, natural stone surfaces & lighting design.',
    deliverables: [
      'Full 8K 3D spatial visualization & physical material coffret',
      'Custom kitchen, bath & wall millwork engineering',
      'Quarry-direct travertine, marble & bronze surface schedules',
      '2400K architectural lighting & contractor coordination',
    ],
  },
  {
    label: 'Bespoke Turnkey Estate',
    ratePerSqm: 720,
    baseWeeks: 20,
    summary: 'Complete end-to-end architectural direction, art & custom fabrication.',
    deliverables: [
      'Dedicated Architectural Director & on-site project stewardship',
      'One-of-one commissioned furniture & artisan bronze metalwork',
      'Gallery-grade art advisory & acoustic wall engineering',
      'Insured global logistics & white-glove estate handover',
    ],
  },
];

function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function InvestmentEstimator({
  onLockEstimate,
}: InvestmentEstimatorProps) {
  const [spaceType, setSpaceType] = useState<SpaceType>('Penthouse / Villa');
  const [areaSqm, setAreaSqm] = useState<number>(240);
  const [designTier, setDesignTier] = useState<DesignTier>(
    'Full Interior Architecture'
  );

  const estimate = useMemo(() => {
    const spaceConfig =
      SPACE_TYPES.find((s) => s.label === spaceType) || SPACE_TYPES[0];
    const tierConfig =
      DESIGN_TIERS.find((t) => t.label === designTier) || DESIGN_TIERS[1];

    const rawCenter = Math.max(
      12500,
      Math.round((areaSqm * tierConfig.ratePerSqm * spaceConfig.multiplier) / 500) * 500
    );
    const lowEstimate = Math.max(10000, Math.round((rawCenter * 0.88) / 500) * 500);
    const highEstimate = Math.round((rawCenter * 1.15) / 500) * 500;

    const areaWeekOffset = Math.floor(areaSqm / 110) * 2;
    const minWeeks = tierConfig.baseWeeks + areaWeekOffset;
    const maxWeeks = minWeeks + 4;

    return {
      lowEstimate,
      highEstimate,
      minWeeks,
      maxWeeks,
      deliverables: tierConfig.deliverables,
      tierSummary: tierConfig.summary,
    };
  }, [spaceType, areaSqm, designTier]);

  const formattedRange = `${formatUsd(estimate.lowEstimate)} – ${formatUsd(
    estimate.highEstimate
  )}`;

  return (
    <section
      id="estimator"
      className="border-b border-[#1C1B19]/12 bg-[#F9F7F3] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#C5A059]">
            Cost Estimator · Transparent Commission Scope
          </p>
          <h2 className="font-display mt-3 text-4xl font-normal tracking-[-0.02em] text-[#1C1B19] text-balance sm:text-5xl">
            Interior Investment &amp; Tier Calculator.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#6E6A63]">
            Configure your property typology, spatial footprint, and scope of
            architectural intervention to preview an indicative turnkey budget
            and execution timeline.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Configuration Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#1C1B19]/12 bg-[#EFECE6] p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-8">
              {/* 1. Space Type */}
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#1C1B19]">
                  01. Select Space Typology
                </span>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {SPACE_TYPES.map((item) => {
                    const active = spaceType === item.label;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setSpaceType(item.label)}
                        className={`flex cursor-pointer flex-col items-start rounded-xl border p-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] ${
                          active
                            ? 'border-[#161513] bg-[#161513] text-[#F9F7F3]'
                            : 'border-[#1C1B19]/12 bg-[#F9F7F3] text-[#1C1B19] hover:border-[#C5A059]'
                        }`}
                      >
                        <span className="text-xs font-semibold uppercase tracking-[0.12em]">
                          {item.label}
                        </span>
                        <span
                          className={`mt-1.5 text-xs leading-snug ${
                            active ? 'text-[#F9F7F3]/75' : 'text-[#6E6A63]'
                          }`}
                        >
                          {item.note}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Square Meterage Slider */}
              <div className="border-t border-[#1C1B19]/12 pt-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="area-sqm-slider"
                    className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#1C1B19]"
                  >
                    02. Spatial Footprint
                  </label>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-3xl font-medium text-[#1C1B19] tabular-nums">
                      {areaSqm} m²
                    </span>
                    <span className="text-xs text-[#6E6A63] tabular-nums">
                      (≈ {Math.round(areaSqm * 10.764).toLocaleString()} sq ft)
                    </span>
                  </div>
                </div>

                <div className="mt-5">
                  <input
                    id="area-sqm-slider"
                    type="range"
                    min={50}
                    max={800}
                    step={10}
                    value={areaSqm}
                    onChange={(e) => setAreaSqm(Number(e.target.value))}
                    className="mahi-range"
                  />
                  <div className="mt-2.5 flex justify-between text-[11px] text-[#6E6A63] tabular-nums">
                    <span>50 m²</span>
                    <span>250 m²</span>
                    <span>500 m²</span>
                    <span>800 m²</span>
                  </div>
                </div>
              </div>

              {/* 3. Design Tier */}
              <div className="border-t border-[#1C1B19]/12 pt-7">
                <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#1C1B19]">
                  03. Architectural &amp; Curation Tier
                </span>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {DESIGN_TIERS.map((tier) => {
                    const active = designTier === tier.label;
                    return (
                      <button
                        key={tier.label}
                        type="button"
                        onClick={() => setDesignTier(tier.label)}
                        className={`flex cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] ${
                          active
                            ? 'border-[#C5A059] bg-[#F9F7F3] ring-1 ring-[#C5A059]'
                            : 'border-[#1C1B19]/12 bg-[#F9F7F3]/70 hover:border-[#1C1B19]/30'
                        }`}
                      >
                        <span className="text-xs font-semibold tracking-tight text-[#1C1B19]">
                          {tier.label}
                        </span>
                        <span className="mt-2 text-[11px] leading-relaxed text-[#6E6A63]">
                          {tier.summary}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Live Output Dossier */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#161513] p-6 text-[#F9F7F3] sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-[#F9F7F3]/12 pb-4">
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#C5A059]">
                  Indicative Investment Summary
                </span>
                <span className="text-xs text-[#F9F7F3]/70 tabular-nums">
                  {areaSqm} m² · {spaceType}
                </span>
              </div>

              <div className="mt-6">
                <span className="block text-xs uppercase tracking-[0.14em] text-[#F9F7F3]/65">
                  Estimated Project Investment
                </span>
                <p className="font-display mt-2 text-4xl font-normal tracking-tight text-[#F9F7F3] tabular-nums sm:text-[2.75rem]">
                  {formattedRange}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-y border-[#F9F7F3]/12 py-5">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-[#F9F7F3]/60">
                    Selected Tier
                  </span>
                  <span className="mt-1 block text-sm font-medium text-[#F9F7F3]">
                    {designTier}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-[#F9F7F3]/60">
                    Estimated Timeline
                  </span>
                  <span className="mt-1 block text-sm font-medium text-[#C5A059] tabular-nums">
                    {estimate.minWeeks} – {estimate.maxWeeks} Weeks
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F9F7F3]/70">
                  Included Deliverables Breakdown
                </span>
                <ul className="mt-4 space-y-3">
                  {estimate.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#F9F7F3]/85"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6">
              <button
                type="button"
                onClick={() =>
                  onLockEstimate({
                    service: `${spaceType} — ${designTier}`,
                    budgetTier: formattedRange,
                    projectNotes: `Estimated scope: ${spaceType}, ${areaSqm} m², ${designTier} tier (${estimate.minWeeks}–${estimate.maxWeeks} weeks).`,
                  })
                }
                className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#C5A059] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#161513] transition-colors duration-200 hover:bg-[#B08B43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9F7F3]"
              >
                <span>Lock This Estimate &amp; Request Proposal</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="mt-3 text-center text-[11px] text-[#F9F7F3]/55">
                Includes complimentary preliminary spatial audit with our Lead
                Director.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
