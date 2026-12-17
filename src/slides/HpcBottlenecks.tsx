import { Slide } from "../components/RevealDeck";
import { SlideSection } from "../components/SlideSection";
import { SlidePoints } from "../components/SlidePoints";
import { StatementSlide } from "../components/StatementSlide";
import { HardwarePacketFlow } from "../components/HardwarePacketFlow";

export function HpcBottlenecks() {
  return (
    <Slide id="bottlenecks">
      {/* 1a. THE MEMORY WALL: FLOPS VS BANDWIDTH */}
      <SlideSection
        className="packet-slide"
        bodyClassName="packet-body"
        brand="MFQC // MUROS FÍSICOS"
        meta="MEMORIA: THE MEMORY WALL"
        title={
          <>
            El Muro de Memoria: <span className="text-mfqc-yellow">Memory Wall</span>
          </>
        }
        lead="Calcular es rápido; el verdadero cuello de botella es entregar datos a tiempo."
      >
        <div className="packet-layout">
          <p className="font-sans text-[14px] leading-[1.52] text-white/90 @min-[768px]/deck:text-[23px] @min-[768px]/deck:leading-[1.55]">
            Los TFLOPS crecen mucho más rápido que el ancho de banda de{" "}
            <strong className="text-mfqc-yellow">HBM3e o DDR5</strong>. Si los datos no están en
            registros o SRAM local, las unidades de cálculo pasan cientos de ciclos{" "}
            <strong className="text-white">esperando sin producir</strong>.
          </p>
          <HardwarePacketFlow kind="memory" />
        </div>
      </SlideSection>

      {/* 1b. STATEMENT: LA FÍSICA DEL BYTE */}
      <StatementSlide
        brand="MFQC // MUROS FÍSICOS"
        meta="ENERGÍA: MOVER VS CALCULAR"
        tag="LA LEY FÍSICA DEL HPC"
        statement={
          <>
            Traer 64 bits de memoria externa cuesta{" "}
            <span className="text-mfqc-cyan">100× a 1,000× más energía</span> que operar sobre ellos
            en registros.
          </>
        }
        detail="Una instrucción FMA consume una fracción de picojulio; mover el dato por buses de silicio disipa órdenes de magnitud más calor. Optimiza localidad antes que FLOPS."
        accent="cyan"
      />

      {/* 2a. SWITCHES DE ALTA DENSIDAD */}
      <SlideSection
        brand="MFQC // MUROS FÍSICOS"
        meta="RED: TOPOLOGÍAS NO BLOQUEANTES"
        title={
          <>
            Switches de <span className="text-mfqc-yellow">Alta Densidad</span>
          </>
        }
        lead="Conectar miles de aceleradores a 800 Gb/s exige múltiples rutas paralelas con pocos saltos."
      >
        <SlidePoints
          items={[
            {
              tag: "HARDWARE DE RED",
              title: "NVSwitch y Quantum-2",
              body: "Switches de altísima densidad de puertos diseñados para tráfico colectivo de IA y HPC.",
              accent: "yellow",
            },
            {
              tag: "TOPOLOGÍAS",
              title: "Fat-Tree y Dragonfly+",
              body: "Redes no bloqueantes que ofrecen varios caminos simultáneos entre cualquier par de nodos.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 2b. CONGESTIÓN Y HEAD-OF-LINE BLOCKING */}
      <SlideSection
        className="packet-slide"
        bodyClassName="packet-body"
        brand="MFQC // MUROS FÍSICOS"
        meta="RED: CONGESTIÓN"
        title={
          <>
            Colapso de Red: <span className="text-mfqc-cyan">In-Cast</span>
          </>
        }
        lead="Cuando cientos de nodos transmiten al mismo destino, las colas de los switches se saturan."
      >
        <div className="packet-layout">
          <p className="font-sans text-[14px] leading-[1.52] text-white/90 @min-[768px]/deck:text-[23px] @min-[768px]/deck:leading-[1.55]">
            El tráfico simultáneo hacia un mismo receptor genera{" "}
            <strong className="text-white">in-cast congestion</strong> y bloqueo de cabeza de línea
            (<strong className="text-mfqc-yellow">head-of-line blocking</strong>), desbordando
            buffers y desplomando el rendimiento efectivo del clúster.
          </p>
          <HardwarePacketFlow kind="network" />
        </div>
      </SlideSection>

      {/* 3a. STATEMENT: SINCRONIZACIÓN COLECTIVA */}
      <StatementSlide
        brand="MFQC // MUROS FÍSICOS"
        meta="SINCRONIZACIÓN GLOBAL"
        tag="LA TIRANÍA DEL NODO MÁS LENTO"
        statement={
          <>
            En un AllReduce masivo, todo el clúster avanza al ritmo del{" "}
            <span className="text-mfqc-yellow">paquete más rezagado</span>.
          </>
        }
        detail="Si 10,000 GPUs sincronizan gradientes, ninguna avanza hasta que llega el último byte: un microsegundo de jitter frena a todo el supercomputador."
        accent="yellow"
      />

      {/* 3b. LA TIRANÍA DEL NODO MÁS LENTO */}
      <SlideSection
        brand="MFQC // MUROS FÍSICOS"
        meta="LATENCIA DE COLA"
        title={
          <>
            Latencia de Cola: <span className="text-mfqc-cyan">Tail Latency</span> ⏱️
          </>
        }
        lead="Un solo enlace lento basta para dejar esperando a miles de GPUs."
      >
        <SlidePoints
          items={[
            {
              tag: "CAUSAS EN RED",
              title: "Jitter y pérdidas",
              body: "Micro-congestión o paquetes retransmitidos en un enlace generan picos de latencia impredecibles.",
              accent: "cyan",
            },
            {
              tag: "EFECTO STRAGGLER",
              title: "Un rezagado frena el lote",
              body: "En entrenamiento síncrono, el tiempo total lo dicta el percentil 99.9%, no el promedio.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 4a. LITOGRAFÍA EUV & TRANSISTORES GAA */}
      <SlideSection
        brand="MFQC // SILICIO"
        meta="LITOGRAFÍA SUB-2 NM"
        title={
          <>
            Nodos Ángstrom y <span className="text-mfqc-cyan">Transistores GAA</span>
          </>
        }
        lead="A escala atómica, reducir el transistor choca directamente contra la mecánica cuántica."
      >
        <SlidePoints
          items={[
            {
              tag: "2 NM · A16 · 14A",
              title: "EUV High-NA (0.55 NA)",
              body: "Escáneres de luz ultravioleta extrema capaces de grabar rasgos de apenas unos átomos.",
              accent: "yellow",
            },
            {
              tag: "CONTROL CUÁNTICO",
              title: "Gate-All-Around (GAA)",
              body: "Nanocintas envueltas por la compuerta en los 4 lados para frenar fugas por efecto túnel.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 4b. BACKSIDE POWER DELIVERY */}
      <SlideSection
        brand="MFQC // SILICIO"
        meta="ENERGÍA EN EL DIE"
        title={
          <>
            Alimentación Trasera: <span className="text-mfqc-cyan">PowerVia</span>
          </>
        }
        lead="Llevar los rieles eléctricos al reverso del silicio despeja el enrutamiento de señales."
      >
        <SlidePoints
          items={[
            {
              tag: "BACKSIDE POWER",
              title: "Menos caída de voltaje",
              body: "Reduce la resistencia parásita y el IR drop al entregar potencia por el reverso del die.",
              accent: "cyan",
            },
            {
              tag: "CARA FRONTAL LIBRE",
              title: "Señales de alta velocidad",
              body: "Deja las capas superiores exclusivas para interconexiones densas y pistas de reloj.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 5a. EL LÍMITE DE RETÍCULO */}
      <SlideSection
        brand="MFQC // EMPAQUETADO"
        meta="LÍMITE FÍSICO (~858 MM²)"
        title={
          <>
            Fin del Monolítico: <span className="text-mfqc-yellow">Límite de Retículo</span>
          </>
        }
        lead="Ya no es viable fabricar aceleradores de frontera en una sola pieza de silicio."
      >
        <SlidePoints
          items={[
            {
              tag: "TOPE ÓPTICO",
              title: "~858 mm² por exposición",
              body: "Las máquinas de litografía tienen un área máxima fija por disparo sobre la oblea.",
              accent: "yellow",
            },
            {
              tag: "ECONOMÍA DE OBLEA",
              title: "Desplome del yield",
              body: "Un solo defecto microscópico arruina un die gigante, disparando el costo por chip sano.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 5b. CHIPLETS & COWOS 3D */}
      <SlideSection
        brand="MFQC // EMPAQUETADO"
        meta="INTEGRACIÓN 2.5D / 3D"
        title={
          <>
            Chiplets y <span className="text-mfqc-cyan">CoWoS 3D</span>
          </>
        }
        lead="Dividir el chip en bloques especializados y unirlos a densidad extrema en un sustrato."
      >
        <SlidePoints
          items={[
            {
              tag: "2.5D Y 3D",
              title: "CoWoS, EMIB y SoIC",
              body: "Interposers de silicio y apilamiento vertical conectan múltiples dies con miles de micro-bumps/mm².",
              accent: "cyan",
            },
            {
              tag: "MEMORIA JUNTO AL CÓMPUTO",
              title: "Pilas HBM3e integradas",
              body: "Rodean los chiplets de cómputo en el mismo empaquetado para entregar terabytes por segundo.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 6a. EL COBRE TOCA TECHO */}
      <SlideSection
        brand="MFQC // FOTÓNICA"
        meta="LÍMITES DEL COBRE"
        title={
          <>
            El Cobre Toca Techo a <span className="text-mfqc-yellow">800G</span>
          </>
        }
        lead="A 800G y 1.6T, mover electrones por cables metálicos pierde demasiada señal y energía."
      >
        <SlidePoints
          items={[
            {
              tag: "ATENUACIÓN",
              title: "Alcance de 1 a 2 metros",
              body: "El efecto pelicular a decenas de GHz por canal SerDes degrada la señal casi de inmediato.",
              accent: "yellow",
            },
            {
              tag: "COSTO FÍSICO",
              title: "Cables gruesos y calientes",
              body: "Los cables DAC saturan el espacio del rack y queman vatios solo en vencer resistencia eléctrica.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 6b. CO-PACKAGED OPTICS (CPO) */}
      <SlideSection
        brand="MFQC // FOTÓNICA"
        meta="SILICON PHOTONICS"
        title={
          <>
            De Electrones a Luz: <span className="text-mfqc-cyan">CPO</span>
          </>
        }
        lead="Integrar motores ópticos directamente en el sustrato del procesador o switch."
      >
        <SlidePoints
          items={[
            {
              tag: "CO-PACKAGED OPTICS",
              title: "Fotones a milímetros del die",
              body: "Elimina los transceptores del panel frontal integrando Silicon Photonics junto al chip.",
              accent: "cyan",
            },
            {
              tag: "IMPACTO DIRECTO",
              title: "Menos latencia y consumo",
              body: "Permite enlaces ópticos densos entre racks sin el peaje eléctrico y térmico del cobre.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 7a. TERMODINÁMICA: 1,000 W POR SOCKET */}
      <SlideSection
        brand="MFQC // TERMODINÁMICA"
        meta="EL FIN DEL AIRE"
        title={
          <>
            Más de <span className="text-mfqc-yellow">1,000 W</span> por Socket
          </>
        }
        lead="Disipar tanto calor desde unos pocos centímetros cuadrados supera el límite físico del aire."
      >
        <SlidePoints
          items={[
            {
              tag: "DENSIDAD DE RACK",
              title: "100 a 130+ kW por rack",
              body: "Un rack moderno de IA concentra el consumo eléctrico de decenas de viviendas en 1 m².",
              accent: "yellow",
            },
            {
              tag: "AIRE INVIABLE",
              title: "Throttling inmediato",
              body: "Ventilar esa carga requeriría turbinas que consumirían más energía que el propio cálculo.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 7b. DIRECT LIQUID COOLING & INMERSIÓN */}
      <SlideSection
        brand="MFQC // TERMODINÁMICA"
        meta="GESTIÓN TÉRMICA"
        title={
          <>
            Enfriamiento Líquido: <span className="text-mfqc-cyan">DLC e Inmersión</span>
          </>
        }
        lead="Los líquidos transportan miles de veces más calor por volumen que el aire."
      >
        <SlidePoints
          items={[
            {
              tag: "DIRECT LIQUID COOLING",
              title: "Placas frías sobre el silicio",
              body: "Circuitos con CDUs bombean agua tibia (~30–45 °C) directo sobre CPUs, GPUs y switches.",
              accent: "cyan",
            },
            {
              tag: "CAMBIO DE FASE",
              title: "Inmersión bifásica",
              body: "Servidores sumergidos en fluidos dieléctricos que hierven al contacto con el chip.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 8a. CONSUMO ELÉCTRICO GIGAWATT */}
      <SlideSection
        brand="MFQC // ENERGÍA"
        meta="ESCALA GIGAWATT"
        title={
          <>
            Datacenters de <span className="text-mfqc-yellow">Gigawatt</span>
          </>
        }
        lead="El nuevo techo del supercómputo ya no son solo los transistores, sino la red eléctrica."
      >
        <SlidePoints
          items={[
            {
              tag: "DEMANDA CONTINUA",
              title: "Cientos de MW a >1 GW",
              body: "Los nuevos clústeres de IA consumen tanta potencia estable como una ciudad entera.",
              accent: "yellow",
            },
            {
              tag: "CUELLO EXTERNO",
              title: "Subestaciones y transmisión",
              body: "Conseguir generación firme y líneas de alta tensión hoy define dónde y cuándo se construye.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 8b. REACTORES SMR & GREEN500 */}
      <SlideSection
        brand="MFQC // ENERGÍA"
        meta="EFICIENCIA & POTENCIA FIRME"
        title={
          <>
            Reactores SMR y <span className="text-mfqc-cyan">Green500</span>
          </>
        }
        lead="Sin eficiencia energética extrema, la escala de próxima generación es insostenible."
      >
        <SlidePoints
          items={[
            {
              tag: "ENERGÍA DEDICADA",
              title: "Nuclear y SMRs",
              body: "Contratos directos con plantas nucleares e inversión en Reactores Modulares Pequeños en campus.",
              accent: "cyan",
            },
            {
              tag: "LA MÉTRICA REINA",
              title: "GFLOPS por Vatio",
              body: "El ranking Green500 premia cuánto cálculo útil se logra por cada watt consumido.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 9a. JERARQUÍAS PROFUNDAS DE MEMORIA */}
      <SlideSection
        brand="MFQC // SILICIO EN CÓDIGO"
        meta="MEMORIA EN GPU"
        title={
          <>
            Jerarquía de Memoria en <span className="text-mfqc-yellow">GPU</span>
          </>
        }
        lead="Dentro de un acelerador conviven tres niveles de memoria con velocidades muy distintas."
      >
        <SlidePoints
          items={[
            {
              tag: "01 // REGISTROS",
              title: "Acceso inmediato",
              body: "Privados por hilo, con latencia de un ciclo pero capacidad mínima.",
              accent: "yellow",
            },
            {
              tag: "02 // SRAM COMPARTIDA",
              title: "Rápida y programable",
              body: "Muy cercana a cada bloque de cálculo para reutilizar tiles de matrices sin salir del chip.",
              accent: "cyan",
            },
            {
              tag: "03 // HBM3e",
              title: "Masiva pero más lejana",
              body: "Cientos de GB y varios TB/s, pero órdenes de magnitud más lenta que registros y SRAM.",
              accent: "pink",
            },
          ]}
        />
      </SlideSection>

      {/* 9b. LA PENALIZACIÓN DE ESCALÓN */}
      <SlideSection
        brand="MFQC // SILICIO EN CÓDIGO"
        meta="LOCALIDAD DE DATOS"
        title={
          <>
            Penalizaciones de <span className="text-mfqc-cyan">10× a 100×</span>
          </>
        }
        lead="Cada escalón innecesario en la jerarquía de memoria se paga caro en tiempo."
      >
        <SlidePoints
          items={[
            {
              tag: "ERROR COMÚN",
              title: "Releer desde HBM",
              body: "Dejar tensores frecuentes en memoria global en vez de mantenerlos en SRAM o registros.",
              accent: "yellow",
            },
            {
              tag: "REGLA DE DISEÑO",
              title: "Software fiel al chip",
              body: "Tiling y fusión de operadores mantienen los datos vivos junto a las unidades de cálculo.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 10a. ASINCRONÍA & TMA */}
      <SlideSection
        brand="MFQC // SILICIO EN CÓDIGO"
        meta="HARDWARE ASÍNCRONO"
        title={
          <>
            Asincronía y Motor <span className="text-mfqc-yellow">TMA</span>
          </>
        }
        lead="Mover datos y calcular al mismo tiempo es obligatorio para no desperdiciar el silicio."
      >
        <SlidePoints
          items={[
            {
              tag: "HOPPER & BLACKWELL",
              title: "Tensor Memory Accelerator",
              body: "Unidad de hardware dedicada a copiar bloques multidimensionales entre HBM y SRAM.",
              accent: "yellow",
            },
            {
              tag: "SOLAPAMIENTO",
              title: "Cálculo sin pausas",
              body: "Mientras TMA trae el siguiente bloque de datos, los Tensor Cores operan sobre el actual.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 10b. EL PELIGRO DEL SILICIO OCIOSO */}
      <SlideSection
        brand="MFQC // SILICIO EN CÓDIGO"
        meta="EFICIENCIA REAL"
        title={
          <>
            La Trampa del <span className="text-mfqc-cyan">Silicio Ocioso</span>
          </>
        }
        lead="Un clúster multimillonario puede rendir a una fracción de su potencial por mala sincronización."
      >
        <SlidePoints
          items={[
            {
              tag: "CAUSAS EN KERNELS",
              title: "Barriers y bank conflicts",
              body: "Sincronizaciones excesivas, conflictos en SRAM o transferencias sin solapamiento.",
              accent: "cyan",
            },
            {
              tag: "COSTO REAL",
              title: "Megavatios sin avance",
              body: "Los aceleradores siguen consumiendo energía mientras esperan datos bloqueados.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>
    </Slide>
  );
}
