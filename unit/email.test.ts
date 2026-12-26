import { expect, test } from "bun:test";
import { renderInvitation } from "../scripts/render-email";
import { INVITATION_DEFAULTS } from "../src/config";

test("default invitation keeps the mail merge placeholder", async () => {
  const { html, plainText } = await renderInvitation({});
  expect(html).toContain("{{nombre}}");
  expect(plainText).toContain("Hola, {{nombre}}");
});

test("personalized invitation escapes HTML and preserves readable text and links", async () => {
  const values = { name: "Ana & Luis", date: "12 de marzo", time: "14:30", location: "Sala A & B" };
  const { html, plainText } = await renderInvitation(values);
  for (const value of Object.values(values)) {
    expect(html).toContain(value.replaceAll("&", "&amp;"));
    expect(plainText).toContain(value);
  }
  for (const url of [INVITATION_DEFAULTS.presentationUrl, INVITATION_DEFAULTS.posterUrl]) {
    expect(html).toContain(`href="${url}"`);
    expect(plainText).toContain(url);
  }
});
