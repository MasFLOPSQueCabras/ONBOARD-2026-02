import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const expected = readFileSync(new URL("../.bun-version", import.meta.url), "utf8").trim();
const manifest = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const actual = execFileSync("bun", ["--version"], { encoding: "utf8" }).trim();
if (
  actual !== expected ||
  manifest.packageManager !== `bun@${expected}` ||
  manifest.engines.bun !== expected
) {
  throw new Error(
    `Use Bun ${expected}; installed ${actual}. Keep .bun-version and package.json aligned.`,
  );
}
console.log(`Bun ${actual} matches the repository pin.`);
