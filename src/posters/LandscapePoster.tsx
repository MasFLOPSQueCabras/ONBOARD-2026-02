import { OnboardingQR } from "../components/OnboardingQR";
import { PosterBrand } from "../components/PosterBrand";
import { MFQC_CONFIG, MFQC_COPY } from "../config";

export function LandscapePoster() {
  return (
    <div className="relative box-border flex w-full max-w-[1100px] flex-col justify-between border-4 border-mfqc-cyan bg-mfqc-card p-5 shadow-[12px_12px_0px_var(--color-mfqc-yellow)] sm:p-8 md:shadow-[16px_16px_0px_var(--color-mfqc-yellow)] print:h-[calc(7.8in-1px)] print:w-full print:max-w-none print:border-4 print:border-mfqc-cyan print:bg-mfqc-card print:p-6 print:shadow-none">
      {/* Top Bar */}
      <div className="flex w-full items-center justify-between gap-3 border-b border-white/20 pb-3 font-mono text-xs uppercase sm:text-sm">
        <span className="inky-badge bg-mfqc-cyan px-2.5 py-0.5 font-extrabold text-mfqc-black shadow-[2px_2px_0px_var(--color-mfqc-yellow)]">
          MFQC // SUPERCOMPUTING
        </span>
        <span className="font-bold text-mfqc-yellow">
          UNIVERSIDAD DE LOS ANDES • {MFQC_COPY.season}
        </span>
      </div>

      {/* 2 Columns: Info on Left, QR Card on Right */}
      <div className="my-4 grid grid-cols-1 items-center gap-6 sm:my-6 md:grid-cols-12 md:gap-8 print:my-3 print:grid-cols-12">
        {/* Left Column (7 cols) */}
        <div className="flex flex-col gap-3 text-left md:col-span-7 print:col-span-7">
          <h1 className="m-0 font-display text-[clamp(1.25rem,6vw,1.875rem)] leading-[1.22] font-extrabold text-white sm:text-5xl sm:leading-[1.15]">
            <PosterBrand badgeClassName="px-2.5 shadow-[5px_5px_0px_var(--color-mfqc-cyan)] sm:px-4 sm:shadow-[7px_7px_0px_var(--color-mfqc-cyan)]" />
          </h1>

          <p className="text-sm leading-relaxed text-mfqc-gray sm:text-base">
            {MFQC_COPY.tagline} Domina{" "}
            <strong className="text-white">clústeres bare-metal, InfiniBand/RDMA</strong>, kernels
            en <strong className="text-mfqc-cyan">GPU y Mojo 🔥</strong>, hardware heterogéneo y{" "}
            <strong className="text-mfqc-yellow">profiling con eBPF</strong>.
          </p>

          <div className="rounded-none border-l-4 border-mfqc-yellow bg-white/5 p-3 font-mono text-xs text-white/90 sm:text-sm">
            <div className="font-bold text-mfqc-yellow">{MFQC_COPY.roadmapLine}</div>
            <div className="mt-1 text-mfqc-cyan">{MFQC_COPY.lecturesLine}</div>
          </div>
        </div>

        {/* Right Column (5 cols): QR Box */}
        <div className="flex flex-col items-center justify-center border-4 border-mfqc-yellow bg-mfqc-black p-4 text-center shadow-[6px_6px_0px_var(--color-mfqc-cyan)] md:col-span-5 print:col-span-5 print:shadow-none">
          <div className="bg-white p-2.5">
            <OnboardingQR size={220} className="h-[150px] w-[150px] sm:h-[190px] sm:w-[190px]" />
          </div>

          <div className="mt-2.5 block w-full font-mono text-xs font-extrabold tracking-widest text-mfqc-cyan uppercase sm:text-sm">
            ESCANEA PARA ENTRAR
          </div>
          <div className="mt-0.5 block w-full break-words font-mono text-[10px] text-white/75">
            {MFQC_CONFIG.displayUrl}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex w-full flex-col items-start gap-2 border-t border-white/20 pt-3 font-mono text-xs text-mfqc-gray sm:flex-row sm:items-center sm:justify-between sm:text-sm print:flex-row print:items-center">
        <span className="font-bold text-white/85">STUDENT SUPERCOMPUTING &amp; HPC • UNIANDES</span>
        <span className="break-words text-white/85">
          Contacto: <strong className="text-mfqc-yellow">{MFQC_CONFIG.contactEmail}</strong>
        </span>
      </div>

      {/* Brutalist Corner Markers */}
      <div className="absolute -top-2 -left-2 h-4 w-4 bg-mfqc-yellow" />
      <div className="absolute -top-2 -right-2 h-4 w-4 bg-mfqc-cyan" />
      <div className="absolute -bottom-2 -left-2 h-4 w-4 bg-mfqc-cyan" />
      <div className="absolute -bottom-2 -right-2 h-4 w-4 bg-mfqc-yellow" />
    </div>
  );
}
