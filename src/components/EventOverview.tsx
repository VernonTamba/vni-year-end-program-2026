import { useEffect, useState } from "react";
import { Calendar, Clock, MapPin, Palette } from "lucide-react";
import { EVENT_META } from "../data/eventData";

type CountdownStatus = "upcoming" | "live" | "ended";

interface CountdownState {
  status: CountdownStatus;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const START_MS = new Date(EVENT_META.startIso).getTime();
const END_MS = new Date(EVENT_META.endIso).getTime();

function computeCountdown(nowMs: number): CountdownState {
  if (nowMs >= END_MS) {
    return { status: "ended", days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  if (nowMs >= START_MS) {
    return { status: "live", days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const diffSec = Math.max(0, Math.floor((START_MS - nowMs) / 1000));
  const days = Math.floor(diffSec / 86400);
  const hours = Math.floor((diffSec % 86400) / 3600);
  const minutes = Math.floor((diffSec % 3600) / 60);
  const seconds = diffSec % 60;
  return { status: "upcoming", days, hours, minutes, seconds };
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function EventOverview() {
  const [countdown, setCountdown] = useState<CountdownState | null>(null);

  useEffect(() => {
    setCountdown(computeCountdown(Date.now()));
    const id = window.setInterval(() => {
      setCountdown(computeCountdown(Date.now()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      aria-label="Ringkasan waktu, lokasi, dan hitung mundur acara"
      className="border-b border-parchment-line bg-alabaster"
    >
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Countdown Band */}
        <div className="flex flex-col items-center justify-between gap-5 border-b border-parchment-line pb-8 lg:flex-row lg:gap-8">
          <div className="text-center lg:text-left">
            <p className="text-sm font-medium text-gold-bronze">
              Menuju acara tutup buka tahun
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-ink-oxblood sm:text-[26px]">
              {countdown?.status === "live"
                ? "Acara sedang berlangsung"
                : countdown?.status === "ended"
                  ? "Terima kasih telah hadir bersama"
                  : "Hitung mundur menuju open gate"}
            </h2>
          </div>

          {countdown?.status === "live" ? (
            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <span className="inline-flex items-center gap-2 rounded-full bg-maroon-soft px-4 py-2 text-sm font-semibold text-maroon-primary">
                <span className="relative flex size-2.5" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-maroon-primary opacity-60" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-maroon-primary" />
                </span>
                Berlangsung hingga 19:20&nbsp;WIB
              </span>
              <a
                href="#rundown"
                className="inline-flex min-h-11 items-center rounded-lg bg-maroon-primary px-4 py-2 text-sm font-semibold text-alabaster transition-colors hover:bg-maroon-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-primary focus-visible:ring-offset-2"
              >
                Lihat Sesi Saat Ini
              </a>
            </div>
          ) : countdown?.status === "ended" ? (
            <p className="max-w-sm text-center text-sm text-ink-muted lg:text-right">
              Ibadah Tutup Buka Tahun 2026/2027 telah selesai. Selamat memasuki
              tahun 2027 bersama keluarga GMAHK Villa Nusa Indah.
            </p>
          ) : (
            <div
              className="grid w-full max-w-md grid-cols-4 divide-x divide-parchment-line lg:w-auto lg:min-w-[360px]"
              aria-live="off"
              aria-label={
                countdown
                  ? `${countdown.days} hari, ${countdown.hours} jam, ${countdown.minutes} menit, ${countdown.seconds} detik lagi`
                  : "Memuat hitung mundur"
              }
            >
              {[
                { label: "Hari", value: countdown ? pad(countdown.days) : "—" },
                { label: "Jam", value: countdown ? pad(countdown.hours) : "—" },
                {
                  label: "Menit",
                  value: countdown ? pad(countdown.minutes) : "—",
                },
                {
                  label: "Detik",
                  value: countdown ? pad(countdown.seconds) : "—",
                },
              ].map((unit) => (
                <div key={unit.label} className="px-2 text-center sm:px-4">
                  <div className="font-serif text-3xl font-medium tabular-nums leading-none text-maroon-primary sm:text-[38px]">
                    {unit.value}
                  </div>
                  <div className="mt-1.5 text-xs font-medium text-ink-muted sm:text-[13px]">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 4 Key Practical Facts */}
        <dl className="grid grid-cols-1 divide-y divide-parchment-line pt-2 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          <div className="flex items-start gap-3 py-4 sm:border-b sm:border-parchment-line sm:px-3 sm:py-5 lg:border-b-0 lg:pl-0">
            <Calendar
              className="mt-0.5 size-5 shrink-0 text-gold-bronze"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <dt className="text-xs font-medium text-ink-muted">Hari dan tanggal</dt>
              <dd className="mt-0.5 text-[15px] font-semibold text-ink-oxblood">
                {EVENT_META.dateDisplay}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3 py-4 sm:border-b sm:border-parchment-line sm:px-3 sm:py-5 lg:border-b-0 lg:px-5">
            <Clock
              className="mt-0.5 size-5 shrink-0 text-gold-bronze"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <dt className="text-xs font-medium text-ink-muted">Waktu acara</dt>
              <dd className="mt-0.5 text-[15px] font-semibold tabular-nums text-ink-oxblood">
                15:30 – 19:20&nbsp;WIB
              </dd>
              <dd className="mt-0.5 text-xs text-ink-muted">
                Open Gate 15:30&nbsp;WIB
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3 py-4 sm:px-3 sm:py-5 lg:px-5">
            <MapPin
              className="mt-0.5 size-5 shrink-0 text-gold-bronze"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <dt className="text-xs font-medium text-ink-muted">Lokasi</dt>
              <dd className="mt-0.5 text-[15px] font-semibold text-ink-oxblood">
                {EVENT_META.location}
              </dd>
              <dd className="mt-1">
                <a
                  href={EVENT_META.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-maroon-primary underline decoration-maroon-primary/40 underline-offset-4 transition-colors hover:text-maroon-hover hover:decoration-maroon-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-primary"
                >
                  Buka di Google Maps
                </a>
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3 py-4 sm:px-3 sm:py-5 lg:pl-5 lg:pr-0">
            <Palette
              className="mt-0.5 size-5 shrink-0 text-gold-bronze"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <dt className="text-xs font-medium text-ink-muted">Dresscode</dt>
              <dd className="mt-0.5 flex items-center gap-2 text-[15px] font-semibold text-ink-oxblood">
                <span>{EVENT_META.dresscode}</span>
                <span className="inline-flex items-center gap-1" aria-hidden="true">
                  <span className="size-3 rounded-full bg-[#5E1220] ring-1 ring-ink-oxblood/15" />
                  <span className="size-3 rounded-full bg-[#C8A048] ring-1 ring-ink-oxblood/15" />
                </span>
              </dd>
              <dd className="mt-0.5 text-xs text-ink-muted">
                Dress dan pakaian sopan dan rapi
              </dd>
            </div>
          </div>
        </dl>
      </div>
    </section>
  );
}
