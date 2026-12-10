import { SlideSection } from "../components/SlideSection";

export function NavigationGuide() {
  return (
    <SlideSection
      id="navigation"
      brand="MFQC // GUÍA"
      meta="EXPLORA A TU RITMO"
      title="Cómo navegar esta presentación"
    >
      <div className="flex flex-col gap-4 font-sans text-[15px] @min-[768px]/deck:gap-7 @min-[768px]/deck:text-[25px]">
        <p>
          <kbd className="font-mono text-mfqc-yellow">↑ / ↓</kbd> Diapositiva anterior o siguiente
          dentro de la misma sección.
        </p>
        <p>
          <kbd className="font-mono text-mfqc-cyan">← / →</kbd> Sección anterior o siguiente.
        </p>
        <p>
          <kbd className="font-mono text-mfqc-yellow">Esc</kbd> Ver el mapa de la presentación.
        </p>
        <p>En tu celular, usa las flechas en pantalla.</p>
      </div>
      <p className="mt-5! font-mono text-[11px]! text-mfqc-gray @min-[768px]/deck:mt-8! @min-[768px]/deck:text-[18px]!">
        Algunas diapositivas revelan elementos paso a paso antes de avanzar.
      </p>
    </SlideSection>
  );
}
