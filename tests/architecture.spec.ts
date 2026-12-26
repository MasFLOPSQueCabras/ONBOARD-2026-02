import { expect, test, type Page } from "@playwright/test";
import {
  FAST_POLL,
  RESPONSIVE_VIEWPORTS,
  countRunningAnimations,
  expectSlideFits,
  exportPdf,
  failOnPageError,
  openDeck,
  setDeckViewport,
  slideToId,
  waitForPrintReady,
} from "./support/deck";

const sequence = "[data-compute-transformation]";
async function expectStage(page: Page, stage: "laptop" | "gpu" | "node") {
  await expect(
    page.locator(`${sequence} .motion-screen [data-stage-copy="${stage}"]`),
  ).toBeVisible();
  await expect(page.locator(`${sequence} .motion-screen .compute-${stage}`)).toHaveCSS(
    "opacity",
    "1",
  );
}
function expectArchitectureFits(page: Page, selector = "section.present:not(.stack)") {
  return expectSlideFits(page.locator(selector), "h2,h3,p,svg,.diagram-steps", 1);
}

test.beforeEach(({ page }) => failOnPageError(page));

test("architecture fragments advance and reverse; the same node continues into the cluster", async ({
  page,
}) => {
  await openDeck(page, "./#/what-is-hpc");
  await expectStage(page, "laptop");
  await page.keyboard.press("Space");
  await expectStage(page, "gpu");
  expect(await countRunningAnimations(page)).toBe(0);
  await expect(page.locator(`${sequence} .motion-screen .compute-unit`).last()).toHaveCSS(
    "opacity",
    "1",
  );
  await expect(page.locator(`${sequence} .motion-screen .compute-unit`).last()).toHaveCSS(
    "transform",
    "matrix(1, 0, 0, 1, 78, 78)",
  );
  await page.keyboard.press("Space");
  await expectStage(page, "node");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect
    .poll(() => page.evaluate(() => window.RevealDeck?.getConfig().autoAnimate), FAST_POLL)
    .toBe(true);
  await page.keyboard.press("Space");
  await expect(page.locator("[data-connected-cluster]")).toBeVisible();
  await expect(
    page.locator("section.present:not(.stack) [data-id='architecture-node']"),
  ).toHaveAttribute("data-auto-animate-target");
  await page.keyboard.press("Escape");
  await expect(page.locator(".reveal")).toHaveAttribute("data-motion-paused", "true");
  await page.keyboard.press("Escape");
  await expect(page.locator(".reveal")).toHaveAttribute("data-motion-paused", "false");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect
    .poll(() => page.evaluate(() => window.RevealDeck?.getConfig().autoAnimate), FAST_POLL)
    .toBe(false);
  await page.keyboard.press("p");
  await expectStage(page, "node");
  await page.keyboard.press("p");
  await expectStage(page, "gpu");
  await page.keyboard.press("p");
  await expectStage(page, "laptop");
});

test("architecture fits and preserves its stage during resize across viewports", async ({
  page,
}) => {
  await page.setViewportSize(RESPONSIVE_VIEWPORTS[0]);
  await openDeck(page, "./#/what-is-hpc");
  for (const viewport of RESPONSIVE_VIEWPORTS) {
    await test.step(`${viewport.width}×${viewport.height}`, async () => {
      await setDeckViewport(page, viewport);
      await slideToId(page, "what-is-hpc", 0, -1);
      for (const stage of ["laptop", "gpu", "node"] as const) {
        await expectStage(page, stage);
        await expectArchitectureFits(page);
        await page.keyboard.press("Space");
      }
      await expect(page.locator("[data-connected-cluster]")).toBeVisible();
      await expectArchitectureFits(page);
      await page.keyboard.press("p");
      await setDeckViewport(page, { width: viewport.height, height: viewport.width });
      await expectStage(page, "node");
      await expectArchitectureFits(page);
    });
  }
});

test("normal print shows the complete static sequence and restores the current step", async ({
  page,
  browserName,
}) => {
  await openDeck(page, "./#/what-is-hpc");
  for (const step of [-1, 0]) {
    await slideToId(page, "what-is-hpc", 0, step);
    await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
    await page.emulateMedia({ media: "print" });
    await expect(page.locator(`${sequence} > .motion-screen`)).toBeHidden();
    await expect(page.locator(`${sequence} .compute-print-sequence`)).toBeVisible();
    await expectArchitectureFits(page, "section:has(> .box-border [data-compute-transformation])");
    await waitForPrintReady(page);
    if (step === 0) {
      await exportPdf(
        page,
        browserName,
        await page.evaluate(() => window.RevealDeck?.getSlides().length),
      );
    }
    await page.emulateMedia({ media: "screen" });
    await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
    await expectStage(page, step === -1 ? "laptop" : "gpu");
  }
});

test("diagram motion does not change the rasterization of the text below it", async ({ page }) => {
  await page.setViewportSize({ width: 878, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openDeck(page, "./#/what-is-hpc");
  for (const step of [0, 1, 0]) {
    await page.evaluate(async (step) => {
      const scene = document.querySelector(".compute-focus");
      scene?.getBoundingClientRect();
      const target = document.getElementById("what-is-hpc");
      if (!target || !window.RevealDeck) throw new Error("Missing slide #what-is-hpc");
      window.RevealDeck.slide(window.RevealDeck.getIndices(target).h, 0, step);
      scene?.getBoundingClientRect();
      let animations = scene?.getAnimations({ subtree: true }) ?? [];
      if (!animations.length) {
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        animations = scene?.getAnimations({ subtree: true }) ?? [];
      }
      if (!animations.length) throw new Error("Expected a running diagram transition");
      for (const animation of animations) {
        animation.pause();
        animation.currentTime = 150;
      }
    }, step);
    const explanation = await page.locator(".compute-explanation").boundingBox();
    if (!explanation) throw new Error("Missing diagram text");
    const clip = {
      x: Math.floor(explanation.x),
      y: Math.floor(explanation.y),
      width: Math.ceil(explanation.width),
      height: Math.ceil(explanation.height),
    };
    const during = await page.screenshot({ clip });
    await page.evaluate(() => {
      document
        .querySelector(".compute-focus")
        ?.getAnimations({ subtree: true })
        .forEach((animation) => animation.finish());
    });
    const after = await page.screenshot({ clip });
    expect(during.equals(after)).toBe(true);
  }
});
