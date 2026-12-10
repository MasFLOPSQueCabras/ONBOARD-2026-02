import { useSyncExternalStore } from "react";
import { getOfflineSnapshot, subscribeOffline } from "../core/offline";

export function OfflineStatus({ floating = false }: { floating?: boolean }) {
  const { state, updateReady } = useSyncExternalStore(subscribeOffline, getOfflineSnapshot);
  if (state === "disabled" || /[?&]print-pdf(?:[=&]|$)/i.test(window.location.search)) return null;
  const message =
    state === "ready"
      ? updateReady
        ? "Actualización lista · Recarga para actualizar"
        : "Disponible sin conexión"
      : state === "downloading"
        ? "Guardando para usar sin conexión…"
        : "No se pudo guardar sin conexión";

  return (
    <div
      role="status"
      aria-live="polite"
      data-offline-state={state}
      data-update-ready={updateReady}
      className={`font-mono text-[10px] text-mfqc-gray print:hidden ${
        floating
          ? "pointer-events-none fixed bottom-[calc(3rem+env(safe-area-inset-bottom,0px))] left-[calc(0.75rem+env(safe-area-inset-left,0px))] z-50 max-w-[calc(100vw-160px)] border border-white/20 bg-mfqc-black/90 px-2 py-1"
          : "w-full text-right"
      }`}
    >
      {message}
    </div>
  );
}
