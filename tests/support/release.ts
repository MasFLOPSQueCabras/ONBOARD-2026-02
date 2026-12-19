import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { test as base } from "@playwright/test";

const dist = resolve("dist");
const types: Record<string, string> = {
  ".html": "text/html",
  ".js": "application/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
};

interface ReleaseServer {
  url: string;
  version: number;
  unavailableFileSuffix?: string;
}

async function readReleaseFile(file: string, version: number) {
  if (file.endsWith(".html")) {
    const html = await readFile(file, "utf8");
    return html.replace("<head>", `<head><meta name="test-release" content="${version}">`);
  }
  if (file === resolve(dist, "sw.js")) {
    const worker = await readFile(file, "utf8");
    return worker.replace(
      /(url:"(?:posters\/)?index\.html",revision:")[^"]+/g,
      `$1test-release-${version}`,
    );
  }
  return readFile(file);
}

// Serve two revisions of the real production output, without mutating dist or other tests.
export const test = base.extend<{ release: ReleaseServer }>({
  release: async ({ baseURL }, provide) => {
    if (!baseURL) throw new Error("Missing production base URL");
    const basePath = new URL(baseURL).pathname;
    const release: ReleaseServer = { url: "", version: 1 };
    const server = createServer((request, response) => {
      void (async () => {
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
          if (release.unavailableFileSuffix && name.endsWith(release.unavailableFileSuffix)) {
            response.writeHead(503).end("Download interrupted");
            return;
          }
          const content = await readReleaseFile(file, release.version);
          response.writeHead(200, {
            "Content-Type": types[extname(file)] ?? "application/octet-stream",
            "Cache-Control": "no-store",
          });
          response.end(content);
        } catch {
          response.writeHead(404).end();
        }
      })();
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
