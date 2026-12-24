import type { RefObject } from "react";
import {
  CalendarPlus,
  Download,
  ExternalLink,
  MapPin,
  Maximize2,
  MessageCircle,
} from "lucide-react";
import { DRESSCODE_SWATCHES, EVENT_META } from "../data/eventData";
import { getGoogleCalendarUrl } from "../utils/calendar";

interface AttendanceGuideProps {
  onDownloadCalendar: () => void;
  onOpenPoster: () => void;
  posterTriggerRef: RefObject<HTMLButtonElement | null>;
}

export function AttendanceGuide({
  onDownloadCalendar,
  onOpenPoster,
  posterTriggerRef,
}: AttendanceGuideProps) {
  const googleCalendarUrl = getGoogleCalendarUrl();

  return (
    <section
      id="panduan"
      aria-labelledby="guide-heading"
      className="bg-alabaster px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
        {/* Left: Practical Guidance */}
        <div className="space-y-12 lg:col-span-7">
          <div>
            <h2
              id="guide-heading"
              className="font-serif text-[clamp(1.75rem,4vw,2.4rem)] font-medium leading-[1.2] text-ink-oxblood"
            >
              Panduan kehadiran
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-muted sm:text-base">
              Siapkan dress dan pakaian terbaik bersama keluarga dan hadir
              sebelum pukul 15:30&nbsp;WIB agar tidak melewatkan sesi Red Carpet
              maupun peresmian nama SMYRNA.
            </p>
          </div>

          {/* Dresscode Swatches */}
          <div>
            <h3 className="font-serif text-xl font-medium text-maroon-primary sm:text-[22px]">
              Dresscode: {EVENT_META.dresscode}
            </h3>
            <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-ink-muted">
              Pilih dress dan pakaian bernuansa merah marun atau emas, baik
              kombinasi keduanya, kebaya, maupun batik.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {DRESSCODE_SWATCHES.map((swatch) => (
                <div key={swatch.name} className="min-w-0">
                  <div
                    className="h-16 w-full rounded-lg border border-ink-oxblood/10 sm:h-20"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <p className="mt-2 text-sm font-semibold text-ink-oxblood">
                    {swatch.name}
                  </p>
                  <p className="text-xs leading-snug text-ink-muted">
                    {swatch.hint}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Location & Calendar */}
          <div className="border-t border-parchment-line pt-8">
            <h3 className="font-serif text-xl font-medium text-maroon-primary sm:text-[22px]">
              Lokasi dan penjadwalan
            </h3>
            <div className="mt-3 flex items-start gap-2.5 text-[15px] text-ink-oxblood">
              <MapPin
                className="mt-0.5 size-5 shrink-0 text-gold-bronze"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">{EVENT_META.location}</p>
                <p className="mt-0.5 text-sm text-ink-muted">
                  {EVENT_META.dateDisplay}, 15:30 – 19:20&nbsp;WIB
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={EVENT_META.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-maroon-primary px-5 py-2.5 text-sm font-semibold text-alabaster transition-colors hover:bg-maroon-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-primary focus-visible:ring-offset-2"
              >
                Buka Google Maps
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>

              <a
                href={googleCalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-parchment-line bg-alabaster px-4 py-2.5 text-sm font-semibold text-ink-oxblood transition-colors hover:border-maroon-primary/40 hover:bg-parchment focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-primary focus-visible:ring-offset-2"
              >
                <CalendarPlus
                  className="size-4 text-maroon-primary"
                  aria-hidden="true"
                />
                Google Calendar
              </a>

              <button
                type="button"
                onClick={onDownloadCalendar}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-parchment-line bg-alabaster px-4 py-2.5 text-sm font-semibold text-ink-oxblood transition-colors hover:border-maroon-primary/40 hover:bg-parchment focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-primary focus-visible:ring-offset-2"
              >
                <Download
                  className="size-4 text-maroon-primary"
                  aria-hidden="true"
                />
                Unduh (.ics)
              </button>
            </div>
          </div>

          {/* Committee Contact */}
          <div className="border-t border-parchment-line pt-8">
            <h3 className="font-serif text-xl font-medium text-maroon-primary sm:text-[22px]">
              Pertanyaan seputar acara
            </h3>
            <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-ink-muted">
              Jika memerlukan informasi tambahan mengenai jadwal atau kehadiran
              keluarga, silakan hubungi panitia melalui WhatsApp di{" "}
              <span className="font-semibold tabular-nums text-ink-oxblood">
                {EVENT_META.contactPhoneDisplay}
              </span>
              .
            </p>
            <div className="mt-4">
              <a
                href={EVENT_META.contactWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-maroon-primary/35 bg-maroon-soft/70 px-5 py-2.5 text-sm font-semibold text-maroon-primary transition-colors hover:bg-maroon-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-primary focus-visible:ring-offset-2"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Hubungi Panitia via WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Right: Official Poster Preview */}
        <div
          id="poster"
          className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
        >
          <div className="flex flex-col items-start">
            <h3 className="font-serif text-xl font-medium text-maroon-primary sm:text-[22px]">
              Poster resmi
            </h3>
            <p className="mt-1 text-sm text-ink-muted">
              Simpan atau bagikan ke grup keluarga.
            </p>

            <button
              ref={posterTriggerRef}
              type="button"
              onClick={onOpenPoster}
              aria-label="Perbesar poster resmi Acara SMYRNA 2026"
              className="group mt-4 w-full overflow-hidden rounded-xl border border-gold-hairline bg-maroon-deep p-1.5 text-left transition-transform duration-200 hover:-translate-y-0.5 hover:border-gold-mid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-primary focus-visible:ring-offset-2"
            >
              <img
                src={EVENT_META.images.poster.src}
                alt={EVENT_META.images.poster.alt}
                width={EVENT_META.images.poster.width}
                height={EVENT_META.images.poster.height}
                loading="lazy"
                className="aspect-[9/16] w-full rounded-lg object-cover"
              />
            </button>

            <div className="mt-4 flex w-full gap-3">
              <button
                type="button"
                onClick={onOpenPoster}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-parchment-line bg-alabaster px-4 py-2.5 text-sm font-semibold text-ink-oxblood transition-colors hover:border-maroon-primary/40 hover:bg-parchment focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-primary focus-visible:ring-offset-2"
              >
                <Maximize2
                  className="size-4 text-maroon-primary"
                  aria-hidden="true"
                />
                Lihat Penuh
              </button>
              <a
                href={EVENT_META.images.poster.src}
                download="Poster-SMYRNA-2026-GMAHK-VNI.jpg"
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-maroon-primary px-4 py-2.5 text-sm font-semibold text-alabaster transition-colors hover:bg-maroon-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-primary focus-visible:ring-offset-2"
              >
                <Download className="size-4" aria-hidden="true" />
                Unduh Poster
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
