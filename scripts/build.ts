import { cpSync, mkdirSync, rmSync } from "node:fs";
import { basename, resolve } from "node:path";
import type { BunPlugin } from "bun";
import tailwind from "bun-plugin-tailwind";
import { generateSW } from "workbox-build";

const root = resolve(import.meta.dirname, "..");
const outdir = resolve(root, "dist");
const assetsDir = resolve(outdir, "assets");
const publicDir = resolve(root, "public");
const isProd = process.env.NODE_ENV === "production";
const base = isProd ? "/ONBOARD-2026-02/" : "/";

rmSync(outdir, { recursive: true, force: true });
mkdirSync(assetsDir, { recursive: true });

const copiedFonts = new Set<string>();
const woff2AssetsPlugin: BunPlugin = {
  name: "woff2-assets",
  setup(build) {
    build.onResolve({ filter: /\.woff2$/ }, (args) => {
      const resolved = Bun.resolveSync(args.path, args.resolveDir);
      const name = basename(resolved);
      if (!copiedFonts.has(name)) {
        copiedFonts.add(name);
        cpSync(resolved, resolve(assetsDir, name));
      }
      return { path: `${base}assets/${name}`, external: true };
    });
  },
};

const startedAt = performance.now();
const result = await Bun.build({
  entrypoints: [resolve(root, "index.html"), resolve(root, "posters/index.html")],
  outdir,
  target: "browser",
  splitting: true,
  minify: true,
  publicPath: base,
  plugins: [woff2AssetsPlugin, tailwind],
  define: {
    "import.meta.env.PROD": JSON.stringify(isProd),
    "import.meta.env.BASE_URL": JSON.stringify(base),
  },
});

if (!result.success) {
  for (const log of result.logs) {
    console.error(log);
  }
  process.exit(1);
}

cpSync(publicDir, outdir, { recursive: true });

const { count, size, warnings } = await generateSW({
  swDest: resolve(outdir, "sw.js"),
  globDirectory: outdir,
  cacheId: "mfqc-onboard",
  mode: "production",
  sourcemap: false,
  globPatterns: ["**/*.{html,js,css,svg,png,jpg,jpeg,webp,woff2}"],
  directoryIndex: "index.html",
  ignoreURLParametersMatching: [/^(poster|layout|print-pdf)$/, /^utm_/, /^fbclid$/],
  cleanupOutdatedCaches: true,
  clientsClaim: true,
  skipWaiting: false,
});

for (const warning of warnings) {
  console.warn(`workbox: ${warning}`);
}

const elapsedMs = Math.round(performance.now() - startedAt);
console.log(
  `✓ built ${result.outputs.length} assets in ${elapsedMs}ms (SW precache: ${count} entries, ${(size / 1024).toFixed(2)} KiB)`,
);
