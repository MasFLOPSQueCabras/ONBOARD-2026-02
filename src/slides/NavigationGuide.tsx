import { SlideSection } from "../components/SlideSection";

export function NavigationGuide() {
  return (
    <SlideSection
      id="navigation"
      brand="MFQC // GUÍA"
      meta="EXPLORA A TU RITMO"
      title="Cómo navegar"
    >
      <div className="flex flex-col gap-4 font-sans text-[15px] @min-[768px]/deck:gap-7 @min-[768px]/deck:text-[25px]">
        <p>
          <kbd className="font-mono text-mfqc-yellow">↑ / ↓</kbd> Avanza o retrocede dentro de la
          sección.
        </p>
        <p>
          <kbd className="font-mono text-mfqc-cyan">← / →</kbd> Cambia de sección.
        </p>
        <p>
          <kbd className="font-mono text-mfqc-yellow">Esc</kbd> Abre el mapa de diapositivas.
        </p>
        <p>En tu celular, desliza el dedo o toca las flechas.</p>
      </div>
    </SlideSection>
  );
}
