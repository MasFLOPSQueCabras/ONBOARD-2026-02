import { useEffect, useState } from "react";
import { flushSync } from "react-dom";

export interface ViewportConfig {
  width: number;
  height: number;
  margin: number;
  isMobile: boolean;
  isPrintPdf: boolean;
}

const DESKTOP_VIEWPORT: ViewportConfig = {
  width: 1600,
  height: 900,
  margin: 0.04,
  isMobile: false,
  isPrintPdf: false,
};

const PRINT_VIEWPORT: ViewportConfig = {
  ...DESKTOP_VIEWPORT,
  isPrintPdf: true,
};

function isSameViewport(a: ViewportConfig, b: ViewportConfig): boolean {
  return (
    a.width === b.width &&
    a.height === b.height &&
    a.margin === b.margin &&
    a.isMobile === b.isMobile &&
    a.isPrintPdf === b.isPrintPdf
  );
}

export function isPrintPdfSearch(search = window.location.search): boolean {
  return /[?&]print-pdf(?:[=&]|$)/i.test(search);
}

function computeViewportConfig(): ViewportConfig {
  if (typeof window === "undefined") {
    return DESKTOP_VIEWPORT;
  }

  return viewportFor(
    window.visualViewport?.width ?? window.innerWidth,
    window.visualViewport?.height ?? window.innerHeight,
    window.location.search,
  );
}

export function viewportFor(vWidth: number, vHeight: number, search: string): ViewportConfig {
  if (isPrintPdfSearch(search)) return PRINT_VIEWPORT;
  const isMobile = vHeight > vWidth || vWidth < 768;

  if (isMobile) {
    const mobileWidth = 440;
    const aspect = vHeight / Math.max(vWidth, 1);
    const mobileHeight = Math.max(760, Math.min(1040, Math.round(mobileWidth * aspect)));
    return {
      width: mobileWidth,
      height: mobileHeight,
      margin: 0,
      isMobile: true,
      isPrintPdf: false,
    };
  }

  return DESKTOP_VIEWPORT;
}

export function useRevealViewport(): ViewportConfig {
  const [config, setConfig] = useState<ViewportConfig>(computeViewportConfig);

  useEffect(() => {
    let printing = false;
    const updateConfig = (next: ViewportConfig) => {
      setConfig((prev) => (isSameViewport(prev, next) ? prev : next));
    };
    const handleResize = () => {
      if (printing) return;
      updateConfig(computeViewportConfig());
    };
    const beforePrint = () => {
      printing = true;
      flushSync(() => updateConfig(PRINT_VIEWPORT));
    };
    const afterPrint = () => {
      printing = false;
      flushSync(() => updateConfig(computeViewportConfig()));
    };
    const controller = new AbortController();
    const { signal } = controller;
    window.addEventListener("beforeprint", beforePrint, { signal });
    window.addEventListener("afterprint", afterPrint, { signal });
    window.addEventListener("resize", handleResize, { passive: true, signal });
    window.addEventListener("orientationchange", handleResize, { passive: true, signal });
    window.visualViewport?.addEventListener("resize", handleResize, { passive: true, signal });

    return () => controller.abort();
  }, []);

  return config;
}
