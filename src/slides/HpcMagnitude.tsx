import { DsxPodSpecs, VeraRubinDsx } from "./VeraRubinDsx";
import { Slide } from "../components/RevealDeck";
import { SlideSection } from "../components/SlideSection";
import { SlidePoints } from "../components/SlidePoints";
import { StatementSlide } from "../components/StatementSlide";
import { HpcScaleChart, HpcScaleCards } from "../components/charts/HpcScaleChart";

export function HpcMagnitude() {
  return (
    <Slide id="hpc-magnitude">
      {/* 1. PORTÁTIL ULTRACOMPACTO */}
      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="ESCALA 01: PORTÁTIL"
        title={
          <>
            Portátil: <span className="text-mfqc-yellow">Apple M4 Max</span>
          </>
        }
        lead="Punto de partida: gran eficiencia en un solo chip, pero acotado a una máquina."
      >
        <SlidePoints
          items={[
            {
              tag: "546 GB/s // MEMORIA UNIFICADA",
              title: "CPU, GPU y NPU en un SoC",
              body: "Comparten memoria sin pasar por PCIe (en la configuración con GPU de 40 núcleos).",
              accent: "yellow",
            },
            {
              tag: "LÍMITE FÍSICO",
              title: "Térmica y escala de un chasis",
              body: "Ideal para desarrollar y prototipar IA local, pero no escala más allá de un equipo.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 2. DESKTOP ENTUSIASTA (RTX 5090) */}
      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="ESCALA 02: DESKTOP"
        title={
          <>
            Desktop: <span className="text-mfqc-cyan">NVIDIA RTX 5090</span>
          </>
        }
        lead="El techo del hardware personal: mucha potencia concentrada en una sola tarjeta."
      >
        <SlidePoints
          items={[
            {
              tag: "1.792 TB/s // GDDR7",
              title: "32 GB VRAM · 575 W TGP",
              body: "Gran ancho de banda y cómputo local para entrenamiento ligero, simulación y render.",
              accent: "cyan",
            },
            {
              tag: "LÍMITE DE ESCALA",
              title: "Un chasis y bus PCIe",
              body: "Sin interconexión de centro de datos, queda corta para cargas masivas distribuidas.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 3. REGLAS PARA COMPARAR */}
      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="CÓMO LEER LAS MÉTRICAS"
        title={
          <>
            Más <span className="text-mfqc-yellow">FLOPS</span> ≠ más velocidad
          </>
        }
        lead="Antes de comparar un portátil con un rack de 72 GPUs, tres factores que definen el rendimiento real."
      >
        <SlidePoints
          items={[
            {
              tag: "01 // PRECISIÓN",
              title: "Tipo de cálculo",
              body: "Un pico tensorial en baja precisión no equivale a un resultado medido en HPL FP64.",
              accent: "yellow",
            },
            {
              tag: "02 // MEMORIA",
              title: "Flujo de datos",
              body: "Si los datos no llegan a tiempo desde la memoria, las unidades de cálculo esperan.",
              accent: "cyan",
            },
            {
              tag: "03 // PARALELISMO",
              title: "Escala de tu carga",
              body: "Tu algoritmo decide cuánto trabajo puede repartirse entre núcleos y aceleradores.",
              accent: "pink",
            },
          ]}
          takeaway={{
            label: "REGLA",
            text: "Para medir una aceleración real, ejecuta la misma carga y compara tiempos.",
            accent: "yellow",
          }}
        />
      </SlideSection>

      {/* 4. CAPACIDAD DE MEMORIA POR ESCALA */}
      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="CAPACIDAD DE MEMORIA"
        title={
          <>
            Del <span className="text-mfqc-yellow">Portátil</span> al{" "}
            <span className="text-mfqc-cyan">Rack NVL72</span>
          </>
        }
        lead="La misma métrica en cuatro escalas: cuánta memoria tiene disponible el cómputo."
      >
        <div className="w-full max-w-[1380px]">
          <HpcScaleCards />
        </div>
      </SlideSection>

      {/* 5a. STATEMENT: ANCHO DE BANDA */}
      <StatementSlide
        brand="MFQC // ESCALA HPC"
        meta="FLUJO DE DATOS A ESCALA"
        tag="ANCHO DE BANDA DE MEMORIA"
        statement={
          <>
            No basta con calcular rápido:{" "}
            <span className="text-mfqc-cyan">hay que entregar los datos al mismo ritmo</span>.
          </>
        }
        detail="Pasar de un portátil a un rack de 72 GPUs multiplica por más de 1,000× el ancho de banda agregado disponible para alimentar el cálculo."
        accent="cyan"
      />

      {/* 5b. GRÁFICA: ANCHO DE BANDA */}
      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="MEMORIA LOCAL Y AGREGADA (GB/s)"
        title={
          <>
            Ancho de Banda: <span className="text-mfqc-cyan">Portátil</span> a{" "}
            <span className="text-mfqc-yellow">Rack</span>
          </>
        }
        lead="Memoria de M4 Max, RTX 5090 y sistemas B300 de 8 y 72 GPU (no incluye red externa)."
      >
        <div className="w-full max-w-[1380px]">
          <HpcScaleChart metric="bandwidth" />
        </div>
      </SlideSection>

      {/* 6a. STATEMENT: FACTURA TÉRMICA */}
      <StatementSlide
        brand="MFQC // ESCALA HPC"
        meta="LA FACTURA TÉRMICA"
        tag="PRESUPUESTO ELÉCTRICO"
        statement={
          <>
            Escalar hardware transforma el{" "}
            <span className="text-mfqc-yellow">presupuesto eléctrico</span>: una tarjeta y un
            servidor no se miden igual.
          </>
        }
        detail="La RTX 5090 especifica 575 W de TGP; un DGX B300 alcanza 14.5 kW de sistema completo, sin contar la refrigeración del edificio."
        accent="yellow"
      />

      {/* 6b. GRÁFICA: CONSUMO ENERGÉTICO */}
      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="POTENCIA ESPECIFICADA (WATTS)"
        title={
          <>
            Potencia: De <span className="text-mfqc-yellow">una GPU</span> a un{" "}
            <span className="text-mfqc-cyan">Servidor</span>
          </>
        }
        lead="Dos especificaciones de alcance distinto: una tarjeta individual frente a un nodo completo."
      >
        <div className="w-full max-w-[1380px]">
          <HpcScaleChart metric="power" />
        </div>
      </SlideSection>

      {/* 7a. ANATOMÍA DE UN NODO HPC: DENSIDAD DE SILICIO */}
      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="ESCALA 03: NODO HPC"
        title={
          <>
            Anatomía de un <span className="text-mfqc-yellow">Nodo HPC</span>
          </>
        }
        lead="Así se construye un servidor de supercómputo por dentro."
      >
        <SlidePoints
          items={[
            {
              tag: "CPUs MULTI-SOCKET",
              title: "AMD EPYC / Intel Xeon",
              body: "Hasta 256 núcleos por socket dedicados a control, I/O y tareas secuenciales críticas.",
              accent: "yellow",
            },
            {
              tag: "ACELERADORES DENSOS",
              title: "4 u 8 GPUs B300",
              body: "Cada acelerador integra 288 GB de memoria HBM3e acoplada a altísimo ancho de banda.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 7b. ANATOMÍA DE UN NODO HPC: MALLA NVLINK */}
      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="ESCALA 03: INTERCONEXIÓN INTERNA"
        title={
          <>
            Malla Interna: <span className="text-mfqc-cyan">NVLink</span>
          </>
        }
        lead="Dentro del nodo, las GPUs se saltan PCIe para compartir memoria a terabytes por segundo."
      >
        <SlidePoints
          items={[
            {
              tag: "900–1,800 GB/s",
              title: "Enlaces dedicados",
              body: "NVLink e Infinity Fabric conectan las GPUs entre sí con mucho más ancho de banda que PCIe.",
              accent: "cyan",
            },
            {
              tag: "MEMORIA UNIFICADA",
              title: "Como un solo acelerador",
              body: "Permite repartir modelos gigantes entre varias GPUs compartiendo tensores con mínima latencia.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 8. DEL NODO AL RACK Y AI FACTORY (VERA RUBIN + DSX POD) */}
      <VeraRubinDsx />
      <DsxPodSpecs />

      {/* 9a. ESCALA DE RED DEL CLÚSTER */}
      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="ESCALA 05: RED DEL CLÚSTER"
        title={
          <>
            Escala de <span className="text-mfqc-cyan">Red Inter-Nodo</span>
          </>
        }
        lead="Miles de nodos actúan como una máquina gracias a enlaces paralelos por servidor."
      >
        <SlidePoints
          items={[
            {
              tag: "400–800 Gb/s POR PUERTO",
              title: "Múltiples enlaces por nodo",
              body: "Cada servidor monta varias interfaces de red para sostener el tráfico colectivo sin saturarse.",
              accent: "cyan",
            },
            {
              tag: "~1 MICROSEGUNDO",
              title: "Latencia entre servidores",
              body: "Transferencias RDMA directo entre memorias remotas (veremos cómo funcionan en detalle más adelante).",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 9b. ALMACENAMIENTO Y OFFLOAD A ESCALA */}
      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="ESCALA 05: DATOS Y SERVICIOS"
        title={
          <>
            Datos y Control a <span className="text-mfqc-yellow">Gran Escala</span>
          </>
        }
        lead="Alimentar miles de GPUs requiere separar el cómputo de la gestión de red y discos."
      >
        <SlidePoints
          items={[
            {
              tag: "STORAGE PARALELO",
              title: "Lustre y GPFS",
              body: "Sostienen checkpoints y datasets masivos en paralelo desde todos los racks del clúster.",
              accent: "yellow",
            },
            {
              tag: "OFFLOAD DEDICADO",
              title: "CPUs libres para calcular",
              body: "Hardware dedicado (DPUs) absorbe almacenamiento y seguridad para no introducir ruido en la red.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 10a. TOP500 & LA BARRERA EXASCALE */}
      <SlideSection
        brand="MFQC // TOP500"
        meta="ESCALA 06: EXASCALE"
        title={
          <>
            TOP500 y la Era <span className="text-mfqc-cyan">Exascale</span>
          </>
        }
        lead="Superar el ExaFLOP significa más de 10¹⁸ operaciones FP64 por segundo en HPL."
      >
        <SlidePoints
          items={[
            {
              tag: "LÍDERES MUNDIALES",
              title: "El Capitan y Frontier",
              body: "Integran cerca de 10 millones de núcleos coordinados bajo presupuestos de decenas de megavatios.",
              accent: "yellow",
            },
            {
              tag: "PERSPECTIVA HUMANA",
              title: "1 segundo vs 4+ años",
              body: "Ejecutan en un segundo el cálculo que tomaría más de 4 años a toda la humanidad sin descanso.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 10b. TOP500: CIENCIA DE FRONTERA */}
      <SlideSection
        brand="MFQC // TOP500"
        meta="IMPACTO EN CIENCIA E IA"
        title={
          <>
            Ciencia de <span className="text-mfqc-cyan">Frontera</span>
          </>
        }
        lead="Toda esta escala existe para simular fenómenos imposibles de probar en un laboratorio."
      >
        <SlidePoints
          items={[
            {
              tag: "01 // ENERGÍA Y CLIMA",
              title: "Fusión y planeta",
              body: "Simulación de plasma en reactores de fusión y modelos climáticos de alta resolución.",
              accent: "yellow",
            },
            {
              tag: "02 // SALUD Y COSMOS",
              title: "Fármacos y universo",
              body: "Plegamiento molecular para diseño de medicamentos y evolución cosmológica a gran escala.",
              accent: "cyan",
            },
            {
              tag: "03 // INTELIGENCIA ARTIFICIAL",
              title: "Modelos fundacionales",
              body: "Entrenamiento de modelos multimodales y científicos de billones de parámetros.",
              accent: "pink",
            },
          ]}
        />
      </SlideSection>

      {/* 11a. PRE-ENTRENAMIENTO MASIVO */}
      <SlideSection
        brand="MFQC // WORKLOADS: IA"
        meta="PREENTRENAMIENTO"
        title={
          <>
            Preentrenamiento: <span className="text-mfqc-yellow">BF16, FP8 y FP4</span>
          </>
        }
        lead="Entrenar LLMs es multiplicación masiva de matrices densas (GEMM) al límite del chip."
      >
        <SlidePoints
          items={[
            {
              tag: "BAJA PRECISIÓN",
              title: "De FP32 a FP8 y FP4",
              body: "Reducir bits por peso duplica o cuadruplica las operaciones posibles por ciclo de reloj.",
              accent: "yellow",
            },
            {
              tag: "EFICIENCIA",
              title: "Más TFLOPS por vatio",
              body: "Menos bits significa menos tráfico de memoria y mayor rendimiento útil por servidor.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 11b. 3D PARALLELISM & ALLREDUCE */}
      <SlideSection
        brand="MFQC // WORKLOADS: IA"
        meta="ENTRENAMIENTO DISTRIBUIDO"
        title={
          <>
            Paralelismo 3D y <span className="text-mfqc-cyan">AllReduce</span>
          </>
        }
        lead="Un modelo de frontera no cabe en un chip: miles de GPUs aprenden coordinadas."
      >
        <SlidePoints
          items={[
            {
              tag: "3D PARALLELISM",
              title: "Datos, tensores y pipeline",
              body: "Divide lotes, capas y matrices entre miles de aceleradores para entrenar en paralelo.",
              accent: "cyan",
            },
            {
              tag: "SINCRONIZACIÓN",
              title: "Colectivas AllReduce",
              body: "Intercambian gradientes por toda la red del clúster cada pocos milisegundos.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 12a. INFERENCIA & DICTADURA DEL ANCHO DE BANDA */}
      <SlideSection
        brand="MFQC // WORKLOADS: IA"
        meta="INFERENCIA"
        title={
          <>
            Inferencia: <span className="text-mfqc-cyan">Memoria al Límite</span>
          </>
        }
        lead="Generar texto token a token invierte el cuello de botella: de cómputo a ancho de banda."
      >
        <SlidePoints
          items={[
            {
              tag: "MEMORY-BOUND",
              title: "Un token a la vez",
              body: "Por cada token generado, el acelerador debe leer de memoria todos los pesos activos.",
              accent: "cyan",
            },
            {
              tag: "CONTEXTO ACTIVO",
              title: "Lectura del KV-Cache",
              body: "Además de los pesos, carga el historial de claves y valores en cada paso autoregresivo.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 12b. EL MURO DEL KV-CACHE */}
      <SlideSection
        brand="MFQC // WORKLOADS: IA"
        meta="INFERENCIA A ESCALA"
        title={
          <>
            El Muro del <span className="text-mfqc-yellow">KV-Cache</span>
          </>
        }
        lead="Contextos de millones de tokens y miles de usuarios desbordan fácilmente la HBM."
      >
        <SlidePoints
          items={[
            {
              tag: "01 // GESTIÓN DE VRAM",
              title: "PagedAttention (vLLM)",
              body: "Asigna memoria en bloques paginados para eliminar fragmentación y atender más usuarios.",
              accent: "yellow",
            },
            {
              tag: "02 // COMPRESIÓN",
              title: "KV-Cache en FP8",
              body: "Cuantiza el historial dinámicamente para recortar espacio y tráfico de memoria.",
              accent: "cyan",
            },
            {
              tag: "03 // LATENCIA",
              title: "Speculative Decoding",
              body: "Propone varios tokens en paralelo y los valida en una sola pasada por el modelo grande.",
              accent: "pink",
            },
          ]}
        />
      </SlideSection>

      {/* 13a. CÓMPUTO CIENTÍFICO: RIGOR FP64 */}
      <SlideSection
        brand="MFQC // WORKLOADS: CIENCIA"
        meta="PRECISIÓN NUMÉRICA"
        title={
          <>
            Ciencia: <span className="text-mfqc-cyan">Rigor en FP64</span>
          </>
        }
        lead="A diferencia de la IA, la simulación física no perdona errores de redondeo."
      >
        <SlidePoints
          items={[
            {
              tag: "64 BITS ESTRICTOS",
              title: "Doble precisión obligatoria",
              body: "Esencial en fusión nuclear, dinámica molecular y modelos climáticos globales.",
              accent: "cyan",
            },
            {
              tag: "ESTABILIDAD NUMÉRICA",
              title: "Millones de pasos temporales",
              body: "Un error mínimo acumulado en ecuaciones diferenciales hace divergir toda la simulación.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 13b. CÓMPUTO CIENTÍFICO: ÁLGEBRA DISPERSA & AI FOR SCIENCE */}
      <SlideSection
        brand="MFQC // WORKLOADS: CIENCIA"
        meta="FRONTERA COMPUTACIONAL"
        title={
          <>
            Álgebra Dispersa y <span className="text-mfqc-cyan">AI for Science</span>
          </>
        }
        lead="Mallas irregulares y redes neuronales que aceleran simuladores físicos clásicos."
      >
        <SlidePoints
          items={[
            {
              tag: "ACCESO IRREGULAR",
              title: "SpMV y FFTs 3D",
              body: "Matrices dispersas y transformadas 3D generan lecturas no contiguas difíciles para la caché.",
              accent: "yellow",
            },
            {
              tag: "HÍBRIDO FÍSICA + IA",
              title: "Sub-solvers neuronales",
              body: "Modelos de IA integrados dentro de simuladores clásicos multiplican la velocidad de descubrimiento.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>
    </Slide>
  );
}
