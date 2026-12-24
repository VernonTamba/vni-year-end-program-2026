import { EVENT_META } from "../data/eventData";

export function buildWhatsAppShareUrl(pageUrl: string): string {
  const message = [
    `Shalom, Keluarga Besar ${EVENT_META.churchName}.`,
    "",
    `Mari hadir bersama di ${EVENT_META.eventLabel}:`,
    `*${EVENT_META.themeTitle} — ${EVENT_META.themeSubtitle}*`,
    `Tanggal: ${EVENT_META.dateDisplay}`,
    `Waktu: ${EVENT_META.timeRange} (Open Gate ${EVENT_META.openGate})`,
    `Lokasi: ${EVENT_META.location}`,
    `Dresscode: ${EVENT_META.dresscode}`,
    "",
    `Informasi lengkap & susunan acara: ${pageUrl}`,
    `Google Maps: ${EVENT_META.mapsUrl}`,
  ].join("\n");

  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export async function shareOrCopyLink(
  pageUrl: string,
): Promise<"shared" | "copied" | "cancelled" | "failed"> {
  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: `${EVENT_META.themeTitle} — ${EVENT_META.eventLabel}`,
        text: `${EVENT_META.churchName} mengundang Anda pada ${EVENT_META.dateDisplay}, ${EVENT_META.timeRange}. Dresscode: ${EVENT_META.dresscode}.`,
        url: pageUrl,
      });
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return "cancelled";
      }
      // Fall through to clipboard copy if share API is unsupported for the payload
    }
  }

  try {
    await navigator.clipboard.writeText(pageUrl);
    return "copied";
  } catch {
    return "failed";
  }
}
