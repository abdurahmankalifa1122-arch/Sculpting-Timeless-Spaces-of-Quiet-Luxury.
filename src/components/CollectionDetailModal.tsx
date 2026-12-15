import {useEffect} from 'react';
import {X, ArrowRight} from 'lucide-react';
import type {CollectionItem, ConsultationPrefill} from '../data/luxuryCatalog';
import {LuxuryImage} from './LuxuryImage';

interface CollectionDetailModalProps {
  item: CollectionItem | null;
  onClose: () => void;
  onInquire: (prefill: ConsultationPrefill) => void;
}

export function CollectionDetailModal({
  item,
  onClose,
  onInquire,
}: CollectionDetailModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="collection-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161513]/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#1C1B19]/15 bg-[#F9F7F3] text-[#1C1B19] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project dossier"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#1C1B19]/15 bg-[#F9F7F3]/90 text-[#1C1B19] backdrop-blur-sm transition-colors hover:border-[#C5A059] hover:text-[#B08B43]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="relative aspect-[4/3] bg-[#EFECE6] lg:col-span-7 lg:aspect-auto lg:min-h-[460px]">
            <LuxuryImage
              src={item.imageUrl}
              alt={item.imageAlt}
              fallbackTitle={item.title}
              fallbackSubtitle={item.category}
              className="h-full w-full object-cover"
              eager
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#6E6A63]">
                <span className="text-[#C5A059]">{item.category}</span>
                <span aria-hidden="true">·</span>
                <span>{item.location}</span>
              </div>

              <h3
                id="collection-modal-title"
                className="font-display mt-3 text-3xl font-normal tracking-tight text-[#1C1B19]"
              >
                {item.title}
              </h3>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#6E6A63]">
                {item.subtitle}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-[#1C1B19]/85">
                {item.editorialNote}
              </p>

              <dl className="mt-6 space-y-3 border-t border-[#1C1B19]/12 pt-5 text-xs">
                <div>
                  <dt className="uppercase tracking-[0.16em] text-[#6E6A63]">
                    Primary Materials
                  </dt>
                  <dd className="mt-1 font-medium text-[#1C1B19]">
                    {item.materials}
                  </dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.16em] text-[#6E6A63]">
                    Spatial Proportions
                  </dt>
                  <dd className="mt-1 font-medium text-[#1C1B19] tabular-nums">
                    {item.dimensions}
                  </dd>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-1">
                  <div>
                    <dt className="uppercase tracking-[0.16em] text-[#6E6A63]">
                      Lead Time
                    </dt>
                    <dd className="mt-1 font-medium text-[#1C1B19] tabular-nums">
                      {item.leadTime}
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-[0.16em] text-[#6E6A63]">
                      Commission Range
                    </dt>
                    <dd className="mt-1 font-medium text-[#1C1B19] tabular-nums">
                      {item.investmentRange}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 border-t border-[#1C1B19]/12 pt-5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onInquire({
                    service: item.category,
                    budgetTier: item.investmentRange,
                    projectNotes: `Inspired by "${item.title}" (${item.materials})`,
                  });
                }}
                className="flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#C5A059] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#161513] transition-colors duration-200 hover:bg-[#B08B43]"
              >
                <span>Request Dossier &amp; Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
