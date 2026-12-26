import { expect, type Locator, type Page } from "@playwright/test";
import type {} from "../../src/components/RevealDeck";

export const EXPECTED_SLIDES = 103;

export const RESPONSIVE_VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
  { width: 844, height: 390 },
  { width: 820, height: 1180 },
] as const;

export function failOnPageError(page: Page) {
  page.on("pageerror", (error) => {
    throw error;
  });
}

export async function readyOffline(page: Page) {
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await expect(page.locator("html")).toHaveAttribute("data-offline-state", "ready");
  await expect(page.locator('[role="status"]')).toHaveCount(0);
}

export const FAST_POLL = { intervals: [20, 50, 100] };

export async function setDeckViewport(page: Page, viewport: { width: number; height: number }) {
  await page.setViewportSize(viewport);
  const isMobile = viewport.height > viewport.width || viewport.width < 768;
  const expectedWidth = isMobile ? 440 : 1600;
  const expectedHeight = isMobile
    ? Math.max(
        760,
        Math.min(1040, Math.round((440 * viewport.height) / Math.max(viewport.width, 1))),
      )
    : 900;
  await expect
    .poll(
      () =>
        page.evaluate(() => {
          const cfg = window.RevealDeck?.getConfig();
          return cfg ? { width: cfg.width, height: cfg.height } : null;
        }),
      FAST_POLL,
    )
    .toEqual({ width: expectedWidth, height: expectedHeight });
}

export async function openDeck(page: Page, url = "./") {
  await page.goto(url);
  await page.waitForFunction(() => {
    const deck = window.RevealDeck;
    if (!deck?.isReady()) return false;
    if (!new URLSearchParams(location.search).has("print-pdf")) return true;
    return document.querySelectorAll(".pdf-page").length === deck.getSlides().length;
  });
  await page.evaluate(() => document.fonts.ready);
}

export async function selectSlide(content: Locator, fragment = -1) {
  await content.evaluate((element, fragment) => {
    const slide = element.closest("section");
    const deck = window.RevealDeck;
    if (!deck || !slide) throw new Error("Expected content inside a Reveal slide");
    const { h, v } = deck.getIndices(slide);
    deck.slide(h, v, fragment);
    const current = deck.getIndices();
    if (deck.getCurrentSlide() !== slide || (current.f ?? -1) !== fragment) {
      throw new Error(
        `Expected slide ${h}/${v} fragment ${fragment}, got ${JSON.stringify(current)}`,
      );
    }
  }, fragment);
  await expect(content).toBeVisible();
}

export async function slideToId(page: Page, id: string, v = 0, fragment?: number) {
  await page.evaluate(
    ({ id, v, fragment }) => {
      const target = document.getElementById(id);
      if (!target || !window.RevealDeck) throw new Error(`Missing slide #${id}`);
      const { h } = window.RevealDeck.getIndices(target);
      window.RevealDeck.slide(h, v, fragment);
    },
    { id, v, fragment },
  );
}

export async function waitForPrintReady(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
    );
  });
}

export function countRunningAnimations(target: Page | Locator): Promise<number> {
  if ("goto" in target) {
    return target.evaluate(
      () => document.getAnimations().filter((a) => a.playState === "running").length,
    );
  }
  return target.evaluate(
    (el) => el.getAnimations({ subtree: true }).filter((a) => a.playState === "running").length,
  );
}

export async function exportPdf(page: Page, browserName: string, expectedPages?: number) {
  if (browserName !== "chromium") return;
  const pdf = await page.pdf({
    preferCSSPageSize: true,
    printBackground: true,
  });
  expect(pdf.byteLength).toBeGreaterThan(0);
  if (expectedPages !== undefined) {
    expect(pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length).toBe(expectedPages);
  }
}

export async function expectSlideFits(
  content: Locator,
  selector = "h1,h2,h3,p,a,svg,.inky-header,article",
  tolerance = 2,
) {
  const overflow = await content.evaluate(
    (element, { selector, tolerance }) => {
      const slide = element.closest("section");
      if (!slide) throw new Error("Expected content inside a slide");
      const box = slide.getBoundingClientRect();
      return [...slide.querySelectorAll(selector)]
        .filter((child) => {
          if (!child.getClientRects().length || getComputedStyle(child).visibility === "hidden")
            return false;
          const rect = child.getBoundingClientRect();
          return (
            rect.left < box.left - tolerance ||
            rect.right > box.right + tolerance ||
            rect.top < box.top - tolerance ||
            rect.bottom > box.bottom + tolerance
          );
        })
        .map((child) => child.textContent?.slice(0, 100) || child.tagName);
    },
    { selector, tolerance },
  );
  expect(overflow).toEqual([]);
}
