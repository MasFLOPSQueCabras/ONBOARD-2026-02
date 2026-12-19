import { resolve, sep } from "node:path";
import indexHtml from "../index.html";
import postersHtml from "../posters/index.html";

const publicDir = resolve(import.meta.dirname, "../public");
const port = Number(process.env.PORT ?? 5173);

const server = Bun.serve({
  port,
  routes: {
    "/": indexHtml,
    "/index.html": indexHtml,
    "/posters": postersHtml,
    "/posters/": postersHtml,
    "/posters/index.html": postersHtml,
  },
  async fetch(req) {
    const { pathname } = new URL(req.url);
    const relPath = decodeURIComponent(pathname).replace(/^\/+/, "");
    const candidate = resolve(publicDir, relPath);
    if (candidate.startsWith(publicDir + sep)) {
      const file = Bun.file(candidate);
      if (await file.exists()) {
        return new Response(file);
      }
    }
    return new Response("Not Found", { status: 404 });
  },
  development: {
    hmr: true,
    console: true,
  },
});

console.log(`Dev server running at ${server.url}`);
