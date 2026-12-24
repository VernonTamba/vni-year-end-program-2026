import { ChevronRight } from "lucide-react";
import { PROGRAM_CHAPTERS, type ChapterId } from "../data/eventData";

interface ProgramChaptersProps {
  onSelectChapter: (chapterId: ChapterId) => void;
}

export function ProgramChapters({ onSelectChapter }: ProgramChaptersProps) {
  return (
    <section
      id="acara"
      aria-labelledby="chapters-heading"
      className="bg-alabaster px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <div className="max-w-xl">
          <h2
            id="chapters-heading"
            className="font-serif text-[clamp(1.75rem,4vw,2.4rem)] font-medium leading-[1.2] text-ink-oxblood"
          >
            Empat babak rangkaian acara
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-muted sm:text-base">
            Ketuk salah satu babak di bawah untuk langsung melihat rincian waktu
            dan daftar partisipan pada susunan acara.
          </p>
        </div>

        <ol className="mt-10 divide-y divide-parchment-line border-y border-parchment-line">
          {PROGRAM_CHAPTERS.map((chapter) => (
            <li key={chapter.id}>
              <button
                type="button"
                onClick={() => onSelectChapter(chapter.id)}
                className="group grid w-full grid-cols-1 gap-3 py-6 text-left transition-colors hover:bg-parchment/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-maroon-primary sm:grid-cols-[3.5rem_1fr_auto] sm:items-start sm:gap-5 sm:px-3 md:grid-cols-[4rem_18rem_1fr_auto]"
              >
                <span className="font-serif text-2xl font-medium tabular-nums text-gold-bronze sm:text-[28px] sm:leading-tight">
                  {chapter.number}
                </span>

                <div className="min-w-0">
                  <h3 className="font-serif text-xl font-medium leading-snug text-ink-oxblood transition-colors group-hover:text-maroon-primary sm:text-[22px]">
                    {chapter.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium tabular-nums text-maroon-primary">
                    {chapter.timeRange}
                  </p>
                </div>

                <p className="max-w-lg text-[15px] leading-relaxed text-ink-muted sm:col-start-2 md:col-start-3 md:pt-0.5">
                  {chapter.summary}
                </p>

                <span className="inline-flex items-center gap-1 text-sm font-semibold text-maroon-primary sm:col-start-3 sm:row-start-1 sm:self-center md:col-start-4">
                  <span className="md:sr-only">Lihat rincian</span>
                  <ChevronRight
                    className="size-5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
