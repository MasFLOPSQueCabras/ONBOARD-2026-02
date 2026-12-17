import { SlideSection } from "../components/SlideSection";

export function NavigationGuide() {
  return (
    <SlideSection
      id="navigation"
      brand="MFQC // GUÍA"
      meta="EXPLORA A TU RITMO"
      title="Cómo navegar"
      lead="La presentación está organizada en secciones horizontales y profundidad vertical."
    >
      <div className="grid max-w-[1380px] grid-cols-1 gap-2.5 @min-[768px]/deck:grid-cols-2 @min-[768px]/deck:gap-6">
        <article className="border-t-4 border-mfqc-yellow bg-white/[0.03] p-3 @min-[768px]/deck:p-6">
          <kbd className="font-mono text-[14px] font-bold text-mfqc-yellow @min-[768px]/deck:text-[24px]">
            ↑ / ↓
          </kbd>
          <p className="mt-1.5! font-sans text-[13px]! leading-snug! text-white/90 @min-[768px]/deck:mt-3! @min-[768px]/deck:text-[22px]!">
            Avanza o retrocede dentro de la sección actual.
          </p>
        </article>

        <article className="border-t-4 border-mfqc-cyan bg-white/[0.03] p-3 @min-[768px]/deck:p-6">
          <kbd className="font-mono text-[14px] font-bold text-mfqc-cyan @min-[768px]/deck:text-[24px]">
            ← / →
          </kbd>
          <p className="mt-1.5! font-sans text-[13px]! leading-snug! text-white/90 @min-[768px]/deck:mt-3! @min-[768px]/deck:text-[22px]!">
            Salta a la sección anterior o siguiente.
          </p>
        </article>

        <article className="border-t-4 border-mfqc-yellow bg-white/[0.03] p-3 @min-[768px]/deck:p-6">
          <kbd className="font-mono text-[14px] font-bold text-mfqc-yellow @min-[768px]/deck:text-[24px]">
            Esc
          </kbd>
          <p className="mt-1.5! font-sans text-[13px]! leading-snug! text-white/90 @min-[768px]/deck:mt-3! @min-[768px]/deck:text-[22px]!">
            Abre el mapa general de diapositivas.
          </p>
        </article>

        <article className="border-t-4 border-mfqc-cyan bg-white/[0.03] p-3 @min-[768px]/deck:p-6">
          <span className="font-mono text-[14px] font-bold text-mfqc-cyan @min-[768px]/deck:text-[24px]">
            Táctil
          </span>
          <p className="mt-1.5! font-sans text-[13px]! leading-snug! text-white/90 @min-[768px]/deck:mt-3! @min-[768px]/deck:text-[22px]!">
            En celular, desliza el dedo o toca las flechas.
          </p>
        </article>
      </div>
    </SlideSection>
  );
}
