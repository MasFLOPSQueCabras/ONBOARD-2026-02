import { Slide } from "../components/RevealDeck";
import { SlideSection } from "../components/SlideSection";
import { SlidePoints } from "../components/SlidePoints";
import { StatementSlide } from "../components/StatementSlide";
import { SystolicArray } from "../components/SystolicArray";

export function HeterogeneousHardware() {
  return (
    <Slide>
      {/* 1a. STATEMENT: THE FREE LUNCH IS OVER */}
      <StatementSlide
        brand="MFQC // HETEROGENEIDAD"
        meta="THE FREE LUNCH IS OVER"
        tag="FIN DE LA ESCALA DENNARD"
        statement={
          <>
            <span className="text-mfqc-yellow">«The Free Lunch Is Over»</span>: ya no basta esperar
            un CPU con más gigahertz para acelerar tu código.
          </>
        }
        detail="Desde los 2000, subir frecuencias derrite el silicio. El rendimiento hoy nace del paralelismo, aceleradores especializados y código consciente del hardware."
        accent="yellow"
      />

      {/* 1b. PARADIGMA HETEROGÉNEO */}
      <SlideSection
        brand="MFQC // HETEROGENEIDAD"
        meta="SILICIO ESPECIALIZADO"
        title={
          <>
            El Paradigma <span className="text-mfqc-cyan">Heterogéneo</span>
          </>
        }
        lead="No todo corre en un chip genérico: cada tarea va al silicio que mejor la ejecuta."
      >
        <SlidePoints
          items={[
            {
              tag: "01 // ORQUESTA DE CHIPS",
              title: "CPUs, GPUs, TPUs, DPUs y ASICs",
              body: "Cada arquitectura sacrifica propósito general para multiplicar rendimiento y eficiencia en su dominio.",
              accent: "cyan",
            },
            {
              tag: "02 // OBJETIVO",
              title: "Máximo trabajo por vatio",
              body: "Asignar control, matrices, red y almacenamiento al motor correcto reduce tiempo y calor.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 2a. TPU: MATRICES SISTÓLICAS */}
      <SlideSection
        brand="MFQC // ACELERADORES"
        meta="GOOGLE CLOUD TPU"
        title={
          <>
            Google Cloud TPU: <span className="text-mfqc-yellow">Matriz Sistólica</span>
          </>
        }
        lead="Un ASIC dedicado al álgebra de tensores, sin el overhead de una GPU genérica."
      >
        <SlidePoints
          items={[
            {
              tag: "MATRIX MULTIPLY UNIT",
              title: "Flujo tipo sístole",
              body: "La MXU pasa valores de celda en celda como una onda, sin volver a registros en cada paso.",
              accent: "yellow",
            },
            {
              tag: "BENEFICIO FÍSICO",
              title: "Menos tráfico, más ops/W",
              body: "Reutilizar datos en tránsito recorta accesos a memoria intermedia y dispara la eficiencia.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      <SlideSection
        brand="MFQC // ACELERADORES"
        meta="MXU: FLUJO SISTÓLICO"
        className="systolic-slide"
        bodyClassName="systolic-body"
        title={
          <>
            MXU: <span className="text-mfqc-yellow">Una Onda de Cálculo</span>
          </>
        }
      >
        <SystolicArray />
      </SlideSection>

      {/* 2b. TPU: TOROS ÓPTICOS OCS */}
      <SlideSection
        brand="MFQC // ACELERADORES"
        meta="TPU: TOPOLOGÍA DINÁMICA"
        title={
          <>
            Conmutación Óptica: <span className="text-mfqc-cyan">OCS</span>
          </>
        }
        lead="Reconfigurar la red física de miles de TPUs en tiempo real usando haces de luz."
      >
        <SlidePoints
          items={[
            {
              tag: "OPTICAL CIRCUIT SWITCHES",
              title: "Espejos microscópicos",
              body: "Enlazan TPUs v4/v5p en mallas 3D en forma de toro redirigiendo luz directo entre racks.",
              accent: "cyan",
            },
            {
              tag: "RESILIENCIA",
              title: "Rodea nodos con fallos",
              body: "Adapta la topología al modelo y aísla hardware dañado sin detener el entrenamiento.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 3a. TENSTORRENT: NÚCLEOS TENSIX */}
      <SlideSection
        brand="MFQC // ACELERADORES"
        meta="RISC-V & FLUJO ESPACIAL"
        title={
          <>
            Tenstorrent: <span className="text-mfqc-cyan">Núcleos Tensix</span>
          </>
        }
        lead="Arquitectura modular basada en RISC-V (liderada por Jim Keller) para flujo espacial de grafos."
      >
        <SlidePoints
          items={[
            {
              tag: "WORMHOLE & BLACKHOLE",
              title: "Cuadrícula de núcleos Tensix",
              body: "Cada núcleo combina motores matriciales y SRAM ultrarrápida acoplada directo al cálculo.",
              accent: "cyan",
            },
            {
              tag: "5 «BABY CORES» RISC-V",
              title: "Control fino por núcleo",
              body: "Orquestan paquetes, formatos numéricos y sincronización local sin depender de una CPU central.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 3b. TENSTORRENT: NOC BIDIMENSIONAL */}
      <SlideSection
        brand="MFQC // ACELERADORES"
        meta="RED EN CHIP 2D"
        title={
          <>
            Tenstorrent: <span className="text-mfqc-yellow">NoC 2D</span>
          </>
        }
        lead="Cambiar coherencia de caché global por una red programable sobre el propio silicio."
      >
        <SlidePoints
          items={[
            {
              tag: "SIN COHERENCIA GLOBAL",
              title: "Menos área y menos vatios",
              body: "Evita el enorme costo energético de mantener cachés coherentes entre cientos de núcleos.",
              accent: "yellow",
            },
            {
              tag: "GRAFO EN SILICIO",
              title: "Datos de núcleo a núcleo",
              body: "El compilador mapea el grafo neuronal directo en la malla 2D sin pasar por RAM externa.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 4a. RDMA & KERNEL BYPASS */}
      <SlideSection
        brand="MFQC // RED INTELIGENTE"
        meta="RDMA & KERNEL BYPASS"
        title={
          <>
            RDMA y <span className="text-mfqc-yellow">Kernel Bypass</span>
          </>
        }
        lead="De nada sirve tener chips especializados si la red frena cada intercambio de datos."
      >
        <SlidePoints
          items={[
            {
              tag: "TCP/IP TRADICIONAL",
              title: "El peaje del sistema operativo",
              body: "Cada paquete cruza el kernel Linux, disparando interrupciones, copias y cambios de contexto.",
              accent: "yellow",
            },
            {
              tag: "ZERO-COPY",
              title: "Acceso directo a memoria",
              body: "Con RDMA la tarjeta de red lee y escribe directo en la memoria del proceso remoto.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 4b. STATEMENT: GPUDIRECT RDMA */}
      <StatementSlide
        brand="MFQC // RED INTELIGENTE"
        meta="GPUDIRECT RDMA"
        tag="LATENCIA EXTREMA: ~1 MICROSEGUNDO"
        statement={
          <>
            Mover tensores de <span className="text-mfqc-cyan">VRAM a VRAM</span> entre servidores
            en ~1 µs, sin despertar la CPU ni tocar la RAM host.
          </>
        }
        detail="GPUDirect RDMA une PCIe con InfiniBand o RoCEv2: cero copias en memoria del sistema, cero cambios de contexto y ancho de banda pleno."
        accent="cyan"
      />

      {/* 5a. SILICIO DE RED: CONNECTX & PENSANDO */}
      <SlideSection
        brand="MFQC // RED INTELIGENTE"
        meta="NICS PROGRAMABLES"
        title={
          <>
            Silicio de Red: <span className="text-mfqc-yellow">ConnectX</span> y{" "}
            <span className="text-mfqc-cyan">Pensando</span>
          </>
        }
        lead="Las tarjetas de red modernas son aceleradores dedicados para telemetría y congestión."
      >
        <SlidePoints
          items={[
            {
              tag: "400–800 Gb/s POR PUERTO",
              title: "ConnectX-7/8 y Pollara 400",
              body: "Integran motores de silicio especializados para mover flujos masivos a velocidad de línea.",
              accent: "yellow",
            },
            {
              tag: "CONTROL ADAPTATIVO",
              title: "Reacción en tiempo real",
              body: "Ajustan tasas de envío en microsegundos según la congestión real del tejido de red.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 5b. TELEMETRÍA & ULTRA ETHERNET */}
      <SlideSection
        brand="MFQC // RED INTELIGENTE"
        meta="ESTÁNDAR ABIERTO: UEC"
        title={
          <>
            Redes para IA: <span className="text-mfqc-yellow">Ultra Ethernet</span>
          </>
        }
        lead="Evolucionar Ethernet para soportar el tráfico colectivo de IA sin pérdida de paquetes."
      >
        <SlidePoints
          items={[
            {
              tag: "TELEMETRÍA EN VUELO",
              title: "Latencia y buffers por paquete",
              body: "Miden el estado de la red en cada salto para regular ventanas en InfiniBand y RoCEv2.",
              accent: "yellow",
            },
            {
              tag: "ULTRA ETHERNET (UEC)",
              title: "Alternativa abierta a escala",
              body: "Estándar diseñado desde cero para entrenamiento distribuido, multipathing y baja tail latency.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 6a. DATA PROCESSING UNITS (DPUS) */}
      <SlideSection
        brand="MFQC // RED INTELIGENTE"
        meta="EL TERCER PILAR: DPUS"
        title={
          <>
            Data Processing Units (<span className="text-mfqc-yellow">DPUs</span>)
          </>
        }
        lead="Junto a CPU y GPU, la DPU convierte la tarjeta de red en un computador autónomo."
      >
        <SlidePoints
          items={[
            {
              tag: "BLUEFIELD & ELBA",
              title: "Núcleos ARM + criptografía",
              body: "Integran procesadores ARM de 64 bits y aceleradores PCIe dedicados en la propia NIC.",
              accent: "yellow",
            },
            {
              tag: "OFFLOAD TOTAL",
              title: "100% de CPU para cómputo",
              body: "Asumen pila de red, almacenamiento (Lustre / NVMe-oF) y seguridad sin interrumpir al usuario.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 6b. IN-NETWORK COMPUTING & SHARP */}
      <SlideSection
        brand="MFQC // RED INTELIGENTE"
        meta="CÓMPUTO EN TRÁNSITO"
        title={
          <>
            In-Network Computing: <span className="text-mfqc-cyan">SHARP</span>
          </>
        }
        lead="Ejecutar operaciones matemáticas dentro del propio switch mientras los datos viajan."
      >
        <SlidePoints
          items={[
            {
              tag: "NVIDIA SHARP",
              title: "Reducciones en el cable",
              body: "Switches y DPUs calculan AllReduce, sumas y mínimos de gradientes en pleno tránsito.",
              accent: "cyan",
            },
            {
              tag: "MENOS TRÁFICO",
              title: "Entrenamiento más veloz",
              body: "Reduce a la mitad los viajes redundantes entre nodos y acelera cada sincronización colectiva.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>
    </Slide>
  );
}
