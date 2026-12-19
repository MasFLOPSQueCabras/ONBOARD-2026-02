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
} from "./support/deck";

test.beforeEach(({ page }) => failOnPageError(page));

test("keyboard navigation, overview and returning from the poster", async ({ page }) => {
  await openDeck(page);
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => page.evaluate(() => window.RevealDeck?.getIndices().h)).toBe(1);
  await page.keyboard.press("Escape");
  await expect(page.locator(".reveal")).toHaveClass(/overview/);
  await page.keyboard.press("Escape");
  await expect(page.locator(".reveal")).not.toHaveClass(/overview/);
  await selectSlide(page.locator(".slides section button").first());
  await page.getByRole("button", { name: "Ver Cartel / Imprimir" }).click();
  await expect(page.locator(".poster-preview")).toBeVisible();
  await expect.poll(() => page.evaluate(() => !!window.RevealDeck)).toBe(false);
  await page.getByRole("button", { name: "Volver a Slides" }).click();
  await page.waitForFunction(() => window.RevealDeck?.isReady());
  await expect(page.locator("#connect")).toHaveClass(/present/);
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator("#navigation")).toHaveClass(/present/);
});

test("returning to the title slide in overview keeps it visible", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openDeck(page);
  await page.keyboard.press("Escape");
  await expect(page.locator(".reveal")).toHaveClass(/overview/);
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator("#title")).toHaveClass(/present/);
  for (const selector of [
    "#title .title-word-mas",
    "#title .title-neon-flops",
    "#title .title-word-cabras",
    "#title .title-goat",
  ]) {
    await expect(page.locator(selector)).toHaveCSS("opacity", "1");
  }
  await page.keyboard.press("Escape");
  await expect(page.locator(".reveal")).not.toHaveClass(/overview/);
  for (const selector of [
    "#title .title-word-mas",
    "#title .title-neon-flops",
    "#title .title-word-cabras",
    "#title .title-goat",
  ]) {
    await expect(page.locator(selector)).toHaveCSS("opacity", "1");
  }
});

test("opening order and navigation guide match the keyboard behavior", async ({ page }) => {
  await openDeck(page);
  await expect(page.locator(".slides > section").nth(0)).toHaveAttribute("id", "title");
  await expect(page.locator(".slides > section").nth(1)).toHaveAttribute("id", "navigation");
  await expect(page.locator(".slides > section").nth(2)).toHaveAttribute("id", "connect");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#navigation")).toHaveClass(/present/);
  await expect(page.locator("#navigation")).toContainText("↑ / ↓");
  await expect(page.locator("#navigation")).toContainText("← / →");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#connect")).toHaveClass(/present/);
  await expect(page.locator("#connect svg title")).toHaveText(
    "Código QR para ver la presentación de Más FLOPS que Cabras",
  );
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#what-is-hpc")).toHaveClass(/present/);
  await page.keyboard.press("ArrowDown");
  await expect.poll(() => page.evaluate(() => window.RevealDeck?.getIndices().f)).toBe(0);
  await expect.poll(() => page.evaluate(() => window.RevealDeck?.getIndices().v)).toBe(0);
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await expect.poll(() => page.evaluate(() => window.RevealDeck?.getIndices().v)).toBe(1);
  await page.keyboard.press("ArrowUp");
  await expect.poll(() => page.evaluate(() => window.RevealDeck?.getIndices().v)).toBe(0);
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#hpc-magnitude")).toHaveClass(/present/);
});

for (const viewport of RESPONSIVE_VIEWPORTS) {
  test(`content fits at ${viewport.width}×${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await openDeck(page);
    await expectSlideFits(page.locator(".slides > section").first());
    for (const selector of ["#navigation", "#connect"]) {
      await selectSlide(page.locator(selector).first());
      await expectSlideFits(page.locator(selector));
    }
    for (const selector of [
      "[data-hardware-cards]",
      "[data-rubin-dsx]",
      "[data-dsx-pod-specs]",
      '[data-chart="bandwidth"]',
      '[data-chart="power"]',
    ]) {
      await selectSlide(page.locator(selector).first());
      await expectSlideFits(page.locator(selector).first());
    }
    await selectSlide(
      page.locator('[aria-label="Gráfica de Jerarquía de Latencias de Memoria"]').first(),
    );
    await expectSlideFits(
      page.locator('[aria-label="Gráfica de Jerarquía de Latencias de Memoria"]'),
    );
    const expectedWidth = viewport.height > viewport.width || viewport.width < 768 ? 440 : 1600;
    await expect
      .poll(() => page.evaluate(() => window.RevealDeck?.getConfig().width))
      .toBe(expectedWidth);
  });
}

test("tablet rotation updates canvas, typography and chart labels together", async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 1180 });
  await openDeck(page);
  await selectSlide(
    page.locator('[aria-label="Gráfica de Jerarquía de Latencias de Memoria"]').first(),
  );
  const chart = page.locator('[aria-label="Gráfica de Jerarquía de Latencias de Memoria"]');
  await expect(chart).toContainText("01 L1 Cache");
  await expect(page.locator("section.present .inky-title").last()).toHaveCSS("font-size", "26px");
  await page.setViewportSize({ width: 1180, height: 820 });
  await expect.poll(() => page.evaluate(() => window.RevealDeck?.getConfig().width)).toBe(1600);
  await expect(chart).toContainText("01 // L1 D-Cache");
  await expect(page.locator("section.present .inky-title").last()).toHaveCSS("font-size", "64px");
  await page.setViewportSize({ width: 820, height: 1180 });
  await expect(chart).toContainText("01 L1 Cache");
});

test("reduced motion stops decorative animations in the deck and posters", async ({ page }) => {
  for (const url of ["./", "./?poster", "./#poster", "posters/", "posters/?layout=landscape"]) {
    await page.goto(url);
    await expect(page.locator("h1").first()).toBeVisible();
    await expect.poll(() => countRunningAnimations(page)).toBe(0);
    await expect(page.locator(".title-neon-flops").first()).toHaveCSS("opacity", "1");
  }
});

test("both poster orientations print and remain navigable", async ({ page, browserName }) => {
  await page.goto("posters/");
  await page.evaluate(() => document.fonts.ready);
  for (const layout of ["portrait", "landscape"] as const) {
    await page
      .getByRole("button", {
        name: layout === "portrait" ? "Vertical (Portrait)" : "Horizontal (Landscape)",
      })
      .click();
    await expect(page.locator("#poster-root svg")).toBeVisible();
    await exportPdf(page, browserName, 1);
  }
  await page.getByRole("link", { name: "Volver a Slides" }).click();
  await page.waitForFunction(() => window.RevealDeck?.isReady());
});

test("PDF has populated slides, desktop chart labels and contained content", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await openDeck(page, "./?print-pdf");
  await expect(page.locator(".pdf-page").first()).toBeVisible();
  await expect(page.locator(".pdf-page")).toHaveCount(EXPECTED_SLIDES);
  await expect(
    page.locator('[aria-label="Gráfica de Jerarquía de Latencias de Memoria"]'),
  ).toContainText("01 // L1 D-Cache");
  for (const selector of [
    "[data-hardware-cards]",
    "[data-rubin-dsx]",
    "[data-dsx-pod-specs]",
    '[data-chart="bandwidth"]',
    '[data-chart="power"]',
  ]) {
    await expectSlideFits(page.locator(selector).first());
  }
  const emptyPages = await page
    .locator(".pdf-page")
    .evaluateAll((pages) => pages.filter((page) => !page.textContent?.trim()).length);
  expect(emptyPages).toBe(0);
  await exportPdf(page, browserName, await page.locator(".pdf-page").count());
});
