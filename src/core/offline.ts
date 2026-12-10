type OfflineState = "disabled" | "downloading" | "ready" | "error";
interface OfflineSnapshot {
  state: OfflineState;
  updateReady: boolean;
}

let snapshot: OfflineSnapshot = { state: "disabled", updateReady: false };
const listeners = new Set<() => void>();
let started = false;

export function getOfflineSnapshot() {
  return snapshot;
}

export function subscribeOffline(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function publish(state: OfflineState, updateReady = false) {
  snapshot = { state, updateReady };
  listeners.forEach((listener) => listener());
}

// Outside React: StrictMode and poster navigation must not register duplicate listeners.
export function startOffline() {
  if (started || !import.meta.env.PROD) return;
  started = true;
  if (!window.isSecureContext || !("serviceWorker" in navigator)) {
    publish("error");
    return;
  }

  publish("downloading");
  let registration: ServiceWorkerRegistration | undefined;
  let registering = false;
  const isReload = performance
    .getEntriesByType("navigation")
    .some((entry) => (entry as PerformanceNavigationTiming).type === "reload");

  const observe = (current: ServiceWorkerRegistration) => {
    const refreshStatus = () => {
      if (current.active?.state === "activated") {
        publish("ready", !!current.waiting);
      }
    };
    const watchWorker = (worker: ServiceWorker | null) => {
      if (!worker) return;
      worker.addEventListener("statechange", () => {
        if (worker.state === "redundant" && !current.active) publish("error");
        else refreshStatus();
      });
    };
    current.addEventListener("updatefound", () => watchWorker(current.installing));
    watchWorker(current.installing);
    watchWorker(current.waiting);
    watchWorker(current.active);
    refreshStatus();
  };

  const register = async () => {
    if (registering) return;
    registering = true;
    try {
      if (
        registration &&
        (registration.active || registration.installing || registration.waiting)
      ) {
        if (!registration.active) publish("downloading");
        await registration.update();
        return;
      }
      // Browsers discard a registration when its first install fails. Register it anew.
      publish("downloading");
      registration = await navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, {
        scope: import.meta.env.BASE_URL,
        updateViaCache: "none",
      });
      observe(registration);

      // A downloaded update waits until an explicit browser refresh. Other tabs keep running.
      if (isReload && registration.waiting) {
        navigator.serviceWorker.addEventListener(
          "controllerchange",
          () => {
            window.location.reload();
          },
          { once: true },
        );
        registration.waiting.postMessage({ type: "SKIP_WAITING" });
      }
    } catch {
      if (!registration?.active) publish("error");
    } finally {
      registering = false;
    }
  };

  window.addEventListener("online", () => {
    void register();
  });
  void register();
}
