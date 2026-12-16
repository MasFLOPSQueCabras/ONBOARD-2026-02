import { VeraRubinDsx } from "./VeraRubinDsx";
import { Slide } from "../components/RevealDeck";
import { SlideParagraph, SlideSection } from "../components/SlideSection";
import { StatementSlide } from "../components/StatementSlide";
import { HpcScaleChart, HpcScaleCards } from "../components/charts/HpcScaleChart";

export function HpcMagnitude() {
  return (
    <Slide id="hpc-magnitude">
      {/* 1. PORTÁTIL ULTRACOMPACTO */}
      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="CÓMPUTO PERSONAL: PORTÁTIL ULTRACOMPACTO"
        title={
          <>
            Cómputo Personal: <span className="text-mfqc-yellow">Portátil Ultracompacto</span>
          </>
        }
        lead="Antes de escalar a un clúster, miremos las capacidades y límites del hardware portátil más avanzado."
      >
        <div className="flex flex-col gap-3.5 @min-[768px]/deck:gap-6">
          <SlideParagraph>
            Chips como el <strong className="text-mfqc-yellow">M4 Max del MacBook Pro 2024</strong>{" "}
            integran CPU, GPU y NPU en un mismo SoC y comparten memoria unificada de hasta{" "}
            <strong className="text-white">546 GB/s</strong> en la configuración con GPU de 40
            núcleos, evitando el cuello de botella del bus PCIe.
          </SlideParagraph>
          <SlideParagraph>
            Ofrecen una gran eficiencia energética para desarrollar y prototipar modelos de IA en
            local, pero su rendimiento sostenido queda limitado por la disipación térmica del chasis
            y por no poder escalar más allá de una sola máquina.
          </SlideParagraph>
        </div>
      </SlideSection>

      {/* 2. DESKTOP ENTUSIASTA (RTX 5090) */}
      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="CÓMPUTO PERSONAL: DESKTOP ENTUSIASTA"
        title={
          <>
            Cómputo Personal: <span className="text-mfqc-cyan">Desktop &amp; RTX 5090</span>
          </>
        }
        lead="El techo del hardware de escritorio para entusiastas: potencia bruta masiva concentrada en un único chasis."
      >
        <SlideParagraph>
          Una estación de trabajo tope de gama equipada con una GPU{" "}
          <strong className="text-mfqc-cyan">NVIDIA RTX 5090</strong> (con una potencia TGP
          especificada de 575 W y 1.792 TB/s de ancho de banda sobre memoria GDDR7) dispone de 32 GB
          de memoria local para cómputo y render. No obstante, por más potente que sea la tarjeta,
          sigue confinada a los límites de una sola placa madre, enlaces de bus PCIe punto a punto y
          redes domésticas, incapaz de abordar cargas de simulación o IA que requieran paralelismo
          masivo distribuido.
        </SlideParagraph>
      </SlideSection>

      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="COMPARAR CON CONTEXTO"
        title={
          <>
            Más <span className="text-mfqc-yellow">FLOPS</span> ≠ más velocidad
          </>
        }
        lead="El rendimiento real depende de tres factores de tu carga, no solo del pico teórico del chip."
      >
        <div className="flex w-full max-w-[1340px] flex-col gap-3 @min-[768px]/deck:gap-7">
          <div className="grid grid-cols-1 gap-2.5 @min-[768px]/deck:grid-cols-3 @min-[768px]/deck:gap-6">
            <article className="border-t-4 border-mfqc-yellow bg-white/[0.03] p-3 @min-[768px]/deck:p-6">
              <span className="font-mono text-[10px] font-bold tracking-[0.12em] text-mfqc-yellow uppercase @min-[768px]/deck:text-[14px]">
                01 // PRECISIÓN
              </span>
              <h3 className="mt-1! font-display! text-[15px]! font-extrabold text-white @min-[768px]/deck:mt-2! @min-[768px]/deck:text-[26px]!">
                Tipo de cálculo
              </h3>
              <p className="mt-1.5! font-sans text-[12px]! leading-snug! text-mfqc-gray @min-[768px]/deck:mt-3! @min-[768px]/deck:text-[19px]! @min-[768px]/deck:leading-[1.45]!">
                Un pico tensorial en baja precisión no equivale a un resultado medido en HPL FP64.
              </p>
            </article>

            <article className="border-t-4 border-mfqc-cyan bg-white/[0.03] p-3 @min-[768px]/deck:p-6">
              <span className="font-mono text-[10px] font-bold tracking-[0.12em] text-mfqc-cyan uppercase @min-[768px]/deck:text-[14px]">
                02 // MEMORIA
              </span>
              <h3 className="mt-1! font-display! text-[15px]! font-extrabold text-white @min-[768px]/deck:mt-2! @min-[768px]/deck:text-[26px]!">
                Flujo de datos
              </h3>
              <p className="mt-1.5! font-sans text-[12px]! leading-snug! text-mfqc-gray @min-[768px]/deck:mt-3! @min-[768px]/deck:text-[19px]! @min-[768px]/deck:leading-[1.45]!">
                Si los datos no llegan a tiempo desde la memoria, las unidades de cálculo esperan.
              </p>
            </article>

            <article className="border-t-4 border-mfqc-pink bg-white/[0.03] p-3 @min-[768px]/deck:p-6">
              <span className="font-mono text-[10px] font-bold tracking-[0.12em] text-mfqc-pink uppercase @min-[768px]/deck:text-[14px]">
                03 // PARALELISMO
              </span>
              <h3 className="mt-1! font-display! text-[15px]! font-extrabold text-white @min-[768px]/deck:mt-2! @min-[768px]/deck:text-[26px]!">
                Escala de tu carga
              </h3>
              <p className="mt-1.5! font-sans text-[12px]! leading-snug! text-mfqc-gray @min-[768px]/deck:mt-3! @min-[768px]/deck:text-[19px]! @min-[768px]/deck:leading-[1.45]!">
                Tu algoritmo determina cuánto trabajo puede repartirse entre núcleos y aceleradores.
              </p>
            </article>
          </div>

          <div className="border-l-4 border-mfqc-yellow bg-white/[0.03] px-3.5 py-2.5 @min-[768px]/deck:border-l-[6px] @min-[768px]/deck:px-6 @min-[768px]/deck:py-4">
            <p className="font-sans text-[12px]! leading-snug! text-white/95 @min-[768px]/deck:text-[21px]! @min-[768px]/deck:leading-[1.45]!">
              <strong className="font-mono text-[10.5px] tracking-[0.1em] text-mfqc-yellow uppercase @min-[768px]/deck:text-[15px]">
                REGLA //{" "}
              </strong>
              Para calcular una aceleración real, ejecuta la misma carga y compara tiempos.
            </p>
          </div>
        </div>
      </SlideSection>
      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="CAPACIDAD DE MEMORIA POR ESCALA"
        title={
          <>
            Del <span className="text-mfqc-yellow">Portátil</span> al{" "}
            <span className="text-mfqc-cyan">Rack NVL72</span>
          </>
        }
        lead="La misma métrica en cuatro escalas: cuánta memoria tiene disponible el cómputo, desde memoria unificada local hasta un rack HBM3e."
      >
        <div className="w-full max-w-[1340px]">
          <HpcScaleCards />
        </div>
      </SlideSection>

      {/* 4a. STATEMENT: ANCHO DE BANDA */}
      <StatementSlide
        brand="MFQC // ESCALA HPC"
        meta="EL RÍO DE DATOS"
        tag="JERARQUÍA DE MEMORIA"
        statement={
          <>
            No basta con calcular rápido:{" "}
            <span className="text-mfqc-cyan">hay que llevar los datos a tiempo</span>.
            <span className="mt-2 block @min-[768px]/deck:mt-4">
              Para lograrlo, el hardware organiza una jerarquía de memoria.
            </span>
          </>
        }
        detail="No toda la memoria está a la misma distancia ni tiene la misma velocidad: entre más cerca está del procesador, más rápida es, pero menos datos puede guardar."
        accent="cyan"
      />

      {/* 4b. GRÁFICA: ANCHO DE BANDA */}
      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="MEMORIA LOCAL Y AGREGADA (GB/s)"
        title={
          <>
            El Río de Datos: <span className="text-mfqc-cyan">Memoria</span>, Buses y{" "}
            <span className="text-mfqc-yellow">Tejido</span>
          </>
        }
        lead="Especificaciones de memoria del M4 Max, una RTX 5090 y sistemas B300 de 8 y 72 GPU. No representan el ancho de banda de la red."
      >
        <div className="w-full max-w-[1340px]">
          <HpcScaleChart metric="bandwidth" />
        </div>
      </SlideSection>

      {/* 5a. STATEMENT: FACTURA TÉRMICA */}
      <StatementSlide
        brand="MFQC // ESCALA HPC"
        meta="LA FACTURA TÉRMICA"
        tag="POTENCIA ELÉCTRICA: EL PEAJE FÍSICO"
        statement={
          <>
            La escala de hardware cambia el presupuesto eléctrico.
            <span className="mt-1.5 block">
              Una tarjeta, un servidor y un centro de datos requieren mediciones distintas.
            </span>
          </>
        }
        detail="La RTX 5090 especifica 575 W de TGP; el DGX B300, 14.5 kW especificados para el sistema. El consumo real depende de la carga y no incluye necesariamente la refrigeración del edificio."
        accent="yellow"
      />

      {/* 5b. GRÁFICA: CONSUMO ENERGÉTICO */}
      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="POTENCIA ESPECIFICADA (WATTS)"
        title={
          <>
            La Factura Térmica: De <span className="text-mfqc-yellow">una GPU</span> a un{" "}
            <span className="text-mfqc-cyan">Servidor</span>
          </>
        }
        lead="Dos especificaciones con distinto alcance: potencia de una tarjeta y máximo de un servidor completo."
      >
        <div className="w-full max-w-[1340px]">
          <HpcScaleChart metric="power" />
        </div>
      </SlideSection>

      <VeraRubinDsx />

      {/* 7a. ANATOMÍA DE UN NODO HPC: DENSIDAD DE SILICIO */}
      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="ANATOMÍA DE UN NODO: DENSIDAD DE SILICIO"
        title={
          <>
            Salto Cuántico: <span className="text-mfqc-yellow">Densidad de Silicio</span>
          </>
        }
        lead="Un nodo de supercómputo no se parece a un PC: es una bestia de múltiples CPUs de servidor y aceleradores densos con memoria HBM3e."
      >
        <SlideParagraph>
          Cada nodo de cómputo en un clúster alberga procesadores de servidor multi-socket (
          <strong className="text-white">AMD EPYC o Intel Xeon</strong> con hasta 256 núcleos por
          socket) acoplados a{" "}
          <strong className="text-mfqc-yellow">4 u 8 aceleradores de alta gama</strong> (NVIDIA
          B300) con 288 GB de memoria <strong className="text-white">HBM3e</strong> cada uno.
        </SlideParagraph>
      </SlideSection>

      {/* 7b. ANATOMÍA DE UN NODO HPC: MALLA NVLINK */}
      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="ANATOMÍA DE UN NODO: MALLA NVLINK"
        title={
          <>
            Salto Cuántico: <span className="text-mfqc-cyan">La Malla NVLink</span>
          </>
        }
        lead="Eliminar el cuello de botella del bus PCIe: terabytes por segundo fluyendo directamente entre GPUs."
      >
        <SlideParagraph>
          Dentro del chasis, estos chips no se comunican por el bus PCIe tradicional: utilizan
          enlaces propietarios dedicados (
          <strong className="text-mfqc-cyan">NVLink a 900–1,800 GB/s</strong> o Infinity Fabric)
          creando un espacio de memoria unificado a terabytes por segundo donde todas las GPUs
          comparten tensores como si fuesen un único acelerador masivo.
        </SlideParagraph>
      </SlideSection>

      {/* 8a. MALLA DE RED RDMA: KERNEL BYPASS */}
      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="RED RDMA: INTERCONEXIÓN DEL CLÚSTER"
        title={
          <>
            El Tejido del Clúster: <span className="text-mfqc-cyan">Malla RDMA</span>
          </>
        }
        lead="Miles de nodos individuales solo se convierten en un supercomputador gracias a un tejido de red de bajísima latencia y altísimo ancho de banda."
      >
        <SlideParagraph>
          Para conectar miles de servidores entre sí, cada nodo equipa múltiples tarjetas de red de
          400 a 800 Gb/s (<strong className="text-white">NVIDIA Mellanox ConnectX</strong> o{" "}
          <strong className="text-mfqc-cyan">AMD Pensando</strong>). Los datos viajan a través de
          protocolos{" "}
          <strong className="text-mfqc-yellow">RDMA (Remote Direct Memory Access)</strong>,
          escribiendo directamente en la RAM o VRAM de máquinas remotas sin despertar a la CPU ni
          pasar por el stack de red de Linux.
        </SlideParagraph>
      </SlideSection>

      {/* 8b. MALLA DE RED RDMA: DPUS Y ALMACENAMIENTO */}
      <SlideSection
        brand="MFQC // ESCALA HPC"
        meta="RED RDMA: DPUS & STORAGE PARALELO"
        title={
          <>
            El Tejido del Clúster:{" "}
            <span className="text-mfqc-yellow">DPUs &amp; Almacenamiento</span>
          </>
        }
        lead="Liberar al sistema operativo de estas tareas para mantener la red operando al microsegundo."
      >
        <SlideParagraph>
          Junto a ellas, las <strong className="text-white">DPUs (Data Processing Units)</strong>{" "}
          asumen la gestión del almacenamiento masivo paralelo (sistemas de archivos distribuidos
          como Lustre o GPFS) y la seguridad, logrando que el clúster opere como una entidad
          unificada con latencias de extremo a extremo de apenas un microsegundo.
        </SlideParagraph>
      </SlideSection>

      {/* 9a. TOP500 & LA BARRERA EXASCALE */}
      <SlideSection
        brand="MFQC // TOP500"
        meta="LA CIMA MUNDIAL: TOP500"
        title={
          <>
            La Magnitud del <span className="text-mfqc-yellow">TOP500</span>: Era{" "}
            <span className="text-mfqc-cyan">Exascale</span>
          </>
        }
        lead="En el ranking mundial TOP500, miles de estos nodos se unen para superar el ExaFLOP (10¹⁸ operaciones FP64 por segundo en HPL)."
      >
        <SlideParagraph>
          Sistemas como <strong className="text-white">El Capitan</strong> (Lawrence Livermore) y{" "}
          <strong className="text-mfqc-yellow">Frontier</strong> (Oak Ridge) concentran cerca de 10
          millones de núcleos coordinados en topologías de red que consumen megavatios de energía
          pura, capaces de ejecutar en un segundo lo que a la humanidad completa le tomaría más de 4
          años calculando sin descanso.
        </SlideParagraph>
      </SlideSection>

      {/* 9b. TOP500: CIENCIA DE FRONTERA */}
      <SlideSection
        brand="MFQC // TOP500"
        meta="LA CIMA MUNDIAL: CIENCIA DE FRONTERA"
        title={
          <>
            Supercomputación: <span className="text-mfqc-cyan">Ciencia de Frontera</span>
          </>
        }
        lead="La potencia exascale no es un número abstracto: permite simular fenómenos imposibles de reproducir experimentalmente."
      >
        <SlideParagraph>
          Estas máquinas abordan la simulación de reactores de fusión nuclear, plegamiento masivo de
          proteínas para diseño de fármacos, evolución cosmológica del universo y el entrenamiento
          de los modelos fundacionales de inteligencia artificial más ambiciosos del mundo.
        </SlideParagraph>
      </SlideSection>

      {/* 10a. PRE-ENTRENAMIENTO MASIVO */}
      <SlideSection
        brand="MFQC // WORKLOADS: IA"
        meta="IA: PRE-ENTRENAMIENTO MASIVO"
        title={
          <>
            Demandas de IA: <span className="text-mfqc-yellow">Pre-Entrenamiento</span> &amp;{" "}
            <span className="text-mfqc-cyan">Tensores FP8/FP4</span>
          </>
        }
        lead="Entrenar modelos de billones de parámetros exige exprimir al máximo la densidad de cómputo por ciclo."
      >
        <SlideParagraph>
          El preentrenamiento de LLMs y modelos multimodales se basa en multiplicación masiva de
          matrices densas (GEMM). Para maximizar los TFLOPS por vatio y el rendimiento efectivo del
          silicio, la industria ha migrado de FP32 y FP16 a formatos de punto flotante de baja
          precisión (<strong className="text-mfqc-yellow">BF16, FP8 y FP4</strong>), duplicando o
          cuadruplicando la capacidad de cálculo por ciclo de reloj.
        </SlideParagraph>
      </SlideSection>

      {/* 10b. 3D PARALLELISM & ALLREDUCE */}
      <SlideSection
        brand="MFQC // WORKLOADS: IA"
        meta="IA: PARALELISMO 3D Y ALLREDUCE"
        title={
          <>
            Demandas de IA: <span className="text-mfqc-cyan">3D Parallelism</span> &amp;{" "}
            <span className="text-mfqc-yellow">AllReduce</span>
          </>
        }
        lead="Coordinar miles de aceleradores para que aprendan al unísono como un solo cerebro."
      >
        <SlideParagraph>
          El reto no termina en el chip: entrenar a escala requiere paralelismo de datos, de
          tensores y de pipeline (3D Parallelism), forzando a miles de aceleradores a ejecutar
          sincronizaciones colectivas <strong className="text-mfqc-cyan">AllReduce</strong>{" "}
          continuas a través de toda la red del clúster cada pocos milisegundos para intercambiar
          gradientes de billones de pesos.
        </SlideParagraph>
      </SlideSection>

      {/* 11a. INFERENCIA & DICTADURA DEL ANCHO DE BANDA */}
      <SlideSection
        brand="MFQC // WORKLOADS: IA"
        meta="IA: INFERENCIA & ANCHO DE BANDA"
        title={
          <>
            Demandas de IA: <span className="text-mfqc-cyan">Inferencia</span> Token a Token
          </>
        }
        lead="Generar respuestas token por token invierte completamente las restricciones: de cálculo intensivo pasamos a la dictadura del ancho de banda."
      >
        <SlideParagraph>
          En la fase de inferencia y modelos de razonamiento, la generación autoregresiva de texto
          ocurre token a token. Este proceso es estrictamente{" "}
          <strong className="text-white">memory-bound</strong>: por cada nuevo token generado, todos
          los pesos del modelo y el historial completo de claves y valores (
          <strong className="text-mfqc-yellow">KV-cache</strong>) deben leerse íntegramente desde la
          memoria a los registros.
        </SlideParagraph>
      </SlideSection>

      {/* 11b. EL MURO DEL KV-CACHE */}
      <SlideSection
        brand="MFQC // WORKLOADS: IA"
        meta="IA: EL MURO DEL KV-CACHE"
        title={
          <>
            Inferencia a Escala: <span className="text-mfqc-yellow">El Muro del KV-Cache</span>
          </>
        }
        lead="Millones de tokens de contexto activo exigen optimizaciones algorítmicas extremas en VRAM."
      >
        <SlideParagraph>
          Con ventanas de contexto de millones de tokens y miles de usuarios concurrentes, el
          KV-cache desborda fácilmente los cientos de gigabytes de memoria HBM, obligando a emplear
          algoritmos como <strong className="text-mfqc-cyan">PagedAttention (vLLM)</strong>,
          cuantización dinámica de caché a FP8 e inferencia especulativa (
          <em>Speculative Decoding</em>) para mantener los aceleradores trabajando a máxima
          capacidad.
        </SlideParagraph>
      </SlideSection>

      {/* 12a. CÓMPUTO CIENTÍFICO: RIGOR FP64 */}
      <SlideSection
        brand="MFQC // WORKLOADS: CIENCIA"
        meta="CIENCIA: EL RIGOR DE FP64"
        title={
          <>
            Demandas Científicas: <span className="text-mfqc-cyan">Rigor FP64</span>
          </>
        }
        lead="Los grandes problemas de la física exigen precisión matemática estricta sin tolerar errores de redondeo."
      >
        <SlideParagraph>
          Simular el confinamiento magnético de plasma en reactores de fusión nuclear, la dinámica
          molecular de fármacos o la circulación climática planetaria exige{" "}
          <strong className="text-mfqc-yellow">doble precisión estricta (FP64 de 64 bits)</strong>.
          A diferencia de la IA, donde los errores de cuantización se diluyen, en física un error de
          redondeo infinitesimal acumulado tras millones de pasos de integración temporal produce
          catastróficas divergencias en las ecuaciones diferenciales.
        </SlideParagraph>
      </SlideSection>

      {/* 12b. CÓMPUTO CIENTÍFICO: ÁLGEBRA DISPERSA & AI FOR SCIENCE */}
      <SlideSection
        brand="MFQC // WORKLOADS: CIENCIA"
        meta="CIENCIA: ÁLGEBRA DISPERSA & AI FOR SCIENCE"
        title={
          <>
            Frontera Científica: <span className="text-mfqc-yellow">Álgebra Dispersa</span> &amp;{" "}
            <span className="text-mfqc-cyan">AI for Science</span>
          </>
        }
        lead="Mallas no estructuradas, transformadas FFT y redes neuronales colaborando como sub-solvers físicos."
      >
        <SlideParagraph>
          Estos modelos resuelven mallas espaciales irregulares con{" "}
          <strong className="text-white">matrices dispersas (SpMV)</strong> y transformadas de
          Fourier tridimensionales (FFTs 3D) caracterizadas por accesos no contiguos a memoria. La
          frontera moderna es <strong className="text-mfqc-cyan">AI for Science</strong>: redes
          neuronales integradas como sub-solvers acelerados dentro de simuladores físicos
          tradicionales para multiplicar la velocidad de descubrimiento.
        </SlideParagraph>
      </SlideSection>
    </Slide>
  );
}
