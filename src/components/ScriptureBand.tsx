import { EVENT_META } from "../data/eventData";

export function ScriptureBand() {
  return (
    <section
      aria-label="Ayat tema Wahyu 2 ayat 10"
      className="border-y border-gold-foil/30 bg-maroon-deep px-4 py-14 text-center text-alabaster sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-3xl">
        <div
          className="ornament-rule mx-auto mb-7 w-32 text-gold-foil/80"
          aria-hidden="true"
        >
          <svg width="8" height="8" viewBox="0 0 10 10" fill="currentColor">
            <path d="M5 0L10 5L5 10L0 5Z" />
          </svg>
        </div>

        <blockquote className="font-serif text-[clamp(1.45rem,4vw,2.2rem)] italic leading-[1.48] text-gold-bright">
          {EVENT_META.verse.text}
        </blockquote>

        <p className="mt-5 font-sans text-sm font-semibold tracking-[0.06em] text-alabaster/90 sm:text-[15px]">
          <cite className="not-italic">{EVENT_META.verse.reference}</cite>
        </p>

        <div
          className="ornament-rule mx-auto mt-7 w-32 text-gold-foil/80"
          aria-hidden="true"
        >
          <svg width="8" height="8" viewBox="0 0 10 10" fill="currentColor">
            <path d="M5 0L10 5L5 10L0 5Z" />
          </svg>
        </div>
      </div>
    </section>
  );
}
