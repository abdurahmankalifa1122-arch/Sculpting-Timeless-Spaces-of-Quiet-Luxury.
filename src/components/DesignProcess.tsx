import {DESIGN_PROCESS_PHASES} from '../data/luxuryCatalog';

export function DesignProcess() {
  return (
    <section
      id="process"
      className="border-b border-[#1C1B19]/12 bg-[#EFECE6] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#C5A059]">
              Design Studio · Turnkey Methodology
            </p>
            <h2 className="font-display mt-3 text-4xl font-normal tracking-[-0.02em] text-[#1C1B19] text-balance sm:text-5xl">
              Four Disciplined Phases from Blueprint to Handover.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#6E6A63]">
            Every commission is governed by a dedicated architectural director
            and single-point procurement team, guaranteeing transparent
            milestones worldwide.
          </p>
        </div>

        {/* 4-Phase Horizontal Timeline */}
        <div className="relative mt-14">
          {/* Desktop Horizontal Architectural Connector */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[18px] hidden h-px bg-[#1C1B19]/15 lg:block"
          />

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {DESIGN_PROCESS_PHASES.map((phase) => (
              <article
                key={phase.number}
                className="relative flex flex-col justify-between border-t border-[#1C1B19]/15 pt-6 lg:border-t-0 lg:pt-0"
              >
                <div>
                  <div className="relative flex items-center justify-between lg:mb-8">
                    <span className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C5A059] bg-[#F9F7F3] font-display text-base font-medium text-[#1C1B19] tabular-nums">
                      {phase.number.replace('.', '')}
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#6E6A63] tabular-nums lg:bg-[#EFECE6] lg:pl-3">
                      {phase.duration}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-2xl font-medium tracking-tight text-[#1C1B19] lg:mt-0">
                    {phase.number} {phase.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#6E6A63]">
                    {phase.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#1C1B19]/12 pt-4">
                  <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#C5A059]">
                    Primary Deliverable
                  </span>
                  <span className="mt-1 block text-xs font-medium text-[#1C1B19]">
                    {phase.deliverable}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
