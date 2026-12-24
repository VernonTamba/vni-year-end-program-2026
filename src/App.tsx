import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { AttendanceGuide } from "./components/AttendanceGuide";
import { EventOverview } from "./components/EventOverview";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { InvitationSection } from "./components/InvitationSection";
import { PosterLightbox } from "./components/PosterLightbox";
import { ProgramChapters } from "./components/ProgramChapters";
import {
  RundownSection,
  type RundownFilter,
} from "./components/RundownSection";
import { ScriptureBand } from "./components/ScriptureBand";
import { Toast } from "./components/Toast";
import { PROGRAM_CHAPTERS, type ChapterId } from "./data/eventData";
import { downloadEventIcs } from "./utils/calendar";
import { buildWhatsAppShareUrl, shareOrCopyLink } from "./utils/share";

const VALID_FILTERS = new Set<RundownFilter>([
  "all",
  ...PROGRAM_CHAPTERS.map((ch) => ch.id),
]);

function readInitialFilter(): RundownFilter {
  if (typeof window === "undefined") return "all";
  const value = new URLSearchParams(window.location.search).get("sesi");
  if (value && VALID_FILTERS.has(value as RundownFilter)) {
    return value as RundownFilter;
  }
  return "all";
}

export function App() {
  const [activeFilter, setActiveFilter] = useState<RundownFilter>(
    readInitialFilter,
  );
  const [posterOpen, setPosterOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const posterTriggerRef = useRef<HTMLButtonElement>(null);

  const pageUrl = useMemo(() => {
    if (typeof window === "undefined") return "";
    return `${window.location.origin}${window.location.pathname}`;
  }, []);

  const whatsAppShareUrl = useMemo(
    () => buildWhatsAppShareUrl(pageUrl),
    [pageUrl],
  );

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleFilterChange = useCallback((nextFilter: RundownFilter) => {
    setActiveFilter(nextFilter);
    const url = new URL(window.location.href);
    if (nextFilter === "all") {
      url.searchParams.delete("sesi");
    } else {
      url.searchParams.set("sesi", nextFilter);
    }
    window.history.replaceState({}, "", url);
  }, []);

  const handleSelectChapter = useCallback(
    (chapterId: ChapterId) => {
      handleFilterChange(chapterId);
      const section = document.getElementById("rundown");
      section?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [handleFilterChange],
  );

  const handleDownloadCalendar = useCallback(() => {
    downloadEventIcs();
    showToast("File kalender (.ics) diunduh.");
  }, [showToast]);

  const handleShareLink = useCallback(async () => {
    const result = await shareOrCopyLink(window.location.href);
    if (result === "copied") {
      showToast("Tautan undangan disalin.");
    } else if (result === "failed") {
      showToast("Salin tautan secara manual dari bilah alamat.");
    }
  }, [showToast]);

  const handleClosePoster = useCallback(() => {
    setPosterOpen(false);
    window.setTimeout(() => {
      posterTriggerRef.current?.focus();
    }, 0);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh bg-alabaster text-ink-oxblood">
        <Header />

        <main>
          <HeroSection onDownloadCalendar={handleDownloadCalendar} />
          <EventOverview />
          <InvitationSection
            whatsAppShareUrl={whatsAppShareUrl}
            onShareLink={handleShareLink}
          />
          <ScriptureBand />
          <ProgramChapters onSelectChapter={handleSelectChapter} />
          <RundownSection
            activeFilter={activeFilter}
            onChangeFilter={handleFilterChange}
          />
          <AttendanceGuide
            onDownloadCalendar={handleDownloadCalendar}
            onOpenPoster={() => setPosterOpen(true)}
            posterTriggerRef={posterTriggerRef}
          />
        </main>

        <Footer
          whatsAppShareUrl={whatsAppShareUrl}
          onShareLink={handleShareLink}
        />

        <PosterLightbox open={posterOpen} onClose={handleClosePoster} />
        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  );
}
export default App;
