import { CalendarPlus, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { EVENT_META } from "../data/eventData";

interface HeroSectionProps {
  onDownloadCalendar: () => void;
}

const EASE_CEREMONIAL = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ onDownloadCalendar }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      aria-labelledby="hero-title"
      className="maroon-cover relative border-b border-gold-foil/25 text-alabaster"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 pb-10 pt-7 text-center sm:px-6 sm:pb-12 sm:pt-10 lg:px-8 lg:pb-10 lg:pt-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_CEREMONIAL }}
          className="flex flex-col items-center"
        >
          <p className="font-sans text-xs font-medium tracking-[0.08em] text-gold-bright/95 sm:text-[13px]">
            {EVENT_META.denomination}
          </p>
          <p className="mt-1 font-serif text-[15px] text-alabaster/90 sm:text-base">
            Jemaat Villa Nusa Indah
          </p>

          <div
            className="ornament-rule mt-3 w-44 text-gold-foil sm:w-56"
            aria-hidden="true"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
              <path d="M5 0L10 5L5 10L0 5Z" />
            </svg>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EASE_CEREMONIAL }}
          className="mt-4 flex flex-col items-center sm:mt-5"
        >
          <p className="font-serif text-lg font-medium tracking-[0.03em] text-alabaster/95 sm:text-xl lg:text-[22px]">
            {EVENT_META.eventLabel}
          </p>
          <h1
            id="hero-title"
            className="text-gold-foil mt-1 font-wordmark text-[clamp(3rem,12vw,5rem)] font-bold leading-[0.98] tracking-[0.09em]"
            translate="no"
          >
            {EVENT_META.themeTitle}
          </h1>
          <p className="mt-1.5 font-serif text-[clamp(1.15rem,3.4vw,1.65rem)] italic tracking-[0.02em] text-alabaster/92">
            {EVENT_META.themeSubtitle}
          </p>
        </motion.div>

        <motion.figure
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE_CEREMONIAL }}
          className="mt-5 w-full max-w-4xl lg:mt-6 lg:max-w-[44rem]"
        >
          <div className="overflow-hidden rounded-xl border border-gold-foil/45 bg-maroon-night p-1 shadow-[0_24px_56px_-22px_rgba(12,2,4,0.85)] sm:p-1.5">
            <img
              src={EVENT_META.images.hero.src}
              alt={EVENT_META.images.hero.alt}
              width={EVENT_META.images.hero.width}
              height={EVENT_META.images.hero.height}
              fetchPriority="high"
              className="aspect-[16/9] w-full rounded-[8px] object-cover object-center"
            />
          </div>
          <figcaption className="sr-only">{EVENT_META.images.hero.alt}</figcaption>
        </motion.figure>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22, ease: EASE_CEREMONIAL }}
          className="mt-5 flex w-full max-w-xl flex-col items-center lg:mt-6"
        >
          <div className="flex flex-col items-center gap-1 text-sm text-alabaster/95 sm:flex-row sm:gap-4 sm:text-base">
            <span className="font-semibold tracking-[0.01em] text-gold-bright">
              {EVENT_META.dateDisplay}
            </span>
            <span
              className="hidden h-4 w-px bg-gold-foil/40 sm:inline-block"
              aria-hidden="true"
            />
            <span className="tabular-nums text-alabaster/90">
              Open Gate 15:30&nbsp;WIB
            </span>
          </div>

          <div className="mt-5 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center">
            <a
              href="#rundown"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-gold-bright px-6 py-3 text-[15px] font-semibold text-maroon-night transition-colors hover:bg-[#f8e7b3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alabaster focus-visible:ring-offset-2 focus-visible:ring-offset-maroon-deep"
            >
              Lihat Susunan Acara
              <ChevronDown className="size-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onDownloadCalendar}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-gold-foil/55 bg-maroon-night/35 px-6 py-3 text-[15px] font-medium text-alabaster transition-colors hover:border-gold-bright hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright focus-visible:ring-offset-2 focus-visible:ring-offset-maroon-deep"
            >
              <CalendarPlus className="size-4 text-gold-bright" aria-hidden="true" />
              Simpan ke Kalender
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
