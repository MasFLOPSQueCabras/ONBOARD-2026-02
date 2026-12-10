type OfflineState = "disabled" | "downloading" | "ready" | "update-ready" | "error";

let state: OfflineState = "disabled";
const listeners = new Set<() => void>();

export function getOfflineSnapshot() {
  return state;
}

export function subscribeOffline(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function publish(next: OfflineState) {
  if (state === next) return;
  state = next;
  listeners.forEach((listener) => listener());
}

function observe(registration: ServiceWorkerRegistration) {
  function refresh() {
    if (registration.active?.state === "activated") {
      publish(registration.waiting ? "update-ready" : "ready");
    }
  }

  function watch(worker: ServiceWorker | null) {
    worker?.addEventListener("statechange", () => {
      if (worker.state === "redundant" && !registration.active) publish("error");
      else refresh();
    });
  }

  registration.addEventListener("updatefound", () => watch(registration.installing));
  watch(registration.installing);
  watch(registration.waiting);
  watch(registration.active);
  refresh();
}

function activateOnReload(worker: ServiceWorker | null) {
  const [navigation] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (!worker || navigation?.type !== "reload") return;

  navigator.serviceWorker.addEventListener("controllerchange", () => window.location.reload(), {
    once: true,
  });
  worker.postMessage({ type: "SKIP_WAITING" });
}

export function startOffline() {
  if (!import.meta.env.PROD || state !== "disabled") return;
  if (!window.isSecureContext || !("serviceWorker" in navigator)) {
    publish("error");
    return;
  }

  let registration: ServiceWorkerRegistration | undefined;
  async function register() {
    // A failed first install is discarded by the browser. Reconnecting starts a fresh install.
    if (state === "downloading") return;
    publish("downloading");
    try {
      registration = await navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, {
        updateViaCache: "none",
      });
      observe(registration);
      activateOnReload(registration.waiting);
    } catch {
      publish("error");
    }
  }

  window.addEventListener("online", () => {
    if (registration?.active) {
      void registration.update().catch(() => {
        // The active release remains available if the update check fails.
      });
    } else {
      void register();
    }
  });
  void register();
}
