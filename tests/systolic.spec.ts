import { expect, test } from "@playwright/test";
import {
  EXPECTED_SLIDES,
  RESPONSIVE_VIEWPORTS,
  countRunningAnimations,
  expectSlideFits,
  exportPdf,
  failOnPageError,
  openDeck,
  selectSlide,
  waitForPrintReady,
} from "./support/deck";

test.beforeEach(({ page }) => failOnPageError(page));

for (const viewport of RESPONSIVE_VIEWPORTS) {
  test(`systolic stages fit and reverse at ${viewport.width}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await openDeck(page);
    const slide = page.locator("section.systolic-slide");
    await selectSlide(slide);
    const figure = page.locator(".systolic-array");
    for (let stage = 0; stage < 3; stage++) {
      if (stage) await page.keyboard.press("Space");
      await expect(figure.locator(`.systolic-stage-${stage}`)).toBeVisible();
      await expectSlideFits(slide, "p,svg,figcaption", 1);
    }
    await page.keyboard.press("p");
    await expect(figure.locator(".systolic-stage-1")).toBeVisible();
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect.poll(() => countRunningAnimations(figure)).toBe(9);
    await page.keyboard.press("Escape");
    await expect.poll(() => countRunningAnimations(figure)).toBe(0);
    await page.keyboard.press("Escape");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect
      .poll(() => figure.evaluate((el) => el.getAnimations({ subtree: true }).length))
      .toBe(0);
    await page.keyboard.press("p");
    await expect(figure.locator(".systolic-stage-0")).toBeVisible();
  });
}

test("systolic static PDF contains all three explanations", async ({ page, browserName }) => {
  await openDeck(page, "./?print-pdf");
  await expect(page.locator(".pdf-page")).toHaveCount(EXPECTED_SLIDES);
  await page.emulateMedia({ media: "print" });
  await waitForPrintReady(page);
  const slide = page.locator("section.systolic-slide");
  for (let stage = 0; stage < 3; stage++) {
    await expect(slide.locator(`.systolic-stage-${stage}`)).toBeVisible();
  }
  await expect(slide.locator(".systolic-result").first()).toBeVisible();
  await exportPdf(page, browserName);
});
