import { IconCalendar, IconCheck, IconPin, IconQr, IconShield } from "./icons";

/** An illustration of the product, built from the real design system. Labelled as an illustration. */
export function HeroPreview() {
  return (
    <figure className="relative mx-auto w-full max-w-md animate-rise [animation-delay:120ms]" aria-label="Illustration of an opportunity card and a verified participation record">
      <div className="card relative z-10 rotate-[-1.5deg] p-5">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-[#e9f1fb] px-2.5 py-0.5 text-xs font-semibold text-[#1f4f86]">Education</span>
          <span className="chip">In person</span>
        </div>
        <p className="mt-3 text-lg font-semibold text-ink">Weekend reading circle</p>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted"><IconShield className="h-4 w-4 text-verified" /> A verified organisation</p>
        <div className="mt-4 grid gap-1.5 text-sm text-ink-soft">
          <span className="flex items-center gap-2"><IconPin className="h-4 w-4 text-muted" /> Your city</span>
          <span className="flex items-center gap-2"><IconCalendar className="h-4 w-4 text-muted" /> Saturday, 10:00 am</span>
        </div>
        <div className="mt-4 flex gap-2">
          <span className="btn-primary btn-sm pointer-events-none">Apply</span>
          <span className="btn-secondary btn-sm pointer-events-none">Save</span>
        </div>
      </div>
      <div className="card relative z-20 mt-3 ml-10 sm:-mt-6 rotate-[2deg] p-5 sm:ml-16">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-ink">Participation record</p>
          <span className="inline-flex items-center gap-1 rounded-full bg-verified-50 px-2.5 py-0.5 text-xs font-semibold text-verified"><IconCheck className="h-3.5 w-3.5" /> Verified</span>
        </div>
        <p className="mt-2 text-sm text-muted">3 hours, confirmed by the organisation</p>
        <div className="mt-3 flex items-center gap-3 rounded-xl bg-sand px-3 py-2">
          <IconQr className="h-8 w-8 text-ink" />
          <p className="text-xs text-ink-soft">Checked in with a rotating code · certificate link ready to share</p>
        </div>
      </div>
      <div aria-hidden className="absolute -left-6 top-10 -z-0 h-40 w-40 rounded-full bg-marigold-100 blur-2xl" />
      <figcaption className="mt-4 text-center text-xs text-muted">Illustration of the product, not a real listing</figcaption>
    </figure>
  );
}
