import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Music, Search, X } from "lucide-react";
import {
  EVENT_META,
  PROGRAM_CHAPTERS,
  RUNDOWN_ITEMS,
  type ChapterId,
} from "../data/eventData";
import { cn } from "../utils/cn";

export type RundownFilter = "all" | ChapterId;

interface RundownSectionProps {
  activeFilter: RundownFilter;
  onChangeFilter: (filter: RundownFilter) => void;
}

const FILTER_TABS: { id: RundownFilter; label: string }[] = [
  { id: "all", label: "Semua" },
  ...PROGRAM_CHAPTERS.map((ch) => ({ id: ch.id, label: ch.shortTitle })),
];

export function RundownSection({
  activeFilter,
  onChangeFilter,
}: RundownSectionProps) {
  const [query, setQuery] = useState("");
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    setNowMs(Date.now());
    const id = window.setInterval(() => setNowMs(Date.now()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  const groupedChapters = useMemo(() => {
    return PROGRAM_CHAPTERS.filter(
      (chapter) => activeFilter === "all" || chapter.id === activeFilter,
    )
      .map((chapter) => {
        const items = RUNDOWN_ITEMS.filter((item) => {
          if (item.chapterId !== chapter.id) return false;
          if (!normalizedQuery) return true;
          const haystack = [
            item.title,
            item.participants ?? "",
            item.note ?? "",
            item.hymn?.code ?? "",
            item.hymn?.title ?? "",
            item.startTime,
            item.endTime,
            chapter.title,
          ]
            .join(" ")
            .toLowerCase();
          return haystack.includes(normalizedQuery);
        });
        return { chapter, items };
      })
      .filter((group) => group.items.length > 0);
  }, [activeFilter, normalizedQuery]);

  const totalMatches = groupedChapters.reduce(
    (sum, group) => sum + group.items.length,
    0,
  );

  return (
    <section
      id="rundown"
      aria-labelledby="rundown-heading"
      className="border-y border-parchment-line bg-parchment/60"
    >
      <div className="mx-auto max-w-5xl px-4 pb-6 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="rundown-heading"
              className="font-serif text-[clamp(1.75rem,4vw,2.4rem)] font-medium leading-[1.2] text-ink-oxblood"
            >
              Susunan acara dan partisipan
            </h2>
            <p className="mt-2 text-[15px] text-ink-muted">
              {EVENT_META.dateDisplay}, pukul{" "}
              <span className="tabular-nums font-medium text-ink-oxblood">
                15:30 – 19:20&nbsp;WIB
              </span>
            </p>
          </div>

          <p className="text-sm text-ink-muted">
            Mohon hadir tepat waktu untuk setiap sesi.
          </p>
        </div>
      </div>

      {/* Sticky Filter & Search Bar */}
      <div className="sticky top-14 z-20 border-y border-parchment-line bg-parchment/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-3 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="relative md:w-auto">
            <div
              role="tablist"
              aria-label="Filter babak susunan acara"
              className="no-scrollbar -mx-1 flex items-center gap-0.5 overflow-x-auto px-1 pr-6 sm:gap-1 sm:pr-1"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onChangeFilter(tab.id)}
                    className={cn(
                      "relative min-h-11 shrink-0 whitespace-nowrap rounded-md px-2.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-primary sm:px-3.5 sm:text-sm",
                      isSelected
                        ? "text-maroon-primary"
                        : "text-ink-muted hover:bg-alabaster/70 hover:text-ink-oxblood",
                    )}
                  >
                    <span className="relative z-10">{tab.label}</span>
                    {isSelected && (
                      <motion.span
                        layoutId="activeRundownTab"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-x-2 bottom-1 h-0.5 rounded-full bg-maroon-primary"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-parchment to-transparent md:hidden"
              aria-hidden="true"
            />
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="rundown-search" className="sr-only">
              Cari nama partisipan, sesi, atau nomor lagu LSEL
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-subtle"
              aria-hidden="true"
            />
            <input
              id="rundown-search"
              name="rundown-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              autoComplete="off"
              placeholder="Cari nama, sesi, atau LSEL…"
              className="min-h-11 w-full rounded-lg border border-parchment-line bg-alabaster pl-9 pr-10 text-sm text-ink-oxblood placeholder:text-ink-subtle focus-visible:border-maroon-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-primary/30"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Hapus pencarian"
                className="absolute right-1.5 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-parchment hover:text-ink-oxblood focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-primary"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Timeline Content */}
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-10 lg:px-8">
        <div className="sr-only" aria-live="polite">
          Menampilkan {totalMatches} sesi acara
          {normalizedQuery ? ` untuk pencarian ${query}` : ""}.
        </div>

        {groupedChapters.length === 0 ? (
          <div className="rounded-xl border border-parchment-line bg-alabaster px-6 py-12 text-center">
            <p className="font-serif text-xl text-ink-oxblood">
              Tidak ada sesi yang cocok dengan “{query}”
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              Coba kata kunci lain seperti nama pelayan,{" "}
              <span translate="no">LSEL</span>, atau tampilkan seluruh sesi.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                onChangeFilter("all");
              }}
              className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-maroon-primary px-5 py-2.5 text-sm font-semibold text-alabaster transition-colors hover:bg-maroon-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-primary focus-visible:ring-offset-2"
            >
              Tampilkan semua sesi
            </button>
          </div>
        ) : (
          <div className="space-y-10 sm:space-y-12">
            {groupedChapters.map(({ chapter, items }) => (
              <div key={chapter.id}>
                <div className="flex flex-col gap-1 border-b border-maroon-primary/25 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-serif text-xl font-medium text-maroon-primary sm:text-[23px]">
                    {chapter.roman}. {chapter.title}
                  </h3>
                  <span className="text-sm font-semibold tabular-nums text-gold-bronze">
                    {chapter.timeRange}
                  </span>
                </div>

                <ul className="divide-y divide-parchment-line">
                  {items.map((item) => {
                    const startMs = new Date(item.startIso).getTime();
                    const endMs = new Date(item.endIso).getTime();
                    const isLive =
                      nowMs !== null && nowMs >= startMs && nowMs < endMs;

                    return (
                      <li
                        key={item.id}
                        className={cn(
                          "grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-[8.5rem_1fr] sm:gap-6 sm:px-3 sm:py-[18px]",
                          isLive &&
                            "-mx-2 rounded-lg border-l-[3px] border-l-maroon-primary bg-alabaster px-3 sm:mx-0",
                        )}
                      >
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 sm:flex-col sm:items-start sm:gap-1 sm:pt-0.5">
                          <span className="text-sm font-semibold tabular-nums text-ink-oxblood">
                            {item.startTime} – {item.endTime}
                            <span className="ml-1 text-xs font-medium text-ink-muted">
                              WIB
                            </span>
                          </span>
                          {isLive && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-maroon-primary px-2.5 py-0.5 text-[11px] font-semibold text-alabaster">
                              <span
                                className="size-1.5 rounded-full bg-gold-bright"
                                aria-hidden="true"
                              />
                              Berlangsung
                            </span>
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="text-[16px] font-semibold leading-snug text-ink-oxblood">
                            {item.title}
                          </p>

                          {item.participants && (
                            <p className="mt-1 text-sm text-ink-muted">
                              {item.participants}
                            </p>
                          )}

                          {item.note && (
                            <p className="mt-1 text-sm text-ink-muted">
                              {item.note}
                            </p>
                          )}

                          {item.hymn && (
                            <p className="mt-2 inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 rounded-md border border-gold-hairline bg-alabaster px-2.5 py-1 text-[13px] text-ink-oxblood">
                              <Music
                                className="size-3.5 shrink-0 text-gold-bronze"
                                aria-hidden="true"
                              />
                              <span
                                className="font-semibold text-gold-bronze"
                                translate="no"
                              >
                                {item.hymn.code}:
                              </span>
                              <span className="italic">{item.hymn.title}</span>
                              {item.hymn.note && (
                                <span className="text-ink-muted">
                                  ({item.hymn.note})
                                </span>
                              )}
                            </p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
