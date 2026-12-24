import { EVENT_META } from "../data/eventData";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-gold-foil/15 bg-maroon-deep/95 text-alabaster backdrop-blur-sm">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-gold-bright focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-maroon-night focus:outline-none focus:ring-2 focus:ring-alabaster"
      >
        Lewati ke konten utama
      </a>

      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3.5 sm:gap-3 sm:px-6 lg:px-8">
        <a
          href="#beranda"
          className="flex shrink-0 items-center gap-2 rounded-md py-1 pr-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright sm:gap-2.5 sm:pr-2"
        >
          <span className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-alabaster p-1 ring-1 ring-gold-foil/70 sm:size-9">
            <img
              src={EVENT_META.images.logo.src}
              alt=""
              width={EVENT_META.images.logo.width}
              height={EVENT_META.images.logo.height}
              className="size-full object-contain mix-blend-multiply"
              aria-hidden="true"
            />
          </span>
          <span className="whitespace-nowrap font-serif text-[15px] font-medium tracking-[0.01em] text-alabaster sm:text-base">
            <span className="sm:hidden" translate="no">
              GMAHK VNI
            </span>
            <span className="hidden sm:inline">{EVENT_META.churchShort}</span>
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="flex shrink-0 items-center gap-0 sm:gap-1">
          <a
            href="#acara"
            className="hidden min-h-11 items-center rounded-md px-2.5 text-sm font-medium text-alabaster/85 transition-colors hover:bg-white/10 hover:text-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright sm:inline-flex"
          >
            Acara
          </a>
          <a
            href="#rundown"
            className="inline-flex min-h-11 items-center whitespace-nowrap rounded-md px-2 text-[13px] font-medium text-alabaster/90 transition-colors hover:bg-white/10 hover:text-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright sm:px-2.5 sm:text-sm"
          >
            Rundown
          </a>
          <a
            href="#panduan"
            className="inline-flex min-h-11 items-center whitespace-nowrap rounded-md px-2 text-[13px] font-medium text-alabaster/90 transition-colors hover:bg-white/10 hover:text-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright sm:px-2.5 sm:text-sm"
          >
            Panduan
          </a>
          <a
            href="#poster"
            className="hidden min-h-11 items-center rounded-md px-2.5 text-sm font-medium text-alabaster/85 transition-colors hover:bg-white/10 hover:text-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright sm:inline-flex"
          >
            Poster
          </a>
        </nav>
      </div>
    </header>
  );
}
