import { useCallback, useMemo, useState } from "react";
import { Deck } from "./components/RevealDeck";
import { Connect } from "./slides/Connect";
import { NavigationGuide } from "./slides/NavigationGuide";
import { createDeckConfig } from "./core/deckConfig";
import { Title } from "./slides/Title";
import { WhatIsHPC } from "./slides/WhatIsHPC";
import { HpcMagnitude } from "./slides/HpcMagnitude";
import { UarchAndBenchmarks } from "./slides/UarchAndBenchmarks";
import { HpcBottlenecks } from "./slides/HpcBottlenecks";
import { HeterogeneousHardware } from "./slides/HeterogeneousHardware";
import { NextStepsMojo } from "./slides/NextStepsMojo";
import { CarlaSCC2026 } from "./slides/CarlaSCC2026";
import { Roadmap2027 } from "./slides/Roadmap2027";
import { Skillset } from "./slides/Skillset";
import { JoinAndFeedback } from "./slides/JoinAndFeedback";
import { PosterModal } from "./components/PosterModal";
import { OfflineStatus } from "./components/OfflineStatus";
import { DeckViewportContext } from "./core/DeckViewportContext";
import { useRevealViewport } from "./core/useRevealViewport";
import "reveal.js/reveal.css";
import "./theme.css";

export function Presentation() {
  const viewport = useRevealViewport();
  const [returnSlide, setReturnSlide] = useState<{ h: number; v: number; f?: number }>();
  const [showPoster, setShowPoster] = useState(() => {
    if (typeof window !== "undefined") {
      return (
        /[?&]poster(=|&|$)/i.test(window.location.search) || window.location.hash === "#poster"
      );
    }
    return false;
  });

  const deckConfig = useMemo(() => createDeckConfig(viewport), [viewport]);

  const openPoster = useCallback(() => {
    const indices = window.RevealDeck?.getIndices();
    if (indices) setReturnSlide({ h: indices.h, v: indices.v, f: indices.f });
    setShowPoster(true);
  }, []);

  const slides = useMemo(
    () => (
      <>
        <Title />
        <NavigationGuide />
        <Connect onOpenPoster={openPoster} />
        <WhatIsHPC />
        <HpcMagnitude />
        <UarchAndBenchmarks />
        <HpcBottlenecks />
        <HeterogeneousHardware />
        <NextStepsMojo />
        <CarlaSCC2026 />
        <Roadmap2027 />
        <Skillset />
        <JoinAndFeedback />
      </>
    ),
    [openPoster],
  );

  if (showPoster) {
    return <PosterModal onClose={() => setShowPoster(false)} />;
  }

  return (
    <DeckViewportContext value={viewport}>
      <Deck config={deckConfig} initialSlide={returnSlide}>
        {slides}
      </Deck>
      <OfflineStatus floating />
    </DeckViewportContext>
  );
}
