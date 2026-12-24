import { EVENT_META } from "../data/eventData";

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

/**
 * Generates and downloads an .ics calendar file for
 * Kamis, 31 Desember 2026, 15:30–19:20 WIB (08:30–12:20 UTC).
 */
export function downloadEventIcs(): void {
  const descriptionLines = [
    `${EVENT_META.eventLabel} — ${EVENT_META.themeTitle}: ${EVENT_META.themeSubtitle}`,
    `Dresscode: ${EVENT_META.dresscode}`,
    "",
    "Rangkaian Acara:",
    "15:30–16:30 WIB | Acara Red Carpet (Open Gate 15:30 WIB)",
    "16:30–17:00 WIB | Peresmian Nama SMYRNA & Pelantikan Pelayan Baru 2027",
    "17:00–18:40 WIB | Ibadah Tutup-Buka Tahun",
    "18:40–19:20 WIB | Makan Bersama, Photobooth, Awarding & Games",
    "",
    `${EVENT_META.verse.text} (${EVENT_META.verse.reference})`,
    `Lokasi: ${EVENT_META.mapsUrl}`,
    `Info panitia: ${EVENT_META.contactPhoneDisplay}`,
  ];

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//GMAHK Villa Nusa Indah//SMYRNA 2026//ID",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:smyrna-tutup-buka-tahun-2026@gmahk-vni",
    "DTSTAMP:20261224T040000Z",
    "DTSTART:20261231T083000Z",
    "DTEND:20261231T122000Z",
    `SUMMARY:${escapeIcsText(`${EVENT_META.themeTitle} — Tutup Buka Tahun GMAHK Villa Nusa Indah`)}`,
    `LOCATION:${escapeIcsText(EVENT_META.location)}`,
    `DESCRIPTION:${escapeIcsText(descriptionLines.join("\n"))}`,
    `URL:${EVENT_META.mapsUrl}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "SMYRNA-Tutup-Buka-Tahun-2026-GMAHK-VNI.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function getGoogleCalendarUrl(): string {
  const details = [
    `${EVENT_META.themeTitle}: ${EVENT_META.themeSubtitle}`,
    `Dresscode: ${EVENT_META.dresscode}`,
    "Open Gate: 15:30 WIB | Acara: 15:30–19:20 WIB",
    `Maps: ${EVENT_META.mapsUrl}`,
    `Info panitia: ${EVENT_META.contactPhoneDisplay}`,
  ].join("\n");

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${EVENT_META.themeTitle} — Tutup Buka Tahun GMAHK Villa Nusa Indah`,
    dates: "20261231T083000Z/20261231T122000Z",
    location: EVENT_META.location,
    details,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
