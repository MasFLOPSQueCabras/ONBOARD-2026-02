import { statSync } from "node:fs";
import { resolve, sep } from "node:path";
import { parseArgs } from "node:util";

const { values } = parseArgs({
  options: {
    host: { type: "string", default: "127.0.0.1" },
    port: { type: "string", default: "4173" },
    strictPort: { type: "boolean", default: false },
  },
});

const distDir = resolve(import.meta.dirname, "../dist");
const basePath = "/ONBOARD-2026-02/";
const baseNoSlash = basePath.slice(0, -1);

const server = Bun.serve({
  hostname: values.host,
  port: Number(values.port),
  fetch(req) {
    const url = new URL(req.url);
    const { pathname } = url;

    if (pathname === "/" || pathname === baseNoSlash) {
      return Response.redirect(new URL(basePath + url.search, url).href, 302);
    }

    if (!pathname.startsWith(basePath)) {
      return new Response("Not Found", { status: 404 });
    }

    let relPath = decodeURIComponent(pathname.slice(basePath.length));
    if (!relPath || relPath.endsWith("/")) {
      relPath += "index.html";
    }

    const candidate = resolve(distDir, relPath);
    if (!candidate.startsWith(distDir + sep)) {
      return new Response("Not Found", { status: 404 });
    }

    let stat;
    try {
      stat = statSync(candidate);
    } catch {
      return new Response("Not Found", { status: 404 });
    }

    if (stat.isDirectory()) {
      return Response.redirect(new URL(pathname + "/" + url.search, url).href, 302);
    }

    return stat.isFile()
      ? new Response(Bun.file(candidate))
      : new Response("Not Found", { status: 404 });
  },
});

console.log(`Preview server running at http://${server.hostname}:${server.port}${basePath}`);
