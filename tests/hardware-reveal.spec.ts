import { test, expect } from "@playwright/test";
import type {} from "../src/components/RevealDeck";
for (const viewport of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
  { width: 844, height: 390 },
  { width: 820, height: 1180 },
]) {
  test(`hardware cards reveal and reverse ${viewport.width}`, async ({ page }, info) => {
    page.on("pageerror", (e) => {
      throw e;
    });
    await page.setViewportSize(viewport);
    await page.goto("./");
    await page.waitForFunction(() => window.RevealDeck?.isReady());
    await page.evaluate(() => document.fonts.ready);
    for (const cards of await page.locator("[data-hardware-cards]").all()) {
      await cards.evaluate((el) => {
        const slide = el.closest("section");
        const deck = window.RevealDeck;
        if (!slide || !deck) throw new Error("Missing slide");
        const { h, v } = deck.getIndices(slide);
        deck.slide(h, v, -1);
      });
      for (const step of [0, 1, 2, 3, 2, 1, 0]) {
        if (step === 0 && (await cards.locator(".fragment.visible").count()) === 0) {
        } else if ((await cards.locator(".fragment.visible").count()) < step)
          await page.keyboard.press("Space");
        else await page.keyboard.press("p");
        for (let i = 0; i < 4; i++) {
          await expect(cards.locator("h3").nth(i)).toBeVisible();
          await expect(cards.locator("a").nth(i)).toBeVisible();
          if (i <= step) await expect(cards.locator(".hardware-capability").nth(i)).toBeVisible();
          else await expect(cards.locator(".hardware-capability").nth(i)).toBeHidden();
        }
      }
      expect(
        await cards.evaluate((el) => {
          const b = el.closest("section")!.getBoundingClientRect();
          const r = el.getBoundingClientRect();
          return r.bottom <= b.bottom + 1 && r.right <= b.right + 1;
        }),
      ).toBe(true);
    }
    await page.screenshot({ path: info.outputPath("initial.png") });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.keyboard.press("Space");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator("section.present .hardware-capability.visible").last()).toHaveCSS(
      "opacity",
      "1",
    );
  });
}
test("hardware print reveals all cards without fragment pages", async ({ page }, info) => {
  await page.goto("./?print-pdf");
  await expect(page.locator(".pdf-page")).toHaveCount(103);
  for (const capability of await page.locator(".hardware-capability").all())
    await expect(capability).toBeVisible();
  await page.emulateMedia({ media: "print" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
  });
  await page.pdf({
    path: info.outputPath("hardware.pdf"),
    printBackground: true,
    preferCSSPageSize: true,
  });
});
