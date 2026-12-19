import { SlideSection } from "../components/SlideSection";
import { OnboardingQR } from "../components/OnboardingQR";

export function Connect({ onOpenPoster }: { onOpenPoster: () => void }) {
  return (
    <SlideSection id="connect" brand="MFQC // CONÉCTATE" meta="ESCANEA & COMPARTE">
      <div className="flex flex-col items-center justify-center gap-3.5 @min-[768px]/deck:gap-6">
        <div className="inline-flex border-4 border-mfqc-yellow bg-white p-3.5 shadow-[8px_8px_0px_var(--color-mfqc-cyan)] @min-[768px]/deck:border-[6px] @min-[768px]/deck:p-6 @min-[768px]/deck:shadow-[16px_16px_0px_var(--color-mfqc-cyan)]">
          <OnboardingQR
            size={420}
            className="h-[220px] w-[220px] @min-[640px]/deck:h-[260px] @min-[640px]/deck:w-[260px] @min-[768px]/deck:h-[370px] @min-[768px]/deck:w-[370px] @min-[1024px]/deck:h-[400px] @min-[1024px]/deck:w-[400px]"
          />
        </div>

        <span className="max-w-[340px] text-center font-mono text-[11px] font-bold tracking-[0.12em] text-mfqc-yellow uppercase @min-[640px]/deck:max-w-none @min-[768px]/deck:text-[16px] @min-[768px]/deck:tracking-[0.14em]">
          [ ESCANEA PARA VER ESTA PRESENTACIÓN EN TU CELULAR ]
        </span>

        <div className="mt-0.5 @min-[768px]/deck:mt-1">
          <button
            type="button"
            onClick={onOpenPoster}
            className="min-h-16 @min-[768px]/deck:min-h-11 cursor-pointer border-none bg-mfqc-cyan px-5 py-2.5 font-mono text-[12px] font-extrabold tracking-[0.1em] text-mfqc-black uppercase shadow-[3px_3px_0px_var(--color-mfqc-yellow)] transition-all hover:bg-white @min-[768px]/deck:px-7 @min-[768px]/deck:py-3.5 @min-[768px]/deck:text-[15px] @min-[768px]/deck:shadow-[4px_4px_0px_var(--color-mfqc-yellow)]"
          >
            Ver Cartel / Imprimir 📄
          </button>
        </div>
      </div>
    </SlideSection>
  );
}
