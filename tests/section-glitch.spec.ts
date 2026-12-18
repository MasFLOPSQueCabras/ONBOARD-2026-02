import { test, expect } from "@playwright/test";
import { openDeck, EXPECTED_SLIDES } from "./support/deck";
test("section glitch fires once per section entry and not on fragments or overview", async ({
  page,
}, info) => {
  page.on("pageerror", (e) => {
    throw e;
  });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openDeck(page);
  await page.evaluate(() => {
    document.documentElement.dataset.glitchCount = "0";
    document.addEventListener("animationstart", (e) => {
      if (e.animationName === "mfqc-section-glitch")
        document.documentElement.dataset.glitchCount = String(
          Number(document.documentElement.dataset.glitchCount) + 1,
        );
    });
    window.RevealDeck?.slide(
      window.RevealDeck.getIndices(document.getElementById("what-is-hpc")!).h,
      0,
      -1,
    );
  });
  const count = () => page.evaluate(() => Number(document.documentElement.dataset.glitchCount));
  await expect.poll(count).toBe(1);
  await expect(page.locator(".section-entry-glitch")).toHaveCount(0);
  await page.keyboard.press("Space");
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");
  await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
  await page.evaluate(() =>
    window.RevealDeck?.slide(
      window.RevealDeck.getIndices(document.getElementById("what-is-hpc")!).h,
      1,
    ),
  );
  expect(await count()).toBe(1);
  await page.evaluate(() =>
    window.RevealDeck?.slide(
      window.RevealDeck.getIndices(document.getElementById("hpc-magnitude")!).h,
      0,
    ),
  );
  await expect.poll(count).toBe(2);
  await expect(page.locator(".section-entry-glitch")).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".reveal")).toHaveAttribute("data-motion", "static");
  await page.evaluate(() =>
    window.RevealDeck?.slide(
      window.RevealDeck.getIndices(document.getElementById("architecture")!).h,
      0,
    ),
  );
  await expect(page.locator(".section-entry-glitch")).toHaveCount(0);
  expect(await count()).toBe(2);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(".reveal")).toHaveAttribute("data-motion", "enabled");
  expect(await count()).toBe(2);
  // Freeze one 120ms entry for a review screenshot, then restore normal playback.
  await page.evaluate(() => {
    document.addEventListener("animationstart", function capture(e) {
      if (e.animationName !== "mfqc-section-glitch") return;
      const a = (e.target as HTMLElement)
        .getAnimations()
        .find((a) => a instanceof CSSAnimation && a.animationName === "mfqc-section-glitch");
      if (a) {
        a.pause();
        a.currentTime = 40;
      }
      document.removeEventListener("animationstart", capture);
    });
    window.RevealDeck?.slide(
      window.RevealDeck.getIndices(document.getElementById("bottlenecks")!).h,
      0,
    );
  });
  await expect.poll(count).toBe(3);
  await expect(page.locator(".section-entry-glitch")).toHaveCSS("animation-duration", "0.12s");
  await page.screenshot({ path: info.outputPath("glitch.png") });
  await page.evaluate(() =>
    document.getAnimations().forEach((a) => {
      if (a.playState === "paused") a.play();
    }),
  );
  await expect(page.locator(".section-entry-glitch")).toHaveCount(0);
});
test("direct entry and print suppress decorative motion as requested", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openDeck(page, "./#/bottlenecks");
  await expect(page.locator(".section-entry-glitch")).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(".reveal")).toHaveAttribute("data-motion", "enabled");
  await expect(page.locator(".section-entry-glitch")).toHaveCount(0);
  await page.goto("./?print-pdf");
  await expect(page.locator(".pdf-page")).toHaveCount(EXPECTED_SLIDES);
  await expect(page.locator(".section-entry-glitch")).toHaveCount(0);
});
