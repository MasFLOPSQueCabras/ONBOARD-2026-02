import { expect, test, type Page } from "@playwright/test";
import {
  EXPECTED_SLIDES,
  FAST_POLL,
  RESPONSIVE_VIEWPORTS,
  countRunningAnimations,
  expectSlideFits,
  exportPdf,
  failOnPageError,
  openDeck,
  selectSlide,
  setDeckViewport,
  waitForPrintReady,
} from "./support/deck";

async function expectFlicker(page: Page, root: string) {
  await expect
    .poll(
      () =>
        page.locator(root).evaluate((element) => {
          const overhead = getComputedStyle(element, "::after");
          const neon = getComputedStyle(element.querySelector(".title-neon-flops")!);
          const index = neon.animationName.split(", ").indexOf("neon-box-flicker");
          return [
            overhead.animationName,
            overhead.animationPlayState,
            overhead.animationDuration,
            neon.animationDuration.split(", ")[index],
            neon.animationPlayState.split(", ")[index],
          ];
        }),
      FAST_POLL,
    )
    .toEqual(["bulb-overhead-flicker", "running", "3.6s", "3.6s", "running"]);
}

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
  await expectFlicker(page, ".reveal-viewport");
  await page.keyboard.press("Escape");
  await expect
    .poll(
      () =>
        page
          .locator(".reveal-viewport")
          .evaluate((el) => getComputedStyle(el, "::after").animationPlayState),
      FAST_POLL,
    )
    .toBe("paused");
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

test("content fits across viewports", async ({ page }) => {
  await page.setViewportSize(RESPONSIVE_VIEWPORTS[0]);
  await openDeck(page);
  for (const viewport of RESPONSIVE_VIEWPORTS) {
    await test.step(`${viewport.width}×${viewport.height}`, async () => {
      await setDeckViewport(page, viewport);
      await selectSlide(page.locator(".slides > section").first());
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
    });
  }
});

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
  await expect
    .poll(() => page.evaluate(() => window.RevealDeck?.getConfig().width), FAST_POLL)
    .toBe(1600);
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
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expectFlicker(page, "#poster-root");
  await page.getByRole("link", { name: "Volver a Slides" }).click();
  await page.waitForFunction(() => window.RevealDeck?.isReady());
});

test("PDF has populated slides, static diagrams, desktop chart labels and contained content", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await openDeck(page, "./?print-pdf");
  await test.step("Page count, labels and layout", async () => {
    await expect(page.locator(".pdf-page").first()).toBeVisible();
    await expect(page.locator(".pdf-page").last()).toBeVisible();
    await expect(page.locator(".pdf-page")).toHaveCount(EXPECTED_SLIDES);
    await expect(page.locator(".section-entry-glitch")).toHaveCount(0);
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
  });
  await test.step("Static architecture stages", async () => {
    const sequence = "[data-compute-transformation]";
    await expect(page.locator(`${sequence} > .motion-screen`)).toBeHidden();
    await expect(page.locator(`${sequence} .compute-print-stage`)).toHaveCount(3);
    for (const stage of ["laptop", "gpu", "node"]) {
      await expect(page.locator(`${sequence} [data-stage="${stage}"] .compute-${stage}`)).toHaveCSS(
        "opacity",
        "1",
      );
      const other = stage === "laptop" ? "node" : "laptop";
      await expect(
        page.locator(`${sequence} [data-stage="${stage}"] .compute-${other}`),
      ).toHaveCount(0);
    }
    await expectSlideFits(
      page.locator("section:has(> .box-border [data-compute-transformation])"),
      "h2,h3,p,svg,.diagram-steps",
      1,
    );
    await expectSlideFits(
      page.locator("section:has(> .box-border [data-connected-cluster])"),
      "h2,h3,p,svg,.diagram-steps",
      1,
    );
  });
  await test.step("Hardware and packet diagrams", async () => {
    for (const capability of await page.locator(".hardware-capability").all()) {
      await expect(capability).toBeVisible();
    }
    for (const kind of ["memory", "network"] as const) {
      const figure = page.locator(`[data-packet-flow="${kind}"]`);
      await expectSlideFits(figure, "h2,p,svg,dl,.diagram-steps", 1);
      await expect(figure.locator(".packet-static .packet-queue")).toBeVisible();
      await expect(figure.locator(".packet-pulse").first()).toBeHidden();
    }
  });
  await test.step("Populated pages and printed systolic stages", async () => {
    const emptyPages = await page
      .locator(".pdf-page")
      .evaluateAll((pages) => pages.filter((page) => !page.textContent?.trim()).length);
    expect(emptyPages).toBe(0);
    await page.emulateMedia({ media: "print" });
    await waitForPrintReady(page);
    const systolicSlide = page.locator("section.systolic-slide");
    for (let stage = 0; stage < 3; stage++) {
      await expect(systolicSlide.locator(`.systolic-stage-${stage}`)).toBeVisible();
    }
    await expect(systolicSlide.locator(".systolic-result").first()).toBeVisible();
    await exportPdf(page, browserName, EXPECTED_SLIDES);
  });
});
