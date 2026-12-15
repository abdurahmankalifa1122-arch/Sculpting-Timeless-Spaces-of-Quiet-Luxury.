import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {
  COLLECTION_CATEGORIES,
  COLLECTION_ITEMS,
  type CollectionCategory,
  type CollectionItem,
} from '../data/luxuryCatalog';
import {LuxuryImage} from './LuxuryImage';

interface CollectionsLookbookProps {
  onInspectItem: (item: CollectionItem) => void;
}

export function CollectionsLookbook({
  onInspectItem,
}: CollectionsLookbookProps) {
  const [activeCategory, setActiveCategory] =
    useState<CollectionCategory>('All Spaces');

  const filteredItems =
    activeCategory === 'All Spaces'
      ? COLLECTION_ITEMS
      : COLLECTION_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="collections"
      className="border-b border-[#1C1B19]/12 bg-[#F9F7F3] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#C5A059]">
              Curated Collections &amp; Lookbook
            </p>
            <h2 className="font-display mt-3 text-4xl font-normal tracking-[-0.02em] text-[#1C1B19] text-balance sm:text-5xl">
              Monographs in Stone, Brass, and Tailored Silence.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#6E6A63]">
            Six recent architectural commissions and bespoke object editions.
            Inspect material specifications, proportions, and turnkey investment
            notes for any space.
          </p>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter interior collections by category"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#1C1B19]/12 pb-6"
        >
          {COLLECTION_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] ${
                  isActive
                    ? 'bg-[#161513] text-[#F9F7F3]'
                    : 'bg-[#EFECE6] text-[#1C1B19]/75 hover:bg-[#E5E0D6] hover:text-[#1C1B19]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12">
          {filteredItems.map((item, idx) => {
            // Asymmetric editorial rhythm when viewing All Spaces
            let spanClass = 'lg:col-span-4';
            let aspectClass = 'aspect-[4/3]';

            if (activeCategory === 'All Spaces') {
              if (idx === 0) {
                spanClass = 'lg:col-span-7';
                aspectClass = 'aspect-[16/11]';
              } else if (idx === 1) {
                spanClass = 'lg:col-span-5';
                aspectClass = 'aspect-[4/3] lg:aspect-[10/9]';
              } else if (idx === 2) {
                spanClass = 'lg:col-span-5';
                aspectClass = 'aspect-[4/3]';
              } else if (idx === 3) {
                spanClass = 'lg:col-span-7';
                aspectClass = 'aspect-[16/10]';
              } else {
                spanClass = 'lg:col-span-6';
                aspectClass = 'aspect-[16/10]';
              }
            } else {
              spanClass =
                filteredItems.length === 1 ? 'lg:col-span-8' : 'lg:col-span-6';
              aspectClass = 'aspect-[16/10]';
            }

            return (
              <article
                key={item.id}
                className={`group flex flex-col justify-between ${spanClass}`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onInspectItem(item)}
                    className={`relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-[#1C1B19]/12 bg-[#EFECE6] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059] ${aspectClass}`}
                    aria-label={`View architectural details for ${item.title}`}
                  >
                    <LuxuryImage
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      fallbackSubtitle={item.category}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/8"
                    />
                  </button>

                  {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
                  <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#6E6A63]">
                    <span className="text-[#C5A059]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.year}</span>
                  </div>

                  <div className="mt-2 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-medium tracking-tight text-[#1C1B19] sm:text-3xl">
                      {item.title}
                    </h3>
                    <span className="shrink-0 text-xs font-medium text-[#1C1B19] tabular-nums">
                      {item.investmentRange}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-[#6E6A63]">{item.materials}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#1C1B19]/10 pt-4">
                  <span className="text-xs text-[#6E6A63] tabular-nums">
                    {item.dimensions}
                  </span>
                  <button
                    type="button"
                    onClick={() => onInspectItem(item)}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.16em] text-[#1C1B19] transition-colors duration-200 hover:text-[#B08B43] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#C5A059]" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
