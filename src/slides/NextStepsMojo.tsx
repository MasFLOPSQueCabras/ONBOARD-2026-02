import { Slide } from "../components/RevealDeck";
import { MojoCodeBox } from "../components/MojoCodeBox";
import { SlideSection } from "../components/SlideSection";
import { SlidePoints } from "../components/SlidePoints";
import { StatementSlide } from "../components/StatementSlide";

const VECADD_MOJO = `from gpu import thread_idx, block_idx, block_dim

fn vecadd_gpu(
    a: UnsafePointer[Float32],
    b: UnsafePointer[Float32],
    c: UnsafePointer[Float32],
    n: Int,
):
    var tid = block_idx.x * block_dim.x + thread_idx.x
    if tid < n:
        // 1 hilo GPU por elemento en paralelo
        c[tid] = a[tid] + b[tid]`;

export function NextStepsMojo() {
  return (
    <Slide>
      {/* 1a. LA TORRE DE BABEL DEL SOFTWARE */}
      <SlideSection
        brand="MFQC // SOFTWARE"
        meta="EL RETO DE LA PROGRAMABILIDAD"
        title={
          <>
            La Torre de Babel del <span className="text-mfqc-yellow">Software</span>
          </>
        }
        lead="Con CPUs, GPUs, TPUs y Tenstorrent conviviendo, reescribir código para cada chip no escala."
      >
        <SlidePoints
          items={[
            {
              tag: "FRAGMENTACIÓN",
              title: "Stacks propietarios",
              body: "CUDA, ROCm/HIP, SYCL/oneAPI, Triton, OpenMP y MPI fragmentan equipos y bases de código.",
              accent: "yellow",
            },
            {
              tag: "COSTO DE MIGRACIÓN",
              title: "Código atado a un silicio",
              body: "Kernels ajustados al ciclo para un fabricante quedan inservibles al cambiar de acelerador.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 1b. COMPILACIÓN MULTINIVEL CON MLIR */}
      <SlideSection
        brand="MFQC // SOFTWARE"
        meta="COMPILADORES MODERNOS: MLIR"
        title={
          <>
            La Salida: <span className="text-mfqc-cyan">MLIR</span>
          </>
        }
        lead="Una infraestructura de compilación multinivel para apuntar a hardware heterogéneo sin perder control."
      >
        <SlidePoints
          items={[
            {
              tag: "MULTI-LEVEL IR",
              title: "Representación común",
              body: "MLIR traduce desde grafos de alto nivel hasta instrucciones de cada chip en etapas progresivas.",
              accent: "cyan",
            },
            {
              tag: "PORTABILIDAD REAL",
              title: "Ergonomía + bare-metal",
              body: "Permite lenguajes modernos y seguros sin sacrificar rendimiento ni escribir ensamblador a mano.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 2a. STATEMENT: TWO-LANGUAGE PROBLEM */}
      <StatementSlide
        brand="MFQC // MOJO 🔥"
        meta="FIN DEL TWO-LANGUAGE PROBLEM"
        tag="EL PROBLEMA HISTÓRICO"
        statement={
          <>
            Adiós al <span className="text-mfqc-yellow">«Two-Language Problem»</span>: prototipar
            fácil en Python y luego reescribir todo en C++ o CUDA.
          </>
        }
        detail="Mojo une ambos mundos: sintaxis legible como Python, pero con tipado estático, ownership sin garbage collector y velocidad de C++."
        accent="yellow"
      />

      {/* 2b. MOJO SOBRE MLIR */}
      <SlideSection
        brand="MFQC // MOJO 🔥"
        meta="UN LENGUAJE PARA TODO EL SILICIO"
        title={
          <>
            Mojo: <span className="text-mfqc-cyan">Un Lenguaje, Todo el Silicio</span>
          </>
        }
        lead="Creado por Chris Lattner (LLVM, Clang, Swift) nativamente sobre MLIR."
      >
        <SlidePoints
          items={[
            {
              tag: "SIN LOCK-IN",
              title: "CPUs, GPUs, TPUs y ASICs",
              body: "Compila directo a x86, ARM, NVIDIA, AMD y nuevos aceleradores desde la misma base de código.",
              accent: "cyan",
            },
            {
              tag: "CONTROL TOTAL",
              title: "SIMD y memoria explícita",
              body: "Vectorización nativa y manejo determinista de memoria sin overhead de runtime.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 3a. CONCEPTO SIMT EN GPU */}
      <SlideSection
        brand="MFQC // MOJO GPU"
        meta="PARALELISMO SIMT"
        title={
          <>
            Ejecución <span className="text-mfqc-cyan">SIMT</span> en GPU
          </>
        }
        lead="Miles de hilos ejecutan la misma instrucción sobre distintos elementos al mismo tiempo."
      >
        <SlidePoints
          items={[
            {
              tag: "SIN BUCLES SECUENCIALES",
              title: "Malla de hilos (tid)",
              body: "En vez de un bucle for, cada hilo calcula su índice único a partir de bloque y dimensión.",
              accent: "cyan",
            },
            {
              tag: "DIRECTO AL HARDWARE",
              title: "PTX y AMDGPU vía MLIR",
              body: "Cada hilo procesa un elemento en paralelo y el compilador genera código máquina GPU directo.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 3b. KERNEL EN CÓDIGO VIVO */}
      <SlideSection
        brand="MFQC // MOJO GPU"
        meta="VECADD_KERNEL.MOJO"
        title={
          <>
            Kernel en <span className="text-mfqc-yellow">Código Vivo 🔥</span>
          </>
        }
        lead="Sintaxis limpia compilada directo a instrucciones de GPU sin overhead."
      >
        <div className="w-full max-w-[1160px]">
          <MojoCodeBox
            header="vecadd_kernel.mojo — GPU Vector Addition"
            code={VECADD_MOJO}
            highlightLines={[3, 9, 12]}
            footer="// Compilado directo a código máquina GPU vía MLIR"
          />
        </div>
      </SlideSection>

      {/* 4a. STATEMENT: LECTURES PIONERAS */}
      <StatementSlide
        brand="MFQC // LECTURES"
        meta="PUENTE AL SEMILLERO"
        tag="PIONEROS EN LA UNIVERSIDAD"
        statement={
          <>
            En MFQC dictaremos{" "}
            <span className="text-mfqc-yellow">lectures abiertas de Mojo 🔥</span> antes de que
            llegue a los cursos estándar.
          </>
        }
        detail="Mientras el currículo tradicional cubre herramientas de hace décadas, aquí aprenderás el lenguaje que está reescribiendo kernels de IA y HPC."
        accent="yellow"
      />

      {/* 4b. HANDS-ON ABIERTO */}
      <SlideSection
        brand="MFQC // LECTURES"
        meta="TALLERES PRÁCTICOS"
        title={
          <>
            Talleres Hands-On: <span className="text-mfqc-cyan">De Cero a Kernels</span>
          </>
        }
        lead="Sesiones prácticas abiertas a la comunidad guiadas por integrantes del semillero."
      >
        <SlidePoints
          items={[
            {
              tag: "01 // FUNDAMENTOS",
              title: "Memoria y SIMD",
              body: "Entender cachés, localidad y vectorización con ejemplos medibles desde el primer día.",
              accent: "yellow",
            },
            {
              tag: "02 // ACELERACIÓN",
              title: "Tus propios kernels GPU",
              body: "Escribir, perfilar y optimizar algoritmos paralelos reales corriendo sobre GPUs.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>
    </Slide>
  );
}
