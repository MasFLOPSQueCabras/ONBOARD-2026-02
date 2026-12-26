import { expect, test } from "@playwright/test";
import {
  RESPONSIVE_VIEWPORTS,
  expectSlideFits,
  failOnPageError,
  openDeck,
  selectSlide,
  setDeckViewport,
} from "./support/deck";

test.beforeEach(({ page }) => failOnPageError(page));

test("hardware cards reveal and reverse across viewports", async ({ page }) => {
  await page.setViewportSize(RESPONSIVE_VIEWPORTS[0]);
  await openDeck(page);
  for (const viewport of RESPONSIVE_VIEWPORTS) {
    await test.step(`${viewport.width}×${viewport.height}`, async () => {
      await setDeckViewport(page, viewport);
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
    });
  }
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.keyboard.press("Space");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("section.present .hardware-capability.visible").last()).toHaveCSS(
    "opacity",
    "1",
  );
});
