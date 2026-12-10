import { expect, test } from "@playwright/test";
import { openDeck, EXPECTED_SLIDES } from "./support/deck";

const viewports = [
  { width: 320, height: 568 },
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 844, height: 390 },
];

for (const viewport of viewports) {
  test(`all slides and fragments fit on a ${viewport.width}×${viewport.height} phone`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await openDeck(page);
    expect(await page.evaluate(() => window.RevealDeck!.getSlides().length)).toBe(EXPECTED_SLIDES);
    const issues = await page.evaluate(async () => {
      const deck = window.RevealDeck!;
      const issues: { h: number; v: number; step: number; text: string; problem: string }[] = [];
      for (const slide of deck.getSlides()) {
        const { h, v } = deck.getIndices(slide);
        const steps = new Set([-1]);
        for (const fragment of slide.querySelectorAll<HTMLElement>(
          ".fragment[data-fragment-index]",
        )) {
          steps.add(Number(fragment.dataset.fragmentIndex));
        }
        for (const step of [...steps].sort((a, b) => a - b)) {
          deck.slide(h, v, step);
          await new Promise(requestAnimationFrame);
          const box = slide.getBoundingClientRect();
          for (const element of slide.querySelectorAll(
            "h1,h2,h3,h4,p,li,pre,code,figcaption,article,svg,button,.inky-header",
          )) {
            if (
              !element.getClientRects().length ||
              getComputedStyle(element).visibility === "hidden"
            )
              continue;
            const rect = element.getBoundingClientRect();
            const text = element.textContent?.trim().slice(0, 100) ?? element.tagName;
            if (
              rect.left < box.left - 2 ||
              rect.right > box.right + 2 ||
              rect.top < box.top - 2 ||
              rect.bottom > box.bottom + 2
            ) {
              issues.push({ h, v, step, text, problem: "outside slide" });
            }
            if (
              ["PRE", "CODE"].includes(element.tagName) &&
              (element.scrollWidth > element.clientWidth + 2 ||
                element.scrollHeight > element.clientHeight + 2)
            ) {
              issues.push({ h, v, step, text, problem: "clipped code" });
            }
          }
        }
      }
      return issues;
    });
    expect(issues).toEqual([]);
    for (const control of await page.locator(".controls button.enabled").all()) {
      const box = await control.boundingBox();
      expect(box?.width).toBeGreaterThanOrEqual(44);
      expect(box?.height).toBeGreaterThanOrEqual(44);
    }
  });

  test(`posters stay readable without horizontal scrolling at ${viewport.width}×${viewport.height}`, async ({
    page,
  }, info) => {
    await page.setViewportSize(viewport);
    for (const [name, path] of [
      ["preview", "./?poster"],
      ["portrait", "posters/"],
      ["landscape", "posters/?layout=landscape"],
    ] as const) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('[data-offline-state="ready"]')).toBeVisible();
      const overflow = await page.evaluate(() => {
        const selectors = "h1,p,a,button,svg,header,main,h1 span";
        return [...document.querySelectorAll(selectors)].flatMap((element) => {
          const box = element.getBoundingClientRect();
          return box.left < -1 || box.right > innerWidth + 1 ? [element.textContent?.trim()] : [];
        });
      });
      expect(overflow).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
      // The status belongs to the toolbar, so it cannot cover the QR when scrolling.
      expect(
        await page
          .locator("[data-offline-state]")
          .evaluate((element) => getComputedStyle(element).position),
      ).toBe("static");
      await page.screenshot({ path: info.outputPath(`${name}.png`), fullPage: true });
    }
  });
}
