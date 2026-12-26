import { spawnSync } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { render, toPlainText } from "react-email";
import { INVITATION_DEFAULTS } from "../src/config.ts";
import MfqcInvitation from "../emails/MfqcInvitation.tsx";

function extractBodyHtml(html: string): string {
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1];
  if (!body) {
    throw new Error("Rendered email HTML is missing a <body> element");
  }
  return body.replace(/<!--(?:\$|\/\$|html|head|body)-->/g, "").trim();
}

function getClipboardCommands(): [string, string[]][] {
  if (process.platform === "darwin") {
    return [["pbcopy", []]];
  }
  if (process.platform === "win32") {
    return [["clip", []]];
  }
  const x11: [string, string[]][] = [
    ["xclip", ["-selection", "clipboard"]],
    ["xsel", ["--clipboard", "--input"]],
  ];
  const wayland: [string, string[]][] = [["wl-copy", []]];
  return process.env.WAYLAND_DISPLAY ? [...wayland, ...x11] : [...x11, ...wayland];
}

function copyToClipboard(text: string): string {
  for (const [cmd, args] of getClipboardCommands()) {
    const result = spawnSync(cmd, args, {
      input: text,
      encoding: "utf-8",
      stdio: ["pipe", "ignore", "ignore"],
    });
    if (!result.error && result.status === 0) {
      return cmd;
    }
  }
  throw new Error(
    "No working clipboard utility found (tried wl-copy, xclip, xsel, pbcopy, clip). Copy the <body> contents from emails/dist/invitation.html manually.",
  );
}

export async function renderInvitation(values: {
  name?: string;
  date?: string;
  time?: string;
  location?: string;
}) {
  const props = {
    ...INVITATION_DEFAULTS,
    recipientName: values.name ?? "{{nombre}}",
    ...(values.date ? { eventDate: values.date } : {}),
    ...(values.time ? { eventTime: values.time } : {}),
    ...(values.location ? { eventLocation: values.location } : {}),
  };

  const html = await render(MfqcInvitation(props), { pretty: true });
  for (const [field, expected] of [
    ["recipientName", props.recipientName],
    ["presentationUrl", props.presentationUrl],
    ["posterUrl", props.posterUrl],
  ] as const) {
    if (!html.includes(Bun.escapeHTML(expected))) {
      throw new Error(`Rendered email HTML is missing expected ${field}: ${expected}`);
    }
  }

  return { html, plainText: toPlainText(html) };
}

async function main() {
  const { values } = parseArgs({
    options: {
      name: { type: "string" },
      date: { type: "string" },
      time: { type: "string" },
      location: { type: "string" },
      copy: { type: "boolean", default: false },
    },
  });

  console.log("Rendering MfqcInvitation to HTML...");
  const { html, plainText } = await renderInvitation(values);

  const outDir = resolve(import.meta.dirname, "../emails/dist");
  const outHtmlPath = resolve(outDir, "invitation.html");
  const outTxtPath = resolve(outDir, "invitation.txt");

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outHtmlPath, html, "utf-8");
  writeFileSync(outTxtPath, plainText, "utf-8");

  console.log(`✅ HTML email generated at: ${outHtmlPath}`);
  console.log(`✅ Plain text email generated at: ${outTxtPath}`);

  if (values.copy) {
    const bodyHtml = extractBodyHtml(html);
    const tool = copyToClipboard(bodyHtml);
    console.log(`📋 Ready-to-paste <body> HTML copied to clipboard via ${tool}.`);
    console.log(
      '   In Outlook Web: type PASTE_HERE → Ctrl+Shift+C → click it → "Edit as HTML" → paste.',
    );
  }
}

if (import.meta.main)
  main().catch((err) => {
    console.error("Failed to render email:", err);
    process.exit(1);
  });
