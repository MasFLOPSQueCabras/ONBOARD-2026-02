import { expect, type Page } from "@playwright/test";
import { openDeck, EXPECTED_SLIDES } from "./support/deck";
import { test } from "./support/release";

async function cachedUrls(page: Page) {
  return page.evaluate(async () => {
    const keys = await caches.keys();
    const requests = await Promise.all(keys.map(async (key) => (await caches.open(key)).keys()));
    return requests.flat().map((request) => request.url);
  });
}

async function attemptFailedUpdate(page: Page) {
  await page.evaluate(async () => {
    const registration = (await navigator.serviceWorker.getRegistration())!;
    const failed = new Promise<void>((resolve) => {
      registration.addEventListener(
        "updatefound",
        () => {
          const worker = registration.installing!;
          worker.addEventListener("statechange", () => {
            if (worker.state === "redundant") resolve();
          });
        },
        { once: true },
      );
    });
    await registration.update();
    await failed;
  });
}

async function readyOffline(page: Page) {
  await expect(page.locator('[data-offline-state="ready"]')).toBeVisible();
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
}

test("a first-slide visit saves every slide, font and both poster views for reopening offline", async ({
  page,
  context,
  release,
}, info) => {
  const errors: string[] = [];
  const requests: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  context.on("request", (request) => {
    requests.push(request.url());
  });
  await openDeck(page, release.url);
  await readyOffline(page);
  expect(await page.evaluate(() => window.RevealDeck?.getIndices().h)).toBe(0);
  await context.setOffline(true);
  await page.reload();
  await page.waitForFunction(() => window.RevealDeck?.isReady());
  expect(await page.evaluate(() => window.RevealDeck!.getSlides().length)).toBe(EXPECTED_SLIDES);
  const fonts = (await cachedUrls(page))
    .map((url) => new URL(url).pathname)
    .filter((path) => /\.woff2?$/.test(path));
  expect(fonts).toHaveLength(6);
  expect(fonts.every((path) => path.endsWith(".woff2"))).toBe(true);
  for (let index = 0; index < EXPECTED_SLIDES; index++) {
    await page.evaluate((index) => {
      const deck = window.RevealDeck!;
      const slide = deck.getSlides()[index]!;
      const { h, v } = deck.getIndices(slide);
      deck.slide(h, v, -1);
    }, index);
    const slide = page.locator("section.present:not(.stack)");
    await expect(slide).toBeVisible();
    expect((await slide.innerText()).trim()).not.toBe("");
    for (const img of await slide.locator("img").all()) {
      await expect
        .poll(() => img.evaluate((image) => (image as HTMLImageElement).naturalWidth))
        .toBeGreaterThan(0);
    }
  }
  await page.close();
  const reopened = await context.newPage();
  reopened.on("pageerror", (error) => errors.push(error.message));
  for (const path of ["posters/", "posters/?layout=landscape", "?poster", "#poster"]) {
    await reopened.goto(release.url + path);
    await expect(reopened.locator("h1").first()).toBeVisible();
    await expect(reopened.locator("svg").first()).toBeVisible();
    await reopened.evaluate(() => document.fonts.ready);
    if (path.startsWith("posters/")) {
      const pdf = await reopened.pdf({
        path: info.outputPath(
          `${path.includes("landscape") ? "landscape" : "portrait"}-offline.pdf`,
        ),
        preferCSSPageSize: true,
        printBackground: true,
      });
      expect(pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length).toBe(1);
    }
  }
  await reopened.goto(release.url + "?print-pdf");
  await expect(reopened.locator(".pdf-page")).toHaveCount(EXPECTED_SLIDES);
  await reopened.evaluate(() => document.fonts.ready);
  for (const font of [
    '400 16px "JetBrains Mono"',
    '700 16px "JetBrains Mono"',
    '800 16px "JetBrains Mono"',
    '400 16px "Space Grotesk"',
    '700 16px "Space Grotesk"',
    "800 16px Syne",
  ]) {
    const loaded = await reopened.evaluate(async (font) => {
      const faces = await document.fonts.load(font, "áéíóúñ¿¡");
      return faces.map((face) => face.status);
    }, font);
    expect(loaded, font).toEqual(["loaded"]);
  }
  for (const chart of await reopened.locator("[data-chart] svg").all()) {
    expect(await chart.evaluate((svg) => svg.getBoundingClientRect().width)).toBeGreaterThan(0);
    expect(await chart.innerHTML()).not.toMatch(/NaN|Infinity/);
  }
  await reopened.pdf({
    path: info.outputPath("deck-offline.pdf"),
    preferCSSPageSize: true,
    printBackground: true,
  });
  expect(errors).toEqual([]);
  expect(
    requests.filter(
      (url) => !url.startsWith(release.url) || new URL(url).pathname.endsWith(".woff"),
    ),
  ).toEqual([]);
});

test("poster-first visits also save the deck", async ({ page, context, release }) => {
  await page.goto(release.url + "posters/?layout=landscape");
  await readyOffline(page);
  await context.setOffline(true);
  await page.goto(release.url + "#/navigation");
  await expect(page.locator("#navigation")).toHaveClass(/present/);
});

test("interrupted caching never reports ready and retries after reconnecting", async ({
  page,
  context,
  release,
}) => {
  release.unavailableFileSuffix = ".woff2";
  await page.goto(release.url);
  await expect(page.locator('[data-offline-state="error"]')).toBeVisible();
  await expect(page.locator('[data-offline-state="ready"]')).toHaveCount(0);
  await context.setOffline(true);
  delete release.unavailableFileSuffix;
  await context.setOffline(false);
  await readyOffline(page);
});

test("unavailable service worker storage leaves the presentation usable", async ({
  page,
  release,
}) => {
  await page.addInitScript(() => {
    navigator.serviceWorker.register = async () => {
      throw new DOMException("Storage unavailable", "SecurityError");
    };
  });
  await page.goto(release.url);
  await expect(page.locator('[data-offline-state="error"]')).toBeVisible();
  await page.waitForFunction(() => window.RevealDeck?.isReady());
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#connect")).toHaveClass(/present/);
});

test("a failed update preserves the cached release", async ({ page, context, release }) => {
  await page.goto(release.url);
  await readyOffline(page);
  release.version = 2;
  release.unavailableFileSuffix = "index.html";
  await attemptFailedUpdate(page);
  await expect(page.locator('[data-offline-state="ready"]')).toBeVisible();
  await expect(page.locator('[data-offline-state="update-ready"]')).toHaveCount(0);
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('meta[name="test-release"]')).toHaveAttribute("content", "1");
  await page.waitForFunction(() => window.RevealDeck?.isReady());
});

test("a prepared update activates on browser Reload, preserves position and leaves other tabs running", async ({
  page,
  context,
  release,
}) => {
  await page.goto(release.url + "#/navigation");
  await readyOffline(page);
  const other = await context.newPage();
  await other.goto(release.url + "posters/");
  await readyOffline(other);
  let otherLoads = 0;
  other.on("load", () => otherLoads++);
  release.version = 2;
  await page.evaluate(async () => (await navigator.serviceWorker.getRegistration())!.update());
  await expect(page.locator('[data-offline-state="update-ready"]')).toBeVisible();
  await expect(page.locator('meta[name="test-release"]')).toHaveAttribute("content", "1");
  let loads = 0;
  page.on("load", () => loads++);
  await page.reload();
  await expect(page.locator('meta[name="test-release"]')).toHaveAttribute("content", "2");
  await expect(page.locator("#navigation")).toHaveClass(/present/);
  await expect(page.locator('[data-offline-state="ready"]')).toBeVisible();
  await page.waitForFunction(
    async () => !(await navigator.serviceWorker.getRegistration())?.waiting,
  );
  expect(loads).toBeLessThanOrEqual(2);
  const cachedRevisions = await cachedUrls(page);
  expect(cachedRevisions.some((url) => url.includes("test-release-1"))).toBe(false);
  expect(cachedRevisions.some((url) => url.includes("test-release-2"))).toBe(true);
  expect(otherLoads).toBe(0);
  await expect(other.locator('meta[name="test-release"]')).toHaveAttribute("content", "1");
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('meta[name="test-release"]')).toHaveAttribute("content", "2");
  await expect(page.locator("#navigation")).toHaveClass(/present/);
});
