import { Share2 } from "lucide-react";
import { EVENT_META } from "../data/eventData";

interface InvitationSectionProps {
  whatsAppShareUrl: string;
  onShareLink: () => void;
}

export function InvitationSection({
  whatsAppShareUrl,
  onShareLink,
}: InvitationSectionProps) {
  return (
    <section
      id="konten-utama"
      aria-labelledby="invitation-heading"
      className="bg-alabaster px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-[40rem]">
        <h2
          id="invitation-heading"
          className="font-serif text-[clamp(1.65rem,4vw,2.35rem)] font-medium leading-[1.24] text-maroon-primary"
        >
          Shalom, Keluarga Besar {EVENT_META.churchName}.
        </h2>

        <div className="mt-6 space-y-5 text-[16px] leading-[1.7] text-ink-oxblood sm:text-[17px]">
          <p>
            Tahun 2026 segera kita tutup bersama dengan penuh syukur. Pada
            pergantian tahun ini, jemaat kita turut menjadi saksi atas peresmian
            nama <strong>SMYRNA</strong> serta pelantikan para pelayan yang akan
            memimpin pelayanan di tahun 2027.
          </p>
          <p>
            Mari ajak seluruh anggota keluarga, mulai dari anak-anak, orang muda,
            hingga orang tua, untuk hadir tepat waktu sejak sesi Red Carpet
            pukul 15:30&nbsp;WIB. Setelah ibadah syukur selesai, malam akan
            ditutup dengan makan bersama, photobooth, sesi awarding, dan
            permainan keluarga.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-parchment-line pt-6">
          <a
            href={whatsAppShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-maroon-primary px-5 py-2.5 text-sm font-semibold text-alabaster transition-colors hover:bg-maroon-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-primary focus-visible:ring-offset-2"
          >
            Bagikan ke WhatsApp
          </a>
          <button
            type="button"
            onClick={onShareLink}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-parchment-line bg-alabaster px-5 py-2.5 text-sm font-semibold text-ink-oxblood transition-colors hover:border-maroon-primary/40 hover:bg-parchment focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-primary focus-visible:ring-offset-2"
          >
            <Share2 className="size-4 text-maroon-primary" aria-hidden="true" />
            Salin Tautan Undangan
          </button>
        </div>
      </div>
    </section>
  );
}
