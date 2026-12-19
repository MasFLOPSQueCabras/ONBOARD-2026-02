import { Slide } from "../components/RevealDeck";
import carlaGroupPhoto from "../assets/CARLA_SCC_GROUP.jpeg";
import { SlideSection } from "../components/SlideSection";
import { SlidePoints } from "../components/SlidePoints";

export function CarlaSCC2026() {
  return (
    <Slide>
      {/* 1a. HITO CARLA 2026 */}
      <SlideSection
        brand="MFQC // CARLA 2026"
        meta="EXPERIENCIA EN COMPETENCIA"
        title={
          <>
            Hito: <span className="text-mfqc-yellow">SCC CARLA 2026</span>
          </>
        }
        lead="Representamos a UniAndes en la competencia latinoamericana de supercomputación sobre hardware real."
      >
        <SlidePoints
          items={[
            {
              tag: "INFRAESTRUCTURA REAL",
              title: "Bare-metal bajo presión",
              body: "Control remoto por BMC y resolución de fallos críticos en vivo durante la competencia.",
              accent: "yellow",
            },
            {
              tag: "RENDIMIENTO",
              title: "InfiniBand + BLAS + HPL",
              body: "Ajuste fino de red y librerías numéricas sobre infraestructura de centro de datos.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 1b. FOTOGRAFÍA DEL EQUIPO */}
      <SlideSection brand="MFQC // EQUIPO" meta="FOTOGRAFÍA OFICIAL DEL EQUIPO">
        <div className="flex flex-col items-center justify-center gap-4">
          <img
            src={carlaGroupPhoto}
            alt="Equipo Más FLOPS que Cabras en SCC CARLA 2026"
            width={720}
            height={520}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            className="max-h-[300px] w-full max-w-[720px] border-4 border-mfqc-yellow object-cover shadow-[8px_8px_0px_var(--color-mfqc-cyan)] @min-[768px]/deck:max-h-[520px] @min-[768px]/deck:shadow-[14px_14px_0px_var(--color-mfqc-cyan)]"
          />
          <div className="flex flex-col items-center justify-center gap-1 text-center">
            <span className="font-mono text-[11px] font-bold tracking-wide text-mfqc-cyan uppercase @min-[768px]/deck:text-[15px]">
              Semillero Más FLOPS que Cabras
            </span>
            <span className="font-mono text-[9.5px] font-semibold tracking-wider text-mfqc-yellow uppercase @min-[768px]/deck:text-[12px]">
              [ Equipo UniAndes · CARLA SCC 2026 ]
            </span>
          </div>
        </div>
      </SlideSection>

      {/* 2a. DOMINIO: BMC & BAREMETAL */}
      <SlideSection
        brand="MFQC // CARLA 2026"
        meta="INFRAESTRUCTURA & BARE-METAL"
        title={
          <>
            BMC y <span className="text-mfqc-cyan">Servidores Bare-Metal</span>
          </>
        }
        lead="Operar servidores reales empieza mucho antes de que arranque el kernel Linux."
      >
        <SlidePoints
          items={[
            {
              tag: "CONTROL REMOTO",
              title: "BMC e IPMI",
              body: "Encender, configurar BIOS e instalar nodos desde cero sin estar frente al rack.",
              accent: "yellow",
            },
            {
              tag: "DIAGNÓSTICO EN VIVO",
              title: "Fallos de hardware y red",
              body: "Detectar enlaces caídos, sensores térmicos y bloqueos bajo reloj de competencia.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 2b. DOMINIO: INFINIBAND & HPL */}
      <SlideSection
        brand="MFQC // CARLA 2026"
        meta="MÁXIMO RENDIMIENTO"
        title={
          <>
            InfiniBand, <span className="text-mfqc-yellow">BLAS y HPL</span>
          </>
        }
        lead="Exprimir cada FLOP disponible sin cruzar el presupuesto energético."
      >
        <SlidePoints
          items={[
            {
              tag: "INTERCONEXIÓN",
              title: "Tuning de InfiniBand",
              body: "Ajuste de topología, colas MPI y enlaces RDMA para minimizar latencia entre nodos.",
              accent: "cyan",
            },
            {
              tag: "ÁLGEBRA ACELERADA",
              title: "BLAS/LAPACK en Linpack",
              body: "Compilación y sintonía fina de parámetros HPL para maximizar TFLOPS por vatio.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>
    </Slide>
  );
}
