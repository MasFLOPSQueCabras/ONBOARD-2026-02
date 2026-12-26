import { expect, test } from "bun:test";
import { viewportFor } from "../src/core/useRevealViewport";

for (const [width, height, search, expectedWidth, expectedHeight] of [
  [767, 480, "", 440, 760],
  [768, 480, "", 1600, 900],
  [820, 1180, "", 440, 760],
  [390, 844, "", 440, 952],
  [320, 900, "", 440, 1040],
  [390, 844, "?print-pdf", 1600, 900],
  [390, 844, "?print-pdf-preview", 440, 952],
] as const) {
  test(`viewport ${width}×${height}${search}`, () => {
    expect(viewportFor(width, height, search)).toEqual({
      width: expectedWidth,
      height: expectedHeight,
      margin: expectedWidth === 440 ? 0 : 0.04,
      isMobile: expectedWidth === 440,
      isPrintPdf: search === "?print-pdf",
    });
  });
}
