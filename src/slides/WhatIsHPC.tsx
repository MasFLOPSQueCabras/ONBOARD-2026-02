import { Slide } from "../components/RevealDeck";
import { SlideSection } from "../components/SlideSection";
import { FeatureItem } from "../components/FeatureItem";
import { SlidePoints } from "../components/SlidePoints";
import { ComputeTransformation, ConnectedCluster } from "../components/ComputeArchitecture";

export function WhatIsHPC() {
  return (
    <Slide id="what-is-hpc">
      {/* 1. CLÚSTER: CÓMPUTO */}
      <SlideSection
        data-auto-animate
        data-auto-animate-id="compute-architecture"
        data-auto-animate-duration="0.55"
        data-auto-animate-unmatched="false"
        className="architecture-slide"
        bodyClassName="architecture-body"
        brand="MFQC // HPC"
        meta="CAPA 01: CÓMPUTO"
        title={
          <>
            ¿Qué es un clúster <span className="text-mfqc-yellow">HPC</span>?
          </>
        }
        lead="Varios servidores coordinados que actúan como un solo supercomputador."
      >
        <div className="architecture-layout">
          <FeatureItem tag="01 / CÓMPUTO" title="Nodos de Cómputo">
            Cada servidor reúne CPUs de alto rendimiento, RAM y aceleradores GPU para ejecutar miles
            de cálculos en paralelo.
          </FeatureItem>
          <ComputeTransformation />
        </div>
      </SlideSection>

      {/* 2. CLÚSTER: RED */}
      <SlideSection
        data-auto-animate
        data-auto-animate-id="compute-architecture"
        data-auto-animate-duration="0.55"
        data-auto-animate-unmatched="false"
        className="architecture-slide"
        bodyClassName="architecture-body"
        brand="MFQC // HPC"
        meta="CAPA 02: INTERCONEXIÓN"
        title={
          <>
            Red de <span className="text-mfqc-cyan">Baja Latencia</span>
          </>
        }
        lead="Sin una red dedicada, los servidores solo son máquinas aisladas."
      >
        <div className="architecture-layout">
          <FeatureItem tag="02 / RED" title="InfiniBand & RDMA" accent="cyan">
            Enlaces de cientos de Gb/s y latencia de microsegundos para mover datos directo entre
            nodos sin frenar el cálculo.
          </FeatureItem>
          <ConnectedCluster />
        </div>
      </SlideSection>

      {/* 3. ALMACENAMIENTO PARALELO */}
      <SlideSection
        brand="MFQC // HPC"
        meta="CAPA 03: ALMACENAMIENTO"
        title={
          <>
            Almacenamiento <span className="text-mfqc-yellow">Paralelo</span>
          </>
        }
        lead="Miles de núcleos necesitan leer y escribir datasets masivos al mismo tiempo."
      >
        <SlidePoints
          items={[
            {
              tag: "01 // SISTEMAS DISTRIBUIDOS",
              title: "Lustre, BeeGFS y NFS",
              body: "Exponen un espacio de archivos compartido accesible desde todos los nodos a la vez.",
              accent: "yellow",
            },
            {
              tag: "02 // ANCHO DE BANDA AGREGADO",
              title: "Terabytes por segundo",
              body: "Reparten bloques entre decenas de servidores de disco para evitar cuellos de botella en I/O.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 4. PLANIFICADOR & ORQUESTACIÓN */}
      <SlideSection
        brand="MFQC // HPC"
        meta="CAPA 04: ORQUESTACIÓN"
        title={
          <>
            El Planificador: <span className="text-mfqc-cyan">Slurm</span>
          </>
        }
        lead="Decide quién ejecuta qué, en qué nodos y con qué recursos."
      >
        <SlidePoints
          items={[
            {
              tag: "01 // COLAS DE TRABAJO",
              title: "Prioridad y aislamiento",
              body: "Ordena trabajos por cola, tiempo límite y recursos solicitados sin que los usuarios se pisen.",
              accent: "cyan",
            },
            {
              tag: "02 // ASIGNACIÓN EXACTA",
              title: "Núcleos, RAM y GPUs",
              body: "Reserva topologías completas de nodos y balancea carga térmica y energética en el clúster.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 5. SCC: LÍMITE ENERGÉTICO */}
      <SlideSection
        brand="MFQC // SCC"
        meta="STUDENT CLUSTER COMPETITION"
        title={
          <>
            El Desafío: <span className="text-mfqc-yellow">SCC</span>
          </>
        }
        lead="Construir y operar esas 4 capas desde cero bajo un presupuesto eléctrico real."
      >
        <SlidePoints
          items={[
            {
              tag: "01 // STACK COMPLETO",
              title: "Desde el metal hasta el código",
              body: "Instalar Linux, red, almacenamiento, compiladores y librerías numéricas en servidores reales.",
              accent: "yellow",
            },
            {
              tag: "02 // TECHO FÍSICO",
              title: "Máximo 3,000 Watts",
              body: "Medidores en vivo vigilan el consumo segundo a segundo: pasarse implica penalización inmediata.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 6. SCC: LA CARRERA */}
      <SlideSection
        brand="MFQC // SCC"
        meta="48 HORAS NON-STOP"
        title={
          <>
            48 Horas de <span className="text-mfqc-cyan">Benchmarks y Ciencia</span>
          </>
        }
        lead="Una maratón internacional donde cada watt y cada segundo cuentan."
      >
        <SlidePoints
          items={[
            {
              tag: "01 // BENCHMARKS ESTÁNDAR",
              title: "HPL y HPCG",
              body: "Exprimir el máximo rendimiento sostenido en cálculo denso y acceso a memoria dentro de 3,000 W.",
              accent: "yellow",
            },
            {
              tag: "02 // CIENCIA REAL",
              title: "Aplicaciones de frontera",
              body: "Acelerar simulaciones de clima, dinámica molecular, astrofísica e IA contra equipos de todo el mundo.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>
    </Slide>
  );
}
