import type { RevealApi } from "reveal.js";
import { isPrintPdfSearch } from "./useRevealViewport";

/** Reveal owns slide/fragment state; CSS owns animation time, including pauses. */
export function attachDeckMotion(deck: RevealApi, root: HTMLElement) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const printMedia = window.matchMedia("print");
  const isPrintPdf = isPrintPdfSearch();
  const autoAnimateEnabled = deck.getConfig().autoAnimate !== false;
  let printing = printMedia.matches;
  const hadPrintClass = document.documentElement.classList.contains("print-pdf");
  let active: HTMLElement | null = null;
  let sectionIndex: number | null = null;
  let glitchHeader: HTMLElement | null = null;
  const clearGlitch = () => {
    glitchHeader?.classList.remove("section-entry-glitch");
    glitchHeader = null;
  };
  const finishGlitch = (event: AnimationEvent) => {
    if (event.animationName === "mfqc-section-glitch") clearGlitch();
  };

  const update = () => {
    const isReady = deck.isReady();
    const isOverview = deck.isOverview();

    // Disable Reveal's legacy paper stylesheet without activating its irreversible PDF view.
    if (!isPrintPdf) {
      document.documentElement.toggleAttribute("data-ordinary-print", printing);
      document.documentElement.classList.toggle("print-pdf", printing || hadPrintClass);
    }

    const current = isReady && !isOverview ? deck.getCurrentSlide() : null;
    if (active !== current) {
      clearGlitch();
      active?.removeAttribute("data-motion-active");
      active = current;
      active?.setAttribute("data-motion-active", "true");
    }

    const motion = isPrintPdf || printing || reducedMotion.matches ? "static" : "enabled";
    const motionPaused = String(document.hidden || isOverview);
    if (root.dataset.motion !== motion) root.dataset.motion = motion;
    if (root.dataset.motionPaused !== motionPaused) root.dataset.motionPaused = motionPaused;

    const motionLive = motion === "enabled" && motionPaused === "false";
    if (!motionLive) clearGlitch();

    if (isReady) {
      const { h, f } = deck.getIndices();
      if (h !== sectionIndex) {
        sectionIndex = h;
        if (h > 0 && motionLive) {
          glitchHeader = current?.querySelector<HTMLElement>(".inky-header") ?? null;
          glitchHeader?.classList.add("section-entry-glitch");
        }
      }

      const autoAnimate = autoAnimateEnabled && motionLive;
      if (deck.getConfig().autoAnimate !== autoAnimate) {
        deck.configure({ autoAnimate });
      }

      if (active) {
        const fragmentStep = String(f ?? -1);
        if (active.dataset.fragmentStep !== fragmentStep) {
          active.dataset.fragmentStep = fragmentStep;
        }
      }
    }
  };
  const beforePrint = () => {
    printing = true;
    update();
  };
  const afterPrint = () => {
    printing = printMedia.matches;
    update();
  };
  const events = [
    "ready",
    "slidechanged",
    "fragmentshown",
    "fragmenthidden",
    "overviewshown",
    "overviewhidden",
  ];
  const controller = new AbortController();
  const { signal } = controller;
  events.forEach((event) => deck.on(event, update));
  root.addEventListener("animationend", finishGlitch, { signal });
  reducedMotion.addEventListener("change", update, { signal });
  printMedia.addEventListener("change", afterPrint, { signal });
  document.addEventListener("visibilitychange", update, { signal });
  window.addEventListener("beforeprint", beforePrint, { signal });
  window.addEventListener("afterprint", afterPrint, { signal });
  update();

  return () => {
    events.forEach((event) => deck.off(event, update));
    controller.abort();
    clearGlitch();
    active?.removeAttribute("data-motion-active");
    delete root.dataset.motion;
    delete root.dataset.motionPaused;
    if (!isPrintPdf) {
      document.documentElement.removeAttribute("data-ordinary-print");
      document.documentElement.classList.toggle("print-pdf", hadPrintClass);
    }
  };
}
