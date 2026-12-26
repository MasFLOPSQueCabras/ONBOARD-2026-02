import { appendFileSync } from "node:fs";
import type { Reporter, TestCase } from "@playwright/test/reporter";

export default class RetryReporter implements Reporter {
  onTestEnd(test: TestCase) {
    if (test.outcome() !== "flaky") return;
    const title = test.titlePath().filter(Boolean).join(" › ");
    const message = title.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");
    console.log(`::warning::Passed on retry — ${message}`);
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, "flaky=true\n");
  }
}
