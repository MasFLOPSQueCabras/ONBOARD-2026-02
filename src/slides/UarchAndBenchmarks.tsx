import { Slide } from "../components/RevealDeck";
import { SlideSection } from "../components/SlideSection";
import { SlidePoints } from "../components/SlidePoints";
import { StatementSlide } from "../components/StatementSlide";
import { MemoryLatencyChart } from "../components/charts/MemoryLatencyChart";

export function UarchAndBenchmarks() {
  return (
    <Slide id="architecture">
      {/* 1. UARCH: CPU & MEMORIA */}
      <SlideSection
        brand="MFQC // UARCH"
        meta="MICROARQUITECTURA DE CPU"
        title={
          <>
            CPU y <span className="text-mfqc-yellow">Memoria</span>
          </>
        }
        lead="Antes de optimizar un clúster, entendemos cómo se mueven los datos dentro de un servidor."
      >
        <SlidePoints
          items={[
            {
              tag: "VECTORIZACIÓN",
              title: "Registros SIMD",
              body: "Instrucciones AVX-512 y AVX10 operan sobre múltiples datos en un solo ciclo.",
              accent: "yellow",
            },
            {
              tag: "LOCALIDAD",
              title: "Cachés L1 / L2 / L3 y NUMA",
              body: "Mantener datos en caché y en el mismo socket NUMA evita saltos costosos de latencia.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 2. UARCH: GPUS & ACELERADORES */}
      <SlideSection
        brand="MFQC // UARCH"
        meta="ACELERADORES"
        title={
          <>
            GPUs y <span className="text-mfqc-cyan">Aceleradores</span>
          </>
        }
        lead="Cuando el problema admite paralelismo masivo, la CPU delega el trabajo pesado."
      >
        <SlidePoints
          items={[
            {
              tag: "PARALELISMO MASIVO",
              title: "Decenas de miles de hilos",
              body: "Arquitecturas pensadas para throughput sostenido en lugar de latencia de un solo hilo.",
              accent: "cyan",
            },
            {
              tag: "MEMORIA Y BUS",
              title: "GDDR / HBM3e y PCIe Gen 5",
              body: "Altísimo ancho de banda interno conectado al servidor por carriles PCIe o enlaces dedicados.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 3. BENCHMARK: HPL LINPACK */}
      <SlideSection
        brand="MFQC // BENCHMARKS"
        meta="MÉTRICA: TFLOPS (FP64)"
        title={
          <>
            Benchmark: <span className="text-mfqc-yellow">HPL (Linpack)</span>
          </>
        }
        lead="El estándar oficial que clasifica a los supercomputadores del ranking TOP500."
      >
        <SlidePoints
          items={[
            {
              tag: "QUÉ EJECUTA",
              title: "Sistemas lineales densos",
              body: "Factorización LU en doble precisión (FP64) dominada por multiplicación de matrices.",
              accent: "yellow",
            },
            {
              tag: "QUÉ MIDE",
              title: "Techo real de FLOPS",
              body: "Evalúa cuánto del pico teórico del hardware logra sostenerse en cómputo intensivo.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 4. BENCHMARK: STREAM */}
      <SlideSection
        brand="MFQC // BENCHMARKS"
        meta="MÉTRICA: GB/s"
        title={
          <>
            Benchmark: <span className="text-mfqc-cyan">STREAM</span>
          </>
        }
        lead="Mide la velocidad real a la que la memoria principal alimenta a los núcleos."
      >
        <SlidePoints
          items={[
            {
              tag: "CUATRO KERNELS",
              title: "Copy, Scale, Add y Triad",
              body: "Operaciones vectoriales simples que saturan los canales de memoria DDR5.",
              accent: "cyan",
            },
            {
              tag: "POR QUÉ IMPORTA",
              title: "Ancho de banda sostenido",
              body: "Define el límite real para códigos memory-bound, mucho más allá de los TFLOPS.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 5. BENCHMARK: MULTICHASE */}
      <SlideSection
        brand="MFQC // BENCHMARKS"
        meta="MÉTRICA: NANOSEGUNDOS"
        title={
          <>
            Latencia Real: <span className="text-mfqc-yellow">multichase</span>
          </>
        }
        lead="Mide cuánto tarda exactamente leer un dato desde cada nivel de memoria."
      >
        <SlidePoints
          items={[
            {
              tag: "TÉCNICA",
              title: "Pointer chasing",
              body: "Encadena lecturas dependientes para impedir que el procesador prediga el siguiente acceso.",
              accent: "yellow",
            },
            {
              tag: "DIAGNÓSTICO",
              title: "L1, L2, L3 y RAM",
              body: "Expone en nanosegundos el salto de costo entre caché local, RAM local y socket remoto.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 6. BENCHMARK: HWLOC */}
      <SlideSection
        brand="MFQC // BENCHMARKS"
        meta="TOPOLOGÍA DEL SERVIDOR"
        title={
          <>
            Mapa Físico: <span className="text-mfqc-cyan">hwloc</span>
          </>
        }
        lead="Muestra la geometría exacta del servidor para ubicar procesos con mínima latencia."
      >
        <SlidePoints
          items={[
            {
              tag: "JERARQUÍA INTERNA",
              title: "Núcleos, cachés y NUMA",
              body: "Identifica qué núcleos comparten L3 y qué bancos de memoria pertenecen a cada socket.",
              accent: "cyan",
            },
            {
              tag: "PERIFÉRICOS",
              title: "GPUs y tarjetas de red",
              body: "Revela a qué bus PCIe está anclada cada GPU o NIC para evitar tráfico entre sockets.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 7a. STATEMENT: ANALOGÍA DE LATENCIA */}
      <StatementSlide
        brand="MFQC // BENCHMARKS"
        meta="ESCALA HUMANA DE TIEMPOS"
        tag="SI 1 CICLO FUERA 1 SEGUNDO"
        statement={
          <>
            Si 1 ciclo de reloj durara <span className="text-mfqc-yellow">1 segundo</span>: leer RAM
            toma <span className="text-mfqc-cyan">minutos</span> y salir a la red tradicional
            equivale a <span className="text-mfqc-yellow">esperar 3 días</span>.
          </>
        }
        detail="En silicio, 1 ciclo son ~0.25 ns: si el dato no está en L1/L2/L3, el procesador queda detenido cientos o miles de ciclos."
        accent="yellow"
      />

      {/* 7b. GRÁFICA DE LATENCIA */}
      <SlideSection
        brand="MFQC // BENCHMARKS"
        meta="JERARQUÍA DE MEMORIA (MULTICHASE)"
        title={
          <>
            Escalera de Latencia: <span className="text-mfqc-yellow">Registro</span> a{" "}
            <span className="text-mfqc-cyan">Red</span>
          </>
        }
        lead="Costo temporal de cruzar cada nivel de memoria, medido en escala logarítmica."
      >
        <div className="w-full max-w-[1380px]">
          <MemoryLatencyChart />
        </div>
      </SlideSection>
    </Slide>
  );
}
