import { createContext, use } from "react";
import type { ViewportConfig } from "./useRevealViewport";

export const DeckViewportContext = createContext<ViewportConfig | null>(null);

export function useDeckViewport(): ViewportConfig {
  const viewport = use(DeckViewportContext);
  if (!viewport) throw new Error("useDeckViewport requires a deck viewport provider");
  return viewport;
}
