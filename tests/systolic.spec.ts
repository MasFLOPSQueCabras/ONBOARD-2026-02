import { expect, test } from "@playwright/test";
import {
  FAST_POLL,
  RESPONSIVE_VIEWPORTS,
  countRunningAnimations,
  expectSlideFits,
  failOnPageError,
  openDeck,
  selectSlide,
  setDeckViewport,
} from "./support/deck";

test.beforeEach(({ page }) => failOnPageError(page));

test("systolic stages fit and reverse across viewports", async ({ page }) => {
  await page.setViewportSize(RESPONSIVE_VIEWPORTS[0]);
  await openDeck(page);
  const slide = page.locator("section.systolic-slide");
  const figure = page.locator(".systolic-array");
  for (const viewport of RESPONSIVE_VIEWPORTS) {
    await test.step(`${viewport.width}×${viewport.height}`, async () => {
      await setDeckViewport(page, viewport);
      await selectSlide(slide);
      for (let stage = 0; stage < 3; stage++) {
        if (stage) await page.keyboard.press("Space");
        await expect(figure.locator(`.systolic-stage-${stage}`)).toBeVisible();
        await expectSlideFits(slide, "p,svg,figcaption", 1);
      }
      await page.keyboard.press("p");
      await expect(figure.locator(".systolic-stage-1")).toBeVisible();
      await page.keyboard.press("p");
      await expect(figure.locator(".systolic-stage-0")).toBeVisible();
    });
  }
  await page.keyboard.press("Space");
  await expect(figure.locator(".systolic-stage-1")).toBeVisible();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect.poll(() => countRunningAnimations(figure), FAST_POLL).toBe(9);
  await page.keyboard.press("Escape");
  await expect.poll(() => countRunningAnimations(figure), FAST_POLL).toBe(0);
  await page.keyboard.press("Escape");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect
    .poll(() => figure.evaluate((el) => el.getAnimations({ subtree: true }).length), FAST_POLL)
    .toBe(0);
  await page.keyboard.press("p");
  await expect(figure.locator(".systolic-stage-0")).toBeVisible();
});
