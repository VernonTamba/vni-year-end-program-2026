import { ArrowUp, ExternalLink, MessageCircle, Share2 } from "lucide-react";
import { EVENT_META } from "../data/eventData";

interface FooterProps {
  whatsAppShareUrl: string;
  onShareLink: () => void;
}

export function Footer({ whatsAppShareUrl, onShareLink }: FooterProps) {
  return (
    <footer className="border-t border-gold-foil/25 bg-maroon-deep px-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-12 text-alabaster sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-alabaster p-1.5 ring-1 ring-gold-foil/70">
              <img
                src={EVENT_META.images.logo.src}
                alt={EVENT_META.images.logo.alt}
                width={EVENT_META.images.logo.width}
                height={EVENT_META.images.logo.height}
                loading="lazy"
                className="size-full object-contain mix-blend-multiply"
              />
            </span>
            <div className="min-w-0">
              <p className="font-serif text-lg font-medium leading-tight text-alabaster">
                {EVENT_META.churchShort}
              </p>
              <p className="mt-0.5 text-xs text-alabaster/75">
                {EVENT_META.denomination}
              </p>
            </div>
          </div>

          <p className="mt-5 font-serif text-base italic text-gold-bright">
            Sampai bertemu pada {EVENT_META.dateDisplay}. Tuhan Yesus
            memberkati.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-6 text-sm">
          <div>
            <p className="font-semibold text-gold-bright">Tautan cepat</p>
            <ul className="mt-3 space-y-2.5 text-alabaster/85">
              <li>
                <a
                  href="#acara"
                  className="transition-colors hover:text-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright"
                >
                  Rangkaian Acara
                </a>
              </li>
              <li>
                <a
                  href="#rundown"
                  className="transition-colors hover:text-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright"
                >
                  Susunan Acara & Partisipan
                </a>
              </li>
              <li>
                <a
                  href="#panduan"
                  className="transition-colors hover:text-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright"
                >
                  Panduan & Dresscode
                </a>
              </li>
              <li>
                <a
                  href={EVENT_META.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright"
                >
                  Lokasi Google Maps
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-gold-bright">Bagikan & kontak</p>
            <ul className="mt-3 space-y-2.5 text-alabaster/85">
              <li>
                <a
                  href={whatsAppShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright"
                >
                  <Share2 className="size-3.5" aria-hidden="true" />
                  Bagikan ke WhatsApp
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onShareLink}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright"
                >
                  Salin Tautan Halaman
                </button>
              </li>
              <li>
                <a
                  href={EVENT_META.contactWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 tabular-nums transition-colors hover:text-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright"
                >
                  <MessageCircle className="size-3.5" aria-hidden="true" />
                  Panitia: {EVENT_META.contactPhoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-start justify-between gap-4 border-t border-gold-foil/20 pt-6 text-xs text-alabaster/70 sm:flex-row sm:items-center">
        <p>
          {EVENT_META.themeTitle} ({EVENT_META.themeSubtitle}) —{" "}
          {EVENT_META.churchName}, 2026
        </p>
        <a
          href="#beranda"
          className="inline-flex items-center gap-1.5 font-medium text-alabaster/85 transition-colors hover:text-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright"
        >
          Kembali ke atas
          <ArrowUp className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
