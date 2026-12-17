import { useSyncExternalStore } from "react";
import { getOfflineSnapshot, subscribeOffline } from "../core/offline";
import { isPrintPdfSearch } from "../core/useRevealViewport";

const messages = {
  downloading: "Guardando para usar sin conexión…",
  "update-ready": "Actualización lista · Recarga para actualizar",
  error: "No se pudo guardar sin conexión",
};

export function OfflineStatus({ floating = false }: { floating?: boolean }) {
  const state = useSyncExternalStore(subscribeOffline, getOfflineSnapshot);
  if (state === "disabled" || state === "ready") return null;
  if (isPrintPdfSearch()) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      data-offline-state={state}
      className={`font-mono text-[10px] text-mfqc-gray print:hidden ${
        floating
          ? "pointer-events-none fixed bottom-[calc(3rem+env(safe-area-inset-bottom,0px))] left-[calc(0.75rem+env(safe-area-inset-left,0px))] z-50 max-w-[calc(100vw-160px)] border border-white/20 bg-mfqc-black/90 px-2 py-1"
          : "w-full text-right"
      }`}
    >
      {messages[state]}
    </div>
  );
}
