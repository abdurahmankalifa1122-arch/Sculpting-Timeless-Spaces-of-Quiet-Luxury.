import {useState} from 'react';
import {Menu, X} from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  {label: 'Collections', target: 'collections'},
  {label: 'Bespoke Spaces', target: 'transformation'},
  {label: 'Design Studio', target: 'process'},
  {label: 'Cost Estimator', target: 'estimator'},
  {label: 'Atelier', target: 'atelier'},
];

export function Navbar({onOpenConsultation, onNavigate}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#1C1B19]/12 bg-[#F9F7F3]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 lg:px-12">
        {/* Zone 1: Geometric Monogram + MAHI DECOR Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('top');
          }}
          className="flex shrink-0 items-center gap-3 whitespace-nowrap text-[#1C1B19] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="1"
              y="1"
              width="34"
              height="34"
              rx="6"
              stroke="#1C1B19"
              strokeWidth="1.2"
            />
            <path
              d="M8.5 25V11L14.5 20L20.5 11V25"
              stroke="#1C1B19"
              strokeWidth="1.35"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
            <path
              d="M23.5 11H26C28.7614 11 30.5 13.5 30.5 18C30.5 22.5 28.7614 25 26 25H23.5V11Z"
              stroke="#C5A059"
              strokeWidth="1.35"
            />
          </svg>
          <span className="font-display text-xl font-semibold tracking-[0.06em] sm:text-2xl">
            MAHI DECOR
          </span>
        </a>

        {/* Zone 2: Single-line Editorial Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.target}
              type="button"
              onClick={() => handleLinkClick(link.target)}
              className="group relative shrink-0 cursor-pointer whitespace-nowrap py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#1C1B19]/80 transition-colors duration-200 hover:text-[#1C1B19] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#C5A059] transition-transform duration-200 group-hover:scale-x-100"
              />
            </button>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenConsultation}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-[#C5A059] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#161513] transition-colors duration-200 hover:bg-[#B08B43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1B19] sm:inline-flex"
          >
            Book Private Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1C1B19]/15 text-[#1C1B19] transition-colors hover:border-[#C5A059] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1C1B19]/12 bg-[#F9F7F3] px-6 py-5 lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.target}
                type="button"
                onClick={() => handleLinkClick(link.target)}
                className="flex min-h-[44px] w-full items-center justify-between border-b border-[#1C1B19]/8 py-2 text-left text-xs font-medium uppercase tracking-[0.18em] text-[#1C1B19] transition-colors hover:text-[#B08B43]"
              >
                <span>{link.label}</span>
                <span aria-hidden="true" className="text-[#C5A059]">
                  →
                </span>
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenConsultation();
            }}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#C5A059] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#161513] transition-colors hover:bg-[#B08B43]"
          >
            Book Private Consultation
          </button>
        </div>
      )}
    </header>
  );
}
