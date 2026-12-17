import { SlideSection } from "../components/SlideSection";
import { DSX_POD_FACTS, DSX_POD_SPECS, VERA_RUBIN_FACTS } from "../data/hardware";

const SPEC_ACCENT = {
  yellow: {
    border: "border-mfqc-yellow",
    value: "text-mfqc-yellow",
  },
  cyan: {
    border: "border-mfqc-cyan",
    value: "text-mfqc-cyan",
  },
  pink: {
    border: "border-mfqc-pink",
    value: "text-mfqc-pink",
  },
} as const;

export function VeraRubinDsx() {
  return (
    <SlideSection
      brand="MFQC // GTC BERLÍN 2026"
      meta="DEL RACK A LA FÁBRICA DE IA"
      title={
        <>
          Vera Rubin NVL72 <span className="text-mfqc-cyan">+ DSX POD</span>
        </>
      }
      lead="El rack reúne los aceleradores; el pod integra la infraestructura necesaria para desplegarlos."
    >
      <div
        className="grid grid-cols-1 gap-3 @min-[768px]/deck:grid-cols-2 @min-[768px]/deck:gap-6"
        data-rubin-dsx
      >
        {[
          {
            title: "RACK // VERA RUBIN NVL72",
            facts: VERA_RUBIN_FACTS,
            accent: "border-mfqc-cyan",
          },
          { title: "DESPLIEGUE // DSX POD", facts: DSX_POD_FACTS, accent: "border-mfqc-yellow" },
        ].map(({ title, facts, accent }) => (
          <article
            key={title}
            className={`border-l-4 bg-white/5 p-3 @min-[768px]/deck:p-5 ${accent}`}
          >
            <h3 className="font-mono text-[11px]! @min-[768px]/deck:text-[20px]!">{title}</h3>
            <dl className="mt-2 space-y-2 @min-[768px]/deck:mt-4 @min-[768px]/deck:space-y-4">
              {facts.map((fact) => (
                <div key={fact.display}>
                  <dt className="font-mono text-[13px] font-bold text-mfqc-yellow @min-[768px]/deck:text-[24px]">
                    {fact.display}
                  </dt>
                  <dd className="m-0 text-[11px] leading-snug text-mfqc-gray @min-[768px]/deck:text-[18px]">
                    {fact.basis}
                  </dd>
                </div>
              ))}
            </dl>
            <a
              className="mt-3 inline-block font-mono text-[10px] text-mfqc-cyan underline @min-[768px]/deck:text-[13px]"
              href={facts[0]?.sourceUrl}
              target="_blank"
              rel="noreferrer"
            >
              Fuente NVIDIA · {facts[0]?.referenceDate}
            </a>
          </article>
        ))}
      </div>
    </SlideSection>
  );
}

export function DsxPodSpecs() {
  const source = DSX_POD_FACTS[0];
  return (
    <SlideSection
      brand="MFQC // GTC BERLÍN 2026"
      meta="ESPECIFICACIONES: 1 CONTENEDOR = 7 RACKS"
      title={
        <>
          DSX POD: <span className="text-mfqc-yellow">En Números</span>
        </>
      }
      lead="Un contenedor modular (~28 toneladas) concentra 7 racks Vera Rubin NVL72 listos para operar."
    >
      <div className="flex w-full max-w-[1380px] flex-col gap-2.5 @min-[768px]/deck:gap-5">
        <div
          className="grid grid-cols-2 gap-2 @min-[768px]/deck:grid-cols-4 @min-[768px]/deck:gap-5"
          data-dsx-pod-specs
        >
          {DSX_POD_SPECS.map((spec) => {
            const accent = SPEC_ACCENT[spec.accent];
            return (
              <article
                key={spec.label}
                className={`min-w-0 border-t-4 bg-white/[0.03] p-2.5 @min-[768px]/deck:p-5 ${accent.border}`}
              >
                <span className="block font-mono text-[9.5px] font-bold tracking-[0.1em] text-mfqc-gray uppercase @min-[768px]/deck:text-[13px]">
                  {spec.label}
                </span>
                <p
                  className={`mt-1! font-mono text-[15px]! leading-tight! font-bold @min-[768px]/deck:mt-2! @min-[768px]/deck:text-[30px]! ${accent.value}`}
                >
                  {spec.value}
                </p>
                <p className="mt-1! font-sans text-[10.5px]! leading-snug! text-mfqc-gray @min-[768px]/deck:mt-2! @min-[768px]/deck:text-[16px]!">
                  {spec.detail}
                </p>
              </article>
            );
          })}
        </div>

        <p className="font-mono text-[9.5px]! leading-snug! text-mfqc-gray @min-[768px]/deck:text-[14px]!">
          FLOPS en NVFP4 (IA baja precisión, no FP64). Memoria y BW agregados escalan 7 racks NVL72;
          precio estimado de mercado (sin lista oficial).{" "}
          {source && (
            <a
              href={source.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="text-mfqc-cyan underline"
            >
              Fuente NVIDIA · {source.referenceDate}
            </a>
          )}
        </p>
      </div>
    </SlideSection>
  );
}
