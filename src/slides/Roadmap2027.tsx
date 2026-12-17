import { Slide } from "../components/RevealDeck";
import { SlideSection } from "../components/SlideSection";
import { SlidePoints } from "../components/SlidePoints";

export function Roadmap2027() {
  return (
    <Slide>
      {/* 1a. ASC CHALLENGE */}
      <SlideSection
        brand="MFQC // ROADMAP 2027"
        meta="META 01: ASIA & MUNDIAL"
        title={
          <>
            <span className="text-mfqc-yellow">ASC</span> Challenge
          </>
        }
        lead="El torneo estudiantil de supercomputación más grande del mundo."
      >
        <SlidePoints
          items={[
            {
              tag: "ESCALA GLOBAL",
              title: "+300 universidades",
              body: "Equipos internacionales compitiendo en optimización de aplicaciones científicas e IA.",
              accent: "yellow",
            },
            {
              tag: "OBJETIVO MFQC",
              title: "Clasificación mundial",
              body: "Llevar a Más FLOPS que Cabras a las ligas más exigentes del supercómputo estudiantil.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 1b. CARLA SCC */}
      <SlideSection
        brand="MFQC // ROADMAP 2027"
        meta="META 02: LATINOAMÉRICA"
        title={
          <>
            <span className="text-mfqc-cyan">CARLA</span> SCC
          </>
        }
        lead="Volver a la conferencia latinoamericana de HPC con la experiencia de 2026."
      >
        <SlidePoints
          items={[
            {
              tag: "EXPERIENCIA",
              title: "Construir sobre 2026",
              body: "Capitalizar lo aprendido en BMC, InfiniBand y tuning de benchmarks bajo presión.",
              accent: "cyan",
            },
            {
              tag: "META REGIONAL",
              title: "Disputar el podio",
              body: "Liderar la comunidad estudiantil de supercómputo en Latinoamérica.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>

      {/* 2a. SUPERCOMPUTING (SC) */}
      <SlideSection
        brand="MFQC // ROADMAP 2027"
        meta="META 03: LA CUMBRE MUNDIAL"
        title={
          <>
            SuperComputing (<span className="text-mfqc-yellow">SC</span>)
          </>
        }
        lead="La conferencia y competencia de HPC más influyente del planeta, en Estados Unidos."
      >
        <SlidePoints
          items={[
            {
              tag: "LA MECA DEL HPC",
              title: "Élite internacional",
              body: "Reúne a las mejores universidades, laboratorios nacionales y fabricantes de silicio.",
              accent: "yellow",
            },
            {
              tag: "PRUEBA TOTAL",
              title: "Cómputo, red y ciencia",
              body: "Evalúa arquitectura, almacenamiento, eficiencia energética y aplicaciones de frontera.",
              accent: "cyan",
            },
          ]}
        />
      </SlideSection>

      {/* 2b. OBJETIVO DEL EQUIPO */}
      <SlideSection
        brand="MFQC // ROADMAP 2027"
        meta="MISIÓN DEL SEMILLERO"
        title={
          <>
            Competir al <span className="text-mfqc-cyan">Máximo Nivel</span>
          </>
        }
        lead="Formar a la próxima generación de ingenieros y científicos de supercómputo del país."
      >
        <SlidePoints
          items={[
            {
              tag: "EQUIPO INTERDISCIPLINARIO",
              title: "Sistemas, física, mates e IA",
              body: "Unir perfiles distintos para diseñar clústeres desde el silicio hasta el algoritmo.",
              accent: "cyan",
            },
            {
              tag: "IMPACTO REAL",
              title: "Ciencia y modelos de frontera",
              body: "Acelerar cargas reales de clima, biología computacional e inteligencia artificial.",
              accent: "yellow",
            },
          ]}
        />
      </SlideSection>
    </Slide>
  );
}
