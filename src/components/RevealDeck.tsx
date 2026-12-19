import { useEffect, useLayoutEffect, useRef, type HTMLAttributes, type ReactNode } from "react";
import Reveal, { type RevealApi, type RevealConfig } from "reveal.js";
import { attachDeckMotion } from "../core/deckMotion";
import { isPrintPdfSearch } from "../core/useRevealViewport";

declare global {
  interface Window {
    RevealDeck?: RevealApi;
  }
}

export interface DeckProps {
  config?: RevealConfig;
  initialSlide?: { h: number; v: number; f?: number };
  children: ReactNode;
}

export function Deck({ config, initialSlide, children }: DeckProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<RevealApi | null>(null);
  const mountIdRef = useRef(0);
  const initialConfigRef = useRef(config);
  const initialSlideRef = useRef(initialSlide);
  const motionCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    mountIdRef.current += 1;
    const currentMountId = mountIdRef.current;

    if (!deckRef.current) {
      const deck = new Reveal(el, initialConfigRef.current);
      deckRef.current = deck;
      window.RevealDeck = deck;
      motionCleanupRef.current = attachDeckMotion(deck, el);

      const unhideOverview = () => {
        if (!deck.isOverview()) return;
        el.querySelectorAll<HTMLElement>(
          "section[hidden], section[aria-hidden], section[style*='display']",
        ).forEach((section) => {
          section.removeAttribute("hidden");
          section.removeAttribute("aria-hidden");
          if (section.style.display === "none") {
            section.style.display = "block";
          }
        });
      };

      deck.on("overviewshown", unhideOverview);
      deck.on("slidechanged", unhideOverview);

      if (isPrintPdfSearch()) {
        // The PDF view needs vertical stacks marked before Reveal initializes.
        el.querySelectorAll(".slides > section:has(> section)").forEach((section) => {
          section.classList.add("stack");
        });
        const unhideSections = () => {
          el.querySelectorAll("section").forEach((section) => {
            section.removeAttribute("hidden");
            section.removeAttribute("aria-hidden");
            section.removeAttribute("inert");
          });
        };
        deck.on("ready", unhideSections);
        deck.on("pdf-ready", unhideSections);
      }
      deck.on("ready", () => {
        const position = initialSlideRef.current;
        if (position) deck.slide(position.h, position.v, position.f);
      });
      void deck.initialize();
    }

    return () => {
      void Promise.resolve().then(() => {
        if (mountIdRef.current === currentMountId && deckRef.current) {
          motionCleanupRef.current?.();
          motionCleanupRef.current = null;
          try {
            deckRef.current.destroy();
          } catch {
            // Ignore cleanup errors when unmounting
          }
          if (window.RevealDeck === deckRef.current) {
            delete window.RevealDeck;
          }
          deckRef.current = null;
        }
      });
    };
  }, []);

  useLayoutEffect(() => {
    const deck = deckRef.current;
    const isPrintView = document.documentElement.classList.contains("reveal-print");
    if (deck?.isReady() && !isPrintView && config) {
      deck.configure(config);
      deck.layout();
    }
  }, [config]);

  return (
    <div className="reveal" ref={containerRef}>
      <div className="slides">{children}</div>
    </div>
  );
}

export interface SlideProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}

export function Slide({ children, ...rest }: SlideProps) {
  return <section {...rest}>{children}</section>;
}
