import { PosterPrintStyles } from "../components/PosterPrintStyles";
import { PrintPosterButton } from "../components/PrintPosterButton";
import { useState } from "react";
import { PortraitPoster } from "./PortraitPoster";
import { LandscapePoster } from "./LandscapePoster";
import { OfflineStatus } from "../components/OfflineStatus";

export function PosterApp() {
  const [layout, setLayout] = useState<"portrait" | "landscape">(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("layout") === "landscape") return "landscape";
    }
    return "portrait";
  });

  const isPortrait = layout === "portrait";

  return (
    <div className="min-h-screen w-full bg-mfqc-black font-sans text-white print:min-h-0 print:bg-mfqc-black">
      {/* Dynamic @page orientation rule with print-safe margins */}
      <PosterPrintStyles layout={layout} />

      {/* Floating Toolbar — Hidden on Print */}
      <header className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-3 border-b border-white/20 bg-mfqc-black/90 px-4 py-3 backdrop-blur-md print:hidden sm:px-8">
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="bg-mfqc-yellow px-2 py-0.5 font-mono text-xs font-extrabold text-mfqc-black uppercase shadow-[2px_2px_0px_#00f5d4]">
            MFQC // POSTER
          </span>
          <span className="font-mono text-xs text-mfqc-gray">Formato Imprimible</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Orientation switch */}
          <div className="flex border border-white/25 bg-mfqc-card p-0.5 font-mono text-xs font-bold">
            <button
              type="button"
              onClick={() => setLayout("portrait")}
              className={`min-h-11 cursor-pointer px-2.5 py-1 transition-colors ${
                isPortrait
                  ? "bg-mfqc-yellow font-extrabold text-mfqc-black"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Vertical (Portrait)
            </button>
            <button
              type="button"
              onClick={() => setLayout("landscape")}
              className={`min-h-11 cursor-pointer px-2.5 py-1 transition-colors ${
                !isPortrait
                  ? "bg-mfqc-cyan font-extrabold text-mfqc-black"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Horizontal (Landscape)
            </button>
          </div>

          {/* Print trigger */}
          <PrintPosterButton className="cursor-pointer border-none bg-mfqc-yellow px-3 py-1.5 font-mono text-xs font-extrabold text-mfqc-black shadow-[3px_3px_0px_#00f5d4] hover:brightness-105 active:translate-x-0.5 active:translate-y-0.5" />

          {/* Back link */}
          <a
            href="../"
            className="inline-flex min-h-11 items-center border border-white/30 bg-transparent px-3 py-1.5 font-mono text-xs font-semibold text-white/80 no-underline hover:text-white"
          >
            ← Volver a Slides
          </a>
        </div>
        <OfflineStatus />
      </header>

      {/* Main Canvas Area */}
      <main className="flex min-h-[calc(100vh-60px)] items-center justify-center p-3 sm:p-6 print:min-h-0 print:p-0">
        {isPortrait ? <PortraitPoster /> : <LandscapePoster />}
      </main>
    </div>
  );
}
