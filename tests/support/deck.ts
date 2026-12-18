import { expect, type Locator, type Page } from "@playwright/test";
import type {} from "../../src/components/RevealDeck";

export const EXPECTED_SLIDES = 103;

export async function readyOffline(page: Page) {
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await expect(page.locator("html")).toHaveAttribute("data-offline-state", "ready");
  await expect(page.locator('[role="status"]')).toHaveCount(0);
}

export async function openDeck(page: Page, url = "./") {
  await page.goto(url);
  await page.waitForFunction(() => window.RevealDeck?.isReady());
  await page.evaluate(() => document.fonts.ready);
}

export async function selectSlide(content: Locator, fragment = -1) {
  await content.evaluate((element, fragment) => {
    const slide = element.closest("section");
    const deck = window.RevealDeck;
    if (!deck || !slide) throw new Error("Expected content inside a Reveal slide");
    const { h, v } = deck.getIndices(slide);
    deck.slide(h, v, fragment);
  }, fragment);
  await expect(content).toBeVisible();
}

export async function exportPdf(
  page: Page,
  browserName: string,
  path: string,
  expectedPages?: number,
) {
  if (browserName !== "chromium") return;
  const pdf = await page.pdf({
    path,
    preferCSSPageSize: true,
    printBackground: true,
  });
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
