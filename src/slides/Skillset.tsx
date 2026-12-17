import { Slide } from "../components/RevealDeck";
import { SlideSection } from "../components/SlideSection";
import { SlidePoints } from "../components/SlidePoints";
import { StatementSlide } from "../components/StatementSlide";

export function Skillset() {
  return (
    <Slide>
      {/* 1a. SKILLSET: BAREMETAL & LINUX */}
      <SlideSection
        brand="MFQC // SKILLSET 01"
        meta="INFRA-DEVOPS & BARE-METAL"
        title={
          <>
            Infra-DevOps: <span className="text-mfqc-yellow">Linux y BMC</span>
          </>
        }
        lead="Dominar servidores físicos desde el encendido remoto hasta el ajuste del kernel."
      >
        <SlidePoints
          items={[
            {
              tag: "CONTROL FÍSICO",
              title: "BMC, IPMI e instalación",
              body: "Desplegar nodos desde cero y administrar hardware sin acceso físico al rack.",
              accent: "yellow",
            },
            {
              tag: "SISTEMA Y DATOS",
              title: "Kernel Linux y storage",
              body: "Configurar almacenamiento distribuido (NFS, Lustre) y tunear el kernel para HPC.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 1b. SKILLSET: REDES & ORQUESTACIÓN */}
      <SlideSection
        brand="MFQC // SKILLSET 01"
        meta="HPC-OPS: REDES & SLURM"
        title={
          <>
            HPC-Ops: <span className="text-mfqc-cyan">InfiniBand y Slurm</span>
          </>
        }
        lead="Operar clústeres reales con colas reproducibles y aislamiento limpio."
      >
        <SlidePoints
          items={[
            {
              tag: "RED Y COLAS",
              title: "RDMA y Slurm",
              body: "Configurar enlaces de baja latencia y gestionar colas de trabajo multi-nodo.",
              accent: "cyan",
            },
            {
              tag: "REPRODUCIBILIDAD",
              title: "Spack y Apptainer",
              body: "Compilar stacks científicos complejos y empaquetar entornos en contenedores seguros.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 2a. SKILLSET: PARALELISMO DISTRIBUIDO */}
      <SlideSection
        brand="MFQC // SKILLSET 02"
        meta="PARALELISMO: CPU & CLÚSTER"
        title={
          <>
            Paralelismo: <span className="text-mfqc-cyan">MPI y OpenMP</span>
          </>
        }
        lead="Escalar código desde registros vectoriales hasta miles de nodos en red."
      >
        <SlidePoints
          items={[
            {
              tag: "MEMORIA DISTRIBUIDA",
              title: "MPI entre nodos",
              body: "Coordinar procesos y comunicaciones colectivas a través de la red del clúster.",
              accent: "yellow",
            },
            {
              tag: "MEMORIA COMPARTIDA",
              title: "OpenMP y AVX-512",
              body: "Exprimir todos los núcleos locales y sus unidades SIMD en cada socket CPU.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 2b. SKILLSET: GPUS & MOJO */}
      <SlideSection
        brand="MFQC // SKILLSET 02"
        meta="ACELERADORES"
        title={
          <>
            Kernels GPU: <span className="text-mfqc-yellow">Mojo 🔥 y CUDA</span>
          </>
        }
        lead="Escribir kernels masivamente paralelos pensados para la memoria del acelerador."
      >
        <SlidePoints
          items={[
            {
              tag: "LENGUAJES DE KERNEL",
              title: "Mojo 🔥 y CUDA",
              body: "Pasar de código secuencial a mallas de decenas de miles de hilos en GPU.",
              accent: "yellow",
            },
            {
              tag: "OPTIMIZACIÓN",
              title: "SRAM, HBM y fusión",
              body: "Gestionar jerarquías de memoria y fusionar operadores matriciales sin overhead.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 3a. SKILLSET: MÉTODOS NUMÉRICOS */}
      <SlideSection
        brand="MFQC // SKILLSET 03"
        meta="MÉTODOS NUMÉRICOS"
        title={
          <>
            Cómputo Científico: <span className="text-mfqc-yellow">Álgebra Lineal</span>
          </>
        }
        lead="Traducir modelos matemáticos en librerías aceleradas al límite del hardware."
      >
        <SlidePoints
          items={[
            {
              tag: "ÁLGEBRA DENSA Y DISPERSA",
              title: "BLAS, LAPACK y Krylov",
              body: "Resolver sistemas lineales gigantes con solucionadores directos e iterativos.",
              accent: "yellow",
            },
            {
              tag: "PRECISIÓN Y ESPECTRO",
              title: "FFTs y precisión mixta",
              body: "Combinar FP64, FP32 y FP16 para ganar velocidad sin perder estabilidad numérica.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 3b. SKILLSET: SIMULACIONES & IA */}
      <SlideSection
        brand="MFQC // SKILLSET 03"
        meta="CIENCIA APLICADA & IA"
        title={
          <>
            Simulaciones <span className="text-mfqc-cyan">Reales e IA</span>
          </>
        }
        lead="Acelerar códigos reales de física, clima y modelos fundacionales."
      >
        <SlidePoints
          items={[
            {
              tag: "CIENCIA COMPUTACIONAL",
              title: "GROMACS, LAMMPS y WRF",
              body: "Dinámica molecular, clima global y dinámica de fluidos (CFD) sobre clústeres reales.",
              accent: "cyan",
            },
            {
              tag: "IA DISTRIBUIDA",
              title: "Preentrenamiento a escala",
              body: "Orquestar entrenamiento multi-GPU e inferencia de alto rendimiento.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 4a. SKILLSET: COMPILADORES & TOOLCHAINS */}
      <SlideSection
        brand="MFQC // SKILLSET 04"
        meta="TOOLCHAINS PROFESIONALES"
        title={
          <>
            Compiladores y <span className="text-mfqc-cyan">Toolchains</span>
          </>
        }
        lead="El stack que usan los laboratorios nacionales y centros de supercómputo."
      >
        <SlidePoints
          items={[
            {
              tag: "ECOSISTEMA",
              title: "GCC, LLVM, NVHPC y MLIR",
              body: "Compilar específicamente para cada microarquitectura y acelerador disponible.",
              accent: "yellow",
            },
            {
              tag: "BAJO NIVEL",
              title: "Vectorización y ensamblador",
              body: "Ajustar flags agresivos e inspeccionar el código máquina generado por el compilador.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 4b. SKILLSET: BENCHMARKING & SPACK */}
      <SlideSection
        brand="MFQC // SKILLSET 04"
        meta="MEDICIÓN & ENTORNOS"
        title={
          <>
            Suites de <span className="text-mfqc-yellow">Benchmarks</span>
          </>
        }
        lead="Medir con rigor científico y mantener entornos reproducibles en todo el clúster."
      >
        <SlidePoints
          items={[
            {
              tag: "BENCHMARKING",
              title: "HPL, HPCG y OSU",
              body: "Evaluar FLOPS, memoria y micro-latencias MPI con las suites estándar del TOP500.",
              accent: "cyan",
            },
            {
              tag: "ENTORNOS",
              title: "Spack y Lmod",
              body: "Gestionar versiones de compiladores, librerías y módulos sin conflictos entre proyectos.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 5a. SKILLSET: HARDWARE PROFILING */}
      <SlideSection
        brand="MFQC // SKILLSET 05"
        meta="PROFILERS: PERF & NSIGHT"
        title={
          <>
            Hardware <span className="text-mfqc-yellow">Profiling</span>
          </>
        }
        lead="Radiografía en vivo del silicio para encontrar exactamente dónde se pierde cada nanosegundo."
      >
        <SlidePoints
          items={[
            {
              tag: "CPU & CONTADORES PMU",
              title: "perf y Flamegraphs",
              body: "Detectar cache misses, branch mispredictions y cuellos de botella con modelo Roofline.",
              accent: "yellow",
            },
            {
              tag: "TRAZADO GPU",
              title: "NVIDIA Nsight Systems",
              body: "Visualizar kernels, copias de memoria y tiempos muertos en línea de tiempo exacta.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 5b. SKILLSET: EBPF & KERNEL */}
      <SlideSection
        brand="MFQC // SKILLSET 05"
        meta="OBSERVABILIDAD EN LINUX"
        title={
          <>
            Superpoderes en el Kernel: <span className="text-mfqc-cyan">eBPF</span>
          </>
        }
        lead="Instrumentar el kernel Linux en vivo sin reiniciar ni recompilar."
      >
        <SlidePoints
          items={[
            {
              tag: "RED E I/O",
              title: "Paquetes y disco en vivo",
              body: "Medir latencia de red, syscalls lentas y atascos de almacenamiento sin frenar producción.",
              accent: "cyan",
            },
            {
              tag: "PLANIFICADOR",
              title: "Comportamiento de CPU",
              body: "Observar cambios de contexto, migraciones de hilos y ruido del sistema operativo.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 6a. SKILLSET: SISTEMAS DE BAJA LATENCIA */}
      <SlideSection
        brand="MFQC // SKILLSET 06"
        meta="APLICACIÓN EN CUALQUIER STACK"
        title={
          <>
            Sistemas de <span className="text-mfqc-yellow">Baja Latencia</span>
          </>
        }
        lead="Lo que aprendes en HPC transforma cómo diseñas backends, bases de datos y sistemas críticos."
      >
        <SlidePoints
          items={[
            {
              tag: "DATOS EN CACHÉ",
              title: "Estructuras cache-friendly",
              body: "Diseñar memoria con localidad (SoA vs AoS) para evitar saltos innecesarios a RAM.",
              accent: "yellow",
            },
            {
              tag: "CONCURRENCIA E I/O",
              title: "Lock-free y menos fricción",
              body: "Reducir bloqueos entre hilos y optimizar consultas e I/O en servicios de alto tráfico.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 6b. STATEMENT: MECHANICAL SYMPATHY */}
      <StatementSlide
        brand="MFQC // MENTALIDAD"
        meta="MECHANICAL SYMPATHY"
        tag="LA MENTALIDAD DEL INGENIERO HPC"
        statement={
          <>
            No programes a ciegas: entiende{" "}
            <span className="text-mfqc-cyan">qué ocurre en el silicio</span> cuando corre tu código.
          </>
        }
        detail="Mechanical sympathy en cualquier stack: medir antes de suponer, eliminar trabajo redundante y cuidar cómo viajan los datos."
        accent="cyan"
      />
    </Slide>
  );
}
