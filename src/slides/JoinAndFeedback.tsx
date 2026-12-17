import { Slide } from "../components/RevealDeck";
import { MFQC_CONFIG } from "../config";
import { SlideSection } from "../components/SlideSection";
import { SlidePoints } from "../components/SlidePoints";
import { FeatureItem } from "../components/FeatureItem";

export function JoinAndFeedback() {
  return (
    <Slide id="feedback">
      {/* 1a. FEEDBACK: PREGUNTA 1 */}
      <SlideSection
        brand="MFQC // FEEDBACK"
        meta="MURO DE POST-ITS: PREGUNTA 01"
        title={
          <>
            ¡Deja tu <span className="text-mfqc-yellow">Post-it</span>!
          </>
        }
        lead="Toma un Post-it y un marcador, escribe tu idea y pégala en el muro."
      >
        <div className="max-w-[1320px]">
          <FeatureItem tag="PREGUNTA 01 / IMAGINA" title="¿Qué correrías en 1,000 GPUs?">
            Si tuvieras acceso ilimitado a un supercomputador por un día, ¿qué modelo entrenarías,
            qué fenómeno simularías o qué problema intentarías resolver?
          </FeatureItem>
        </div>
      </SlideSection>

      {/* 1b. FEEDBACK: PREGUNTA 2 */}
      <SlideSection
        brand="MFQC // FEEDBACK"
        meta="MURO DE POST-ITS: PREGUNTA 02"
        title={
          <>
            ¿Qué Quieres <span className="text-mfqc-cyan">Aprender</span>?
          </>
        }
        lead="El semillero lo construimos entre todos según lo que te apasiona explorar."
      >
        <SlidePoints
          items={[
            {
              tag: "01 // INFRAESTRUCTURA",
              title: "Linux, BMC y Redes",
              body: "Operación bare-metal, InfiniBand, Slurm y administración de clústeres reales.",
              accent: "yellow",
            },
            {
              tag: "02 // ACELERACIÓN",
              title: "GPUs, Mojo y Profiling",
              body: "Escritura de kernels paralelos, optimización de memoria y observabilidad con eBPF.",
              accent: "cyan",
            },
            {
              tag: "03 // CIENCIA E IA",
              title: "Simulaciones y Modelos",
              body: "Física computacional, clima, dinámica molecular y entrenamiento distribuido.",
              accent: "pink",
            },
          ]}
        />
      </SlideSection>

      {/* 2a. ÚNETE AL EQUIPO */}
      <SlideSection
        brand="MFQC // ONBOARDING"
        meta="COMUNIDAD & CONTACTO"
        title={
          <>
            Únete a <span className="text-mfqc-yellow">Más FLOPS que Cabras</span> 🐐
          </>
        }
        lead="Buscamos estudiantes curiosos y profesores colaboradores rumbo a SC, CARLA y ASC 2027."
      >
        <div className="grid max-w-[1380px] grid-cols-1 gap-3 @min-[768px]/deck:grid-cols-2 @min-[768px]/deck:gap-6">
          <article className="border-t-4 border-mfqc-yellow bg-white/[0.03] p-4 @min-[768px]/deck:p-6">
            <span className="block font-mono text-[10px] font-bold tracking-[0.12em] text-mfqc-yellow uppercase @min-[768px]/deck:text-[14px]">
              CORREO DIRECTO
            </span>
            <h3 className="mt-1.5! font-sans! text-[16px]! font-bold text-white @min-[768px]/deck:mt-3! @min-[768px]/deck:text-[30px]!">
              <a
                href={`mailto:${MFQC_CONFIG.contactEmail}`}
                className="break-all text-white no-underline hover:text-mfqc-yellow"
              >
                {MFQC_CONFIG.contactEmail}
              </a>
            </h3>
          </article>

          <article className="border-t-4 border-mfqc-cyan bg-white/[0.03] p-4 @min-[768px]/deck:p-6">
            <span className="block font-mono text-[10px] font-bold tracking-[0.12em] text-mfqc-cyan uppercase @min-[768px]/deck:text-[14px]">
              CÓDIGO & PROYECTOS
            </span>
            <h3 className="mt-1.5! font-sans! text-[16px]! font-bold text-white @min-[768px]/deck:mt-3! @min-[768px]/deck:text-[30px]!">
              <a
                href={MFQC_CONFIG.githubOrgUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-mfqc-cyan no-underline hover:underline"
              >
                github.com/MasFLOPSQueCabras
              </a>
            </h3>
          </article>
        </div>
      </SlideSection>
    </Slide>
  );
}
