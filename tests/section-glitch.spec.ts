import { expect, test } from "@playwright/test";
import { EXPECTED_SLIDES, failOnPageError, openDeck, slideToId } from "./support/deck";

test.beforeEach(({ page }) => failOnPageError(page));

test("section glitch fires once per section entry and not on fragments or overview", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openDeck(page);
  await page.evaluate(() => {
    document.documentElement.dataset.glitchCount = "0";
    document.addEventListener("animationstart", (e) => {
      if (e.animationName === "mfqc-section-glitch")
        document.documentElement.dataset.glitchCount = String(
          Number(document.documentElement.dataset.glitchCount) + 1,
        );
    });
  });
  await slideToId(page, "what-is-hpc", 0, -1);
  const count = () => page.evaluate(() => Number(document.documentElement.dataset.glitchCount));
  await expect.poll(count).toBe(1);
  await expect(page.locator(".section-entry-glitch")).toHaveCount(0);
  await page.keyboard.press("Space");
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");
  await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
  await slideToId(page, "what-is-hpc", 1);
  expect(await count()).toBe(1);
  await slideToId(page, "hpc-magnitude", 0);
  await expect.poll(count).toBe(2);
  await expect(page.locator(".section-entry-glitch")).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".reveal")).toHaveAttribute("data-motion", "static");
  await slideToId(page, "architecture", 0);
  await expect(page.locator(".section-entry-glitch")).toHaveCount(0);
  expect(await count()).toBe(2);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(".reveal")).toHaveAttribute("data-motion", "enabled");
  expect(await count()).toBe(2);
  // Freeze one 120ms entry at 40ms via CSS so slow CI frames cannot finish it before capture.
  await page.evaluate(() => {
    const freeze = document.createElement("style");
    freeze.id = "test-freeze-glitch";
    freeze.textContent =
      ".section-entry-glitch { animation-play-state: paused !important; animation-delay: -40ms !important; }";
    document.head.append(freeze);
  });
  await slideToId(page, "bottlenecks", 0);
  await expect.poll(count).toBe(3);
  await expect(page.locator(".section-entry-glitch")).toHaveCSS("animation-duration", "0.12s");
  await page.evaluate(() => {
    document.getElementById("test-freeze-glitch")?.remove();
  });
  await expect(page.locator(".section-entry-glitch")).toHaveCount(0);
});
test("direct entry and print suppress decorative motion as requested", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openDeck(page, "./#/bottlenecks");
  await expect(page.locator(".section-entry-glitch")).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(".reveal")).toHaveAttribute("data-motion", "enabled");
  await expect(page.locator(".section-entry-glitch")).toHaveCount(0);
  await openDeck(page, "./?print-pdf");
  await expect(page.locator(".pdf-page")).toHaveCount(EXPECTED_SLIDES);
  await expect(page.locator(".section-entry-glitch")).toHaveCount(0);
});
