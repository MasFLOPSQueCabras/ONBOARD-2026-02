import { expect, test } from "@playwright/test";
import {
  EXPECTED_SLIDES,
  RESPONSIVE_VIEWPORTS,
  expectSlideFits,
  exportPdf,
  failOnPageError,
  openDeck,
  selectSlide,
  waitForPrintReady,
} from "./support/deck";

test.beforeEach(({ page }) => failOnPageError(page));

for (const viewport of RESPONSIVE_VIEWPORTS) {
  test(`hardware cards reveal and reverse ${viewport.width}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await openDeck(page);
    for (const cards of await page.locator("[data-hardware-cards]").all()) {
      await selectSlide(cards);
      async function expectCapabilities(lastVisible: number) {
        for (let i = 0; i < 4; i++) {
          await expect(cards.locator("h3").nth(i)).toBeVisible();
          await expect(cards.locator("a").nth(i)).toBeVisible();
          await expect(cards.locator(".hardware-capability").nth(i)).toBeVisible({
            visible: i <= lastVisible,
          });
        }
      }
      await expectCapabilities(0);
      for (const step of [1, 2, 3]) {
        await page.keyboard.press("Space");
        await expectCapabilities(step);
      }
      for (const step of [2, 1, 0]) {
        await page.keyboard.press("p");
        await expectCapabilities(step);
      }
      await expectSlideFits(cards, "[data-hardware-cards]", 1);
    }
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.keyboard.press("Space");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator("section.present .hardware-capability.visible").last()).toHaveCSS(
      "opacity",
      "1",
    );
  });
}

test("hardware print reveals all cards without fragment pages", async ({ page, browserName }) => {
  await openDeck(page, "./?print-pdf");
  await expect(page.locator(".pdf-page")).toHaveCount(EXPECTED_SLIDES);
  for (const capability of await page.locator(".hardware-capability").all()) {
    await expect(capability).toBeVisible();
  }
  await page.emulateMedia({ media: "print" });
  await waitForPrintReady(page);
  await exportPdf(page, browserName);
});
