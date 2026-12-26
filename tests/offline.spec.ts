import { expect, type Page } from "@playwright/test";
import { openDeck, readyOffline, exportPdf, EXPECTED_SLIDES } from "./support/deck";
import { test } from "./support/release";

test.use({ serviceWorkers: "allow" });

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
    window.dispatchEvent(new Event("online"));
    await failed;
  });
}

test("a first-slide visit saves every slide, font and image for reopening offline", async ({
  page,
  context,
  release,
}) => {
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
  const slideIssues = await page.evaluate(async () => {
    const deck = window.RevealDeck!;
    const issues: string[] = [];
    for (const [index, slide] of deck.getSlides().entries()) {
      const { h, v } = deck.getIndices(slide);
      deck.slide(h, v, -1);
      const present = document.querySelector<HTMLElement>("section.present:not(.stack)");
      if (!present || !present.getClientRects().length) {
        issues.push(`slide ${index}: not visible`);
        continue;
      }
      if (!present.innerText.trim()) {
        issues.push(`slide ${index}: empty text`);
      }
      for (const img of present.querySelectorAll("img")) {
        if (!img.complete) {
          await new Promise<void>((resolve) => {
            img.addEventListener("load", () => resolve(), { once: true });
            img.addEventListener("error", () => resolve(), { once: true });
          });
        }
        if (img.naturalWidth === 0) {
          issues.push(`slide ${index}: broken image ${img.src}`);
        }
      }
    }
    return issues;
  });
  expect(slideIssues).toEqual([]);
  expect(errors).toEqual([]);
  expect(
    requests.filter(
      (url) => !url.startsWith(release.url) || new URL(url).pathname.endsWith(".woff"),
    ),
  ).toEqual([]);
});

test("a first-slide visit saves posters and print-pdf for reopening offline", async ({
  page,
  context,
  release,
  browserName,
}) => {
  const errors: string[] = [];
  const requests: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  context.on("request", (request) => {
    requests.push(request.url());
  });
  await openDeck(page, release.url);
  await readyOffline(page);
  await context.setOffline(true);
  await page.close();
  const reopened = await context.newPage();
  reopened.on("pageerror", (error) => errors.push(error.message));
  for (const path of ["posters/", "posters/?layout=landscape", "?poster", "#poster"]) {
    await reopened.goto(release.url + path);
    await expect(reopened.locator("h1").first()).toBeVisible();
    await expect(reopened.locator("svg").first()).toBeVisible();
    await reopened.evaluate(() => document.fonts.ready);
    if (path.startsWith("posters/")) {
      await exportPdf(reopened, browserName, 1);
    }
  }
  await openDeck(reopened, release.url + "?print-pdf");
  await expect(reopened.locator(".pdf-page")).toHaveCount(EXPECTED_SLIDES);
  const fontResults = await reopened.evaluate(
    async (fontsToCheck) => {
      return Promise.all(
        fontsToCheck.map(async (font) => {
          const faces = await document.fonts.load(font, "áéíóúñ¿¡");
          return [font, faces.map((face) => face.status)] as const;
        }),
      );
    },
    [
      '400 16px "JetBrains Mono"',
      '700 16px "JetBrains Mono"',
      '800 16px "JetBrains Mono"',
      '400 16px "Space Grotesk"',
      '700 16px "Space Grotesk"',
      "800 16px Syne",
    ],
  );
  for (const [font, statuses] of fontResults) {
    expect(statuses, font).toEqual(["loaded"]);
  }
  await test.step("Offline bandwidth and power charts", async () => {
    for (const metric of ["bandwidth", "power"]) {
      const charts = reopened.locator(`[data-chart="${metric}"] svg`);
      await expect(charts.first()).toBeVisible();
      const issues = await charts.evaluateAll((svgs) =>
        svgs.flatMap((svg, index) => {
          const { width, height } = svg.getBoundingClientRect();
          if (!(width > 0 && height > 0)) return [`SVG ${index} has no size`];
          if (!svg.childElementCount) return [`SVG ${index} is empty`];
          if (/NaN|Infinity/.test(svg.innerHTML)) return [`SVG ${index} has invalid values`];
          return [];
        }),
      );
      expect(issues, metric).toEqual([]);
    }
  });
  await test.step("Offline PDF page count", () =>
    exportPdf(reopened, browserName, EXPECTED_SLIDES));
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
  await expect(page.locator("html")).toHaveAttribute("data-offline-state", "error");
  await expect(page.locator('[role="status"]')).toHaveCount(0);
  expect(await page.evaluate(() => navigator.serviceWorker.controller)).toBeNull();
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
    navigator.serviceWorker.register = () =>
      Promise.reject(new DOMException("Storage unavailable", "SecurityError"));
  });
  await page.goto(release.url);
  await expect(page.locator("html")).toHaveAttribute("data-offline-state", "error");
  await expect(page.locator('[role="status"]')).toHaveCount(0);
  await page.waitForFunction(() => window.RevealDeck?.isReady());
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#navigation")).toHaveClass(/present/);
});

test("a failed update preserves the cached release", async ({ page, context, release }) => {
  await page.clock.setFixedTime(new Date("2026-01-01T00:00:00Z"));
  await page.goto(release.url);
  await readyOffline(page);
  await test.step("Visible tabs check once per minute", async () => {
    const counts = await page.evaluate(() => {
      const prototype = ServiceWorkerRegistration.prototype;
      const original = Object.getOwnPropertyDescriptor(prototype, "update")!;
      const now = Date.now;
      let calls = 0;
      prototype.update = function () {
        calls++;
        return Promise.resolve(this);
      };
      try {
        return [59999, 60000, 60001].map((elapsed) => {
          Date.now = () => now() + elapsed;
          document.dispatchEvent(new Event("visibilitychange"));
          return calls;
        });
      } finally {
        Date.now = now;
        Object.defineProperty(prototype, "update", original);
      }
    });
    expect(counts).toEqual([0, 1, 1]);
  });
  release.version = 2;
  release.unavailableFileSuffix = "index.html";
  await attemptFailedUpdate(page);
  await readyOffline(page);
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
  await expect(page.locator("html")).toHaveAttribute("data-offline-state", "update-ready");
  await expect(page.locator('[role="status"]')).toHaveCount(0);
  await expect(page.locator('meta[name="test-release"]')).toHaveAttribute("content", "1");
  let loads = 0;
  page.on("load", () => loads++);
  await page.reload();
  await expect(page.locator('meta[name="test-release"]')).toHaveAttribute("content", "2");
  await expect(page.locator("#navigation")).toHaveClass(/present/);
  await readyOffline(page);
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
