import { OnboardingQR } from "../components/OnboardingQR";
import { PosterBrand } from "../components/PosterBrand";
import { MFQC_CONFIG, MFQC_COPY } from "../config";

export function PortraitPoster() {
  return (
    <div className="relative box-border flex w-full max-w-[680px] flex-col items-center justify-between border-4 border-mfqc-yellow bg-mfqc-card p-5 text-center shadow-[10px_10px_0px_var(--color-mfqc-cyan)] sm:p-8 md:shadow-[14px_14px_0px_var(--color-mfqc-cyan)] print:h-[calc(10.3in-1px)] print:w-full print:max-w-none print:border-4 print:border-mfqc-yellow print:bg-mfqc-card print:p-6 print:shadow-none">
      {/* Top Badge */}
      <div className="flex w-full items-center justify-between gap-3 border-b border-white/20 pb-3 font-mono text-xs tracking-wider uppercase sm:text-sm">
        <span className="inky-badge bg-mfqc-yellow px-2 py-0.5 font-extrabold text-mfqc-black shadow-[2px_2px_0px_var(--color-mfqc-cyan)]">
          MFQC // SUPERCOMPUTING
        </span>
        <span className="font-bold text-mfqc-cyan">UNIANDES • {MFQC_COPY.season}</span>
      </div>

      {/* Hero Title */}
      <div className="my-3 w-full min-w-0 sm:my-4">
        <h1 className="m-0 font-display text-[clamp(1.25rem,6vw,1.875rem)] leading-[1.25] font-extrabold text-white sm:text-5xl sm:leading-[1.18]">
          <PosterBrand
            badgeClassName="px-2.5 shadow-[4px_4px_0px_var(--color-mfqc-cyan)] sm:px-4 sm:shadow-[6px_6px_0px_var(--color-mfqc-cyan)]"
            breakLine
          />
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed font-medium text-white/90 sm:text-lg">
          {MFQC_COPY.tagline}
        </p>
        <p className="mt-1.5 font-mono text-[11px] leading-snug text-mfqc-cyan sm:text-xs">
          {MFQC_COPY.pillarsLine}
        </p>
      </div>

      {/* QR Card Container */}
      <div className="flex max-w-full flex-col items-center border-4 border-mfqc-cyan bg-mfqc-black p-3 shadow-[6px_6px_0px_var(--color-mfqc-yellow)] sm:p-5 print:shadow-none">
        <div className="bg-white p-2.5 sm:p-3">
          <OnboardingQR size={220} className="h-[150px] w-[150px] sm:h-[200px] sm:w-[200px]" />
        </div>

        <div className="mt-3 block w-full font-mono text-xs font-extrabold tracking-widest text-mfqc-yellow uppercase sm:text-base">
          ESCANEA PARA EXPLORAR Y UNIRTE
        </div>
        <div className="mt-0.5 block w-full break-words font-mono text-[10px] text-mfqc-cyan sm:text-xs">
          {MFQC_CONFIG.displayUrl}
        </div>
      </div>

      {/* Competition Roadmap & Footer */}
      <div className="mt-4 w-full border-t border-white/20 pt-3 text-center font-mono text-xs text-mfqc-gray sm:mt-5 sm:text-sm">
        <div className="font-extrabold text-white">{MFQC_COPY.roadmapLine}</div>
        <div className="mt-1 text-[11px] text-mfqc-yellow sm:text-xs">{MFQC_COPY.lecturesLine}</div>
        <div className="mt-1.5 text-[11px] text-white/70 sm:text-xs">
          Contacto: <span className="text-mfqc-cyan">{MFQC_CONFIG.contactEmail}</span> • Bogotá,
          Colombia
        </div>
      </div>

      {/* Brutalist Corner Squares */}
      <div className="absolute -top-2 -left-2 h-4 w-4 bg-mfqc-cyan" />
      <div className="absolute -top-2 -right-2 h-4 w-4 bg-mfqc-yellow" />
      <div className="absolute -bottom-2 -left-2 h-4 w-4 bg-mfqc-yellow" />
      <div className="absolute -bottom-2 -right-2 h-4 w-4 bg-mfqc-cyan" />
    </div>
  );
}
