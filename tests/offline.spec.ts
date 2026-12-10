import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { expect, test as base, type Page } from "@playwright/test";
import type {} from "../src/components/RevealDeck";

const dist = resolve("dist");
interface ReleaseServer {
  url: string;
  version: number;
  failAsset: boolean;
}

// Serve two revisions of the real production output, without mutating dist or other tests.
const test = base.extend<{ release: ReleaseServer }>({
  release: async ({ baseURL }, provide) => {
    if (!baseURL) throw new Error("Missing production base URL");
    const basePath = new URL(baseURL).pathname;
    const release: ReleaseServer = { url: "", version: 1, failAsset: false };
    const server = createServer(async (request, response) => {
      try {
        const url = new URL(request.url!, "http://localhost");
        if (!url.pathname.startsWith(basePath)) {
          response.writeHead(404).end();
          return;
        }
        let name = decodeURIComponent(url.pathname.slice(basePath.length));
        if (!name || name.endsWith("/")) name += "index.html";
        const file = resolve(dist, name);
        if (!file.startsWith(dist + sep)) {
          response.writeHead(404).end();
          return;
        }
        if (
          release.failAsset &&
          (name.endsWith(".woff") || (release.version > 1 && name === "index.html"))
        ) {
          response.writeHead(503).end("Download interrupted");
          return;
        }
        let content = await readFile(file);
        if (name.endsWith(".html")) {
          content = Buffer.from(
            content
              .toString()
              .replace("<head>", `<head><meta name="test-release" content="${release.version}">`),
          );
        }
        if (name === "sw.js") {
          content = Buffer.from(
            content
              .toString()
              .replace(
                /(url:"(?:posters\/)?index\.html",revision:")[^"]+/g,
                `$1test-release-${release.version}`,
              ),
          );
        }
        const types: Record<string, string> = {
          ".html": "text/html",
          ".js": "application/javascript",
          ".css": "text/css",
          ".svg": "image/svg+xml",
          ".woff": "font/woff",
          ".woff2": "font/woff2",
          ".jpeg": "image/jpeg",
          ".png": "image/png",
        };
        response.writeHead(200, {
          "Content-Type": types[extname(file)] ?? "application/octet-stream",
          "Cache-Control": "no-store",
        });
        response.end(content);
      } catch {
        response.writeHead(404).end();
      }
    });
    await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("Missing test server address");
    release.url = `http://127.0.0.1:${address.port}${basePath}`;
    try {
      await provide(release);
    } finally {
      server.closeAllConnections();
      await new Promise<void>((done, reject) =>
        server.close((error) => (error ? reject(error) : done())),
      );
    }
  },
});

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
  const external: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  context.on("request", (request) => {
    if (!request.url().startsWith(release.url)) external.push(request.url());
  });
  await page.goto(release.url);
  await page.waitForFunction(() => window.RevealDeck?.isReady());
  await readyOffline(page);
  expect(await page.evaluate(() => window.RevealDeck?.getIndices().h)).toBe(0);
  await context.setOffline(true);
  await page.reload();
  await page.waitForFunction(() => window.RevealDeck?.isReady());
  const total = await page.evaluate(() => window.RevealDeck!.getSlides().length);
  for (let index = 0; index < total; index++) {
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
  await expect(reopened.locator(".pdf-page")).toHaveCount(total);
  await reopened.evaluate(() => document.fonts.ready);
  expect(
    await reopened.evaluate(() =>
      ["800 16px Syne", '700 16px "Space Grotesk"', '400 16px "JetBrains Mono"'].every((font) =>
        document.fonts.check(font),
      ),
    ),
  ).toBe(true);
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
  expect(external).toEqual([]);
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
  release,
}) => {
  release.failAsset = true;
  await page.goto(release.url);
  await expect(page.locator('[data-offline-state="error"]')).toBeVisible();
  await expect(page.locator('[data-offline-state="ready"]')).toHaveCount(0);
  release.failAsset = false;
  await page.evaluate(() => window.dispatchEvent(new Event("online")));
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
  release.failAsset = true;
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
  await expect(page.locator('[data-offline-state="ready"]')).toBeVisible();
  await expect(page.locator('[data-update-ready="true"]')).toHaveCount(0);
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
  await expect(page.locator('[data-update-ready="true"]')).toBeVisible();
  await expect(page.locator('meta[name="test-release"]')).toHaveAttribute("content", "1");
  let loads = 0;
  page.on("load", () => loads++);
  await page.reload();
  await expect(page.locator('meta[name="test-release"]')).toHaveAttribute("content", "2");
  await expect(page.locator("#navigation")).toHaveClass(/present/);
  await expect(page.locator('[data-update-ready="false"]')).toBeVisible();
  await page.waitForFunction(
    async () => !(await navigator.serviceWorker.getRegistration())?.waiting,
  );
  expect(loads).toBeLessThanOrEqual(2);
  const cachedRevisions = await page.evaluate(async () => {
    const keys = await caches.keys();
    const requests = await Promise.all(keys.map(async (key) => (await caches.open(key)).keys()));
    return requests.flat().map((request) => request.url);
  });
  expect(cachedRevisions.some((url) => url.includes("test-release-1"))).toBe(false);
  expect(cachedRevisions.some((url) => url.includes("test-release-2"))).toBe(true);
  expect(otherLoads).toBe(0);
  await expect(other.locator('meta[name="test-release"]')).toHaveAttribute("content", "1");
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('meta[name="test-release"]')).toHaveAttribute("content", "2");
  await expect(page.locator("#navigation")).toHaveClass(/present/);
});
