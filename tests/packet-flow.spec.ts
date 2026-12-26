import { expect, test, type Page } from "@playwright/test";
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

function diagram(page: Page, kind: "memory" | "network") {
  return page.locator(`[data-packet-flow="${kind}"]`);
}

function expectDiagramFits(page: Page, kind: "memory" | "network") {
  return expectSlideFits(diagram(page, kind), "h2,p,svg,dl,.diagram-steps", 1);
}

test.beforeEach(({ page }) => failOnPageError(page));

test("packet diagrams and explanations fit across viewports", async ({ page }) => {
  await page.setViewportSize(RESPONSIVE_VIEWPORTS[0]);
  await openDeck(page, "./#/bottlenecks");
  for (const viewport of RESPONSIVE_VIEWPORTS) {
    await test.step(`${viewport.width}×${viewport.height}`, async () => {
      await setDeckViewport(page, viewport);
      for (const kind of ["memory", "network"] as const) {
        await selectSlide(diagram(page, kind));
        await expectDiagramFits(page, kind);
        const figure = diagram(page, kind);
        await expect(figure.locator(".motion-screen .packet-queue")).toBeHidden();
        await page.keyboard.press("Space");
        await expect(figure.locator(".motion-screen .packet-queue")).toBeVisible();
        await expectDiagramFits(page, kind);
        await page.keyboard.press("p");
        await expect(figure.locator(".motion-screen .packet-queue")).toBeHidden();
      }
      await setDeckViewport(page, { width: viewport.height, height: viewport.width });
      await expectDiagramFits(page, "network");
    });
  }
});

test("packets only move on the active visible slide and queue stages remain reversible", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openDeck(page, "./#/bottlenecks");
  const memory = page.locator('[data-packet-flow="memory"]');
  const network = page.locator('[data-packet-flow="network"]');
  const running = () => countRunningAnimations(memory);
  await expect.poll(running, FAST_POLL).toBe(5);
  expect(await network.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
  await page.keyboard.press("Space");
  await expect(memory.locator(".motion-screen .packet-queued-item").last()).toHaveCSS(
    "opacity",
    "1",
  );
  await expect(memory.locator(".motion-screen .packet-limited .packet-pulse")).toHaveCSS(
    "animation-duration",
    "4s",
  );
  await page.keyboard.press("Escape");
  await expect.poll(running, FAST_POLL).toBe(0);
  await page.keyboard.press("Escape");
  await expect.poll(running, FAST_POLL).toBe(5);
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", { configurable: true, value: true });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect.poll(running, FAST_POLL).toBe(0);
  await page.evaluate(() => {
    Reflect.deleteProperty(document, "hidden");
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect.poll(running, FAST_POLL).toBe(5);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(running, FAST_POLL).toBe(0);
  await expect(memory.locator(".motion-screen .packet-queue")).toBeVisible();
  await page.keyboard.press("p");
  await expect(memory.locator(".motion-screen .packet-queue")).toBeHidden();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await selectSlide(diagram(page, "network"), 0);
  await expect(network.locator(".motion-screen .packet-queue")).toBeVisible();
  await expect.poll(running, FAST_POLL).toBe(0);
});

test("ordinary printing shows labeled static queues without particles", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openDeck(page, "./#/bottlenecks");
  await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
  await page.emulateMedia({ media: "print" });
  await expectDiagramFits(page, "memory");
  await expect(
    page.locator('[data-packet-flow="memory"] .packet-static .packet-queue'),
  ).toBeVisible();
  await page.emulateMedia({ media: "screen" });
  await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
  await expect(
    page.locator('[data-packet-flow="memory"] .motion-screen .packet-queue'),
  ).toBeHidden();
  await expectDiagramFits(page, "memory");
});
