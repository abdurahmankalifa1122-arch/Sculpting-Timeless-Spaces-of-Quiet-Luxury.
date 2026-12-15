import {ArrowUpRight} from 'lucide-react';

interface FooterProps {
  onOpenConsultation: () => void;
  onNavigate: (sectionId: string) => void;
}

export function Footer({onOpenConsultation, onNavigate}: FooterProps) {
  return (
    <footer
      id="atelier"
      className="bg-[#161513] pt-20 pb-12 text-[#F9F7F3]"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Top Editorial Invitation */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#F9F7F3]/12 pb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C5A059]">
              The Private Atelier
            </p>
            <h2 className="font-display mt-3 text-4xl font-normal tracking-[-0.02em] text-[#F9F7F3] text-balance sm:text-5xl">
              Commission a Space Built to Outlast Trends.
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenConsultation}
            className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center gap-3 self-start whitespace-nowrap rounded-lg bg-[#C5A059] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#161513] transition-colors duration-200 hover:bg-[#B08B43] lg:self-auto"
          >
            <span>Schedule Studio Briefing</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* 4-Column Architectural Directory */}
        <div className="grid grid-cols-1 gap-10 border-b border-[#F9F7F3]/12 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#C5A059]">
              Flagship Studio
            </p>
            <address className="mt-4 not-italic text-sm leading-relaxed text-[#F9F7F3]/80">
              Via Brera 28, Palazzo Visconti
              <br />
              20121 Milano MI, Italy
              <br />
              Private Viewings by Appointment
            </address>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#C5A059]">
              Satellite Ateliers
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#F9F7F3]/80">
              Mayfair · 14 Mount Street, London
              <br />
              DIFC · Gate Village 04, Dubai
              <br />
              Tribeca · 72 Franklin St, New York
            </p>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#C5A059]">
              Direct Concierge
            </p>
            <div className="mt-4 flex flex-col gap-2 text-sm text-[#F9F7F3]/80">
              <a
                href="mailto:atelier@mahidecor.com"
                className="transition-colors hover:text-[#C5A059]"
              >
                atelier@mahidecor.com
              </a>
              <a
                href="tel:+390289451120"
                className="tabular-nums transition-colors hover:text-[#C5A059]"
              >
                +39 02 8945 1120
              </a>
              <span className="text-xs text-[#F9F7F3]/55">
                Monday – Saturday · 09:30 – 19:00 CET
              </span>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#C5A059]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[#F9F7F3]/80">
              {[
                {label: 'Collections', id: 'collections'},
                {label: 'Bespoke Spaces', id: 'transformation'},
                {label: 'Design Studio', id: 'process'},
                {label: 'Cost Estimator', id: 'estimator'},
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="cursor-pointer transition-colors hover:text-[#C5A059]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Crisp Editorial MAHI DECOR Display Signature & Legal Strip */}
        <div className="pt-12">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <span className="font-display text-4xl font-normal tracking-[0.06em] text-[#F9F7F3] sm:text-6xl lg:text-7xl">
              MAHI DECOR
            </span>
            <p className="text-xs tracking-wide text-[#F9F7F3]/55">
              © {new Date().getFullYear()} MAHI DECOR Interior Architecture. All
              rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
