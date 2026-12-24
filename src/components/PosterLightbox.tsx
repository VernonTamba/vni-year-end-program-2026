import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, X } from "lucide-react";
import { EVENT_META } from "../data/eventData";

interface PosterLightboxProps {
  open: boolean;
  onClose: () => void;
}

export function PosterLightbox({ open, onClose }: PosterLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau poster resmi SMYRNA 2026"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-maroon-night/92 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))] backdrop-blur-sm overscroll-contain"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-full w-full max-w-md flex-col items-center"
          >
            <div className="mb-3 flex w-full items-center justify-between gap-3 text-alabaster">
              <p className="truncate font-serif text-base">
                Poster Resmi {EVENT_META.themeTitle} 2026
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Tutup pratinjau poster"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-gold-foil/35 bg-maroon-deep text-alabaster transition-colors hover:bg-maroon-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[76dvh] w-fit max-w-full overflow-auto rounded-xl border border-gold-foil/40 bg-maroon-deep p-1">
              <img
                src={EVENT_META.images.poster.src}
                alt={EVENT_META.images.poster.alt}
                width={EVENT_META.images.poster.width}
                height={EVENT_META.images.poster.height}
                className="mx-auto max-h-[74dvh] w-auto rounded-lg object-contain"
              />
            </div>

            <div className="mt-4 flex w-full gap-3">
              <a
                href={EVENT_META.images.poster.src}
                download="Poster-SMYRNA-2026-GMAHK-VNI.jpg"
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-gold-bright px-5 py-2.5 text-sm font-semibold text-maroon-night transition-colors hover:bg-[#f8e7b3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alabaster"
              >
                <Download className="size-4" aria-hidden="true" />
                Unduh Poster
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-gold-foil/40 px-5 py-2.5 text-sm font-medium text-alabaster transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright"
              >
                Tutup
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
