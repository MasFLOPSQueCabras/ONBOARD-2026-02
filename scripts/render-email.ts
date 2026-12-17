import { writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { render, toPlainText } from "react-email";
import { INVITATION_DEFAULTS } from "../src/config.ts";
import MfqcInvitation from "../emails/MfqcInvitation.tsx";

const { values } = parseArgs({
  options: {
    name: { type: "string" },
    date: { type: "string" },
    time: { type: "string" },
    location: { type: "string" },
  },
});

async function main() {
  const props = {
    ...INVITATION_DEFAULTS,
    recipientName: values.name ?? "{{nombre}}",
    ...(values.date ? { eventDate: values.date } : {}),
    ...(values.time ? { eventTime: values.time } : {}),
    ...(values.location ? { eventLocation: values.location } : {}),
  };

  console.log("Rendering MfqcInvitation to HTML...");

  const html = await render(MfqcInvitation(props), { pretty: true });
  for (const [field, expected] of [
    ["recipientName", props.recipientName],
    ["presentationUrl", props.presentationUrl],
    ["posterUrl", props.posterUrl],
  ] as const) {
    if (!html.includes(expected)) {
      throw new Error(`Rendered email HTML is missing expected ${field}: ${expected}`);
    }
  }

  const plainText = toPlainText(html);

  const outDir = resolve(import.meta.dirname, "../emails/dist");
  const outHtmlPath = resolve(outDir, "invitation.html");
  const outTxtPath = resolve(outDir, "invitation.txt");

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outHtmlPath, html, "utf-8");
  writeFileSync(outTxtPath, plainText, "utf-8");

  console.log(`✅ HTML email generated at: ${outHtmlPath}`);
  console.log(`✅ Plain text email generated at: ${outTxtPath}`);
}

main().catch((err) => {
  console.error("Failed to render email:", err);
  process.exit(1);
});
