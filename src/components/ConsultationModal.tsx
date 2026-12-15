import {useEffect, useState} from 'react';
import {CheckCircle2, X} from 'lucide-react';
import type {ConsultationPrefill} from '../data/luxuryCatalog';

interface ConsultationModalProps {
  isOpen: boolean;
  prefill?: ConsultationPrefill | null;
  onClose: () => void;
}

const SERVICE_OPTIONS = [
  'Penthouse / Villa — Full Interior Architecture',
  'Penthouse / Villa — Bespoke Turnkey Estate',
  'Luxury Residence — Curated Styling',
  'Luxury Residence — Full Interior Architecture',
  'Boutique Hotel / Lounge — Hospitality Turnkey',
  'Executive Office — Architectural Design',
  'Bespoke Lighting & Sculptural Objects',
];

const BUDGET_OPTIONS = [
  '$10,000 – $35,000',
  '$35,000 – $85,000',
  '$85,000 – $175,000',
  '$175,000 – $350,000+',
];

export function ConsultationModal({
  isOpen,
  prefill,
  onClose,
}: ConsultationModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [budgetTier, setBudgetTier] = useState(BUDGET_OPTIONS[1]);
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setSubmittedRef(null);
    setErrorMsg('');

    if (prefill?.service) {
      const matched = SERVICE_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(prefill.service!.toLowerCase())
      );
      setService(matched ?? prefill.service);
    }
    if (prefill?.budgetTier) {
      setBudgetTier(prefill.budgetTier);
    }
    if (prefill?.projectNotes) {
      setNotes(prefill.projectNotes);
    }
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const minDate = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !preferredDate) {
      setErrorMsg(
        'Please provide your name, email address, and preferred consultation date.'
      );
      return;
    }
    setErrorMsg('');
    const randomCode = `MD-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    setSubmittedRef(randomCode);
  };

  const budgetChoices = BUDGET_OPTIONS.includes(budgetTier)
    ? BUDGET_OPTIONS
    : [budgetTier, ...BUDGET_OPTIONS];

  const serviceChoices = SERVICE_OPTIONS.includes(service)
    ? SERVICE_OPTIONS
    : [service, ...SERVICE_OPTIONS];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161513]/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#1C1B19]/15 bg-[#F9F7F3] p-6 text-[#1C1B19] shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close consultation modal"
          className="absolute right-5 top-5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#1C1B19]/15 bg-[#EFECE6] text-[#1C1B19] transition-colors hover:border-[#C5A059] hover:text-[#B08B43]"
        >
          <X className="h-4 w-4" />
        </button>

        {submittedRef ? (
          <div className="py-6 text-center">
            <CheckCircle2
              className="mx-auto h-12 w-12 text-[#C5A059]"
              aria-hidden="true"
            />
            <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#C5A059]">
              Private Dossier Registered · {submittedRef}
            </p>
            <h3 className="font-display mt-2 text-3xl font-normal text-[#1C1B19] sm:text-4xl">
              Your Consultation Is Confirmed.
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#6E6A63]">
              Thank you, {fullName}. Our Senior Architectural Concierge will
              deliver your private calendar invitation and preliminary material
              brief to <span className="font-medium text-[#1C1B19]">{email}</span>.
            </p>

            <div className="mx-auto mt-8 max-w-md rounded-xl border border-[#1C1B19]/12 bg-[#EFECE6] p-5 text-left text-xs">
              <div className="flex justify-between gap-4 border-b border-[#1C1B19]/10 pb-2.5">
                <span className="uppercase tracking-[0.14em] text-[#6E6A63]">
                  Commission Scope
                </span>
                <span className="text-right font-medium text-[#1C1B19]">
                  {service}
                </span>
              </div>
              <div className="mt-2.5 flex justify-between gap-4 border-b border-[#1C1B19]/10 pb-2.5">
                <span className="uppercase tracking-[0.14em] text-[#6E6A63]">
                  Investment Bracket
                </span>
                <span className="font-medium text-[#1C1B19] tabular-nums">
                  {budgetTier}
                </span>
              </div>
              <div className="mt-2.5 flex justify-between gap-4">
                <span className="uppercase tracking-[0.14em] text-[#6E6A63]">
                  Preferred Date
                </span>
                <span className="font-medium text-[#1C1B19] tabular-nums">
                  {preferredDate}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-8 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg bg-[#161513] px-7 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F9F7F3] transition-colors hover:bg-[#2A2824]"
            >
              Return to Atelier
            </button>
          </div>
        ) : (
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#C5A059]">
              Private Atelier Appointment
            </p>
            <h3
              id="consultation-modal-title"
              className="font-display mt-2 text-3xl font-normal tracking-tight text-[#1C1B19] sm:text-4xl"
            >
              Book a Private Consultation.
            </h3>
            <p className="mt-2 text-sm text-[#6E6A63]">
              Arrange a confidential architectural briefing in person at our
              Milan, London, or Dubai studios, or via private video suite.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="consult-name"
                    className="block text-[11px] font-medium uppercase tracking-[0.15em] text-[#1C1B19]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Sophia Al-Rashid"
                    className="mt-1.5 w-full rounded-lg border border-[#1C1B19]/18 bg-white px-3.5 py-2.5 text-sm text-[#1C1B19] placeholder:text-[#6E6A63]/60 focus:border-[#C5A059] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="consult-email"
                    className="block text-[11px] font-medium uppercase tracking-[0.15em] text-[#1C1B19]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="consult-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="mt-1.5 w-full rounded-lg border border-[#1C1B19]/18 bg-white px-3.5 py-2.5 text-sm text-[#1C1B19] placeholder:text-[#6E6A63]/60 focus:border-[#C5A059] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="consult-phone"
                    className="block text-[11px] font-medium uppercase tracking-[0.15em] text-[#1C1B19]"
                  >
                    Direct Telephone (Optional)
                  </label>
                  <input
                    id="consult-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+44 20 7946 0192"
                    className="mt-1.5 w-full rounded-lg border border-[#1C1B19]/18 bg-white px-3.5 py-2.5 text-sm text-[#1C1B19] placeholder:text-[#6E6A63]/60 focus:border-[#C5A059] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="consult-date"
                    className="block text-[11px] font-medium uppercase tracking-[0.15em] text-[#1C1B19]"
                  >
                    Preferred Briefing Date *
                  </label>
                  <input
                    id="consult-date"
                    type="date"
                    required
                    min={minDate}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#1C1B19]/18 bg-white px-3.5 py-2.5 text-sm text-[#1C1B19] focus:border-[#C5A059] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="consult-service"
                    className="block text-[11px] font-medium uppercase tracking-[0.15em] text-[#1C1B19]"
                  >
                    Service Selection
                  </label>
                  <select
                    id="consult-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#1C1B19]/18 bg-white px-3.5 py-2.5 text-sm text-[#1C1B19] focus:border-[#C5A059] focus:outline-none"
                  >
                    {serviceChoices.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="consult-budget"
                    className="block text-[11px] font-medium uppercase tracking-[0.15em] text-[#1C1B19]"
                  >
                    Estimated Investment Tier
                  </label>
                  <select
                    id="consult-budget"
                    value={budgetTier}
                    onChange={(e) => setBudgetTier(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#1C1B19]/18 bg-white px-3.5 py-2.5 text-sm text-[#1C1B19] tabular-nums focus:border-[#C5A059] focus:outline-none"
                  >
                    {budgetChoices.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="consult-notes"
                  className="block text-[11px] font-medium uppercase tracking-[0.15em] text-[#1C1B19]"
                >
                  Spatial Notes &amp; Location
                </label>
                <textarea
                  id="consult-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share property city, approximate area, or aesthetic references..."
                  className="mt-1.5 w-full rounded-lg border border-[#1C1B19]/18 bg-white px-3.5 py-2.5 text-sm text-[#1C1B19] placeholder:text-[#6E6A63]/60 focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-800/20 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-900"
                >
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] cursor-pointer rounded-lg border border-[#1C1B19]/18 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[#1C1B19] transition-colors hover:border-[#1C1B19]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] cursor-pointer rounded-lg bg-[#C5A059] px-7 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#161513] transition-colors hover:bg-[#B08B43]"
                >
                  Confirm Private Consultation
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
