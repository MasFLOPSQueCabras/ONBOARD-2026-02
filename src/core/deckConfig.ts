import type { RevealConfig } from "reveal.js";
import type { ViewportConfig } from "./useRevealViewport";

export function createDeckConfig(viewport: ViewportConfig): RevealConfig {
  return {
    width: viewport.width,
    height: viewport.height,
    margin: viewport.margin,
    minScale: 0.15,
    maxScale: 2.5,
    hash: true,
    center: true,
    navigationMode: "default",
    scrollActivationWidth: 0,
    slideNumber: "c/t",
    showSlideNumber: "all",
    controls: true,
    controlsTutorial: true,
    controlsLayout: "bottom-right",
    controlsBackArrows: "faded",
    overview: true,
    pdfSeparateFragments: false,
    viewDistance: 50,
    mobileViewDistance: 50,
    transition: viewport.isPrintPdf ? "none" : "slide",
    backgroundTransition: viewport.isPrintPdf ? "none" : "slide",
    transitionSpeed: "default",
  };
}
