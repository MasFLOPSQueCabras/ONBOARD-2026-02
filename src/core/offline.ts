type OfflineState = "disabled" | "downloading" | "ready" | "update-ready" | "error";

const UPDATE_CHECK_INTERVAL_MS = 60_000;

let state: OfflineState = "disabled";
const watchedWorkers = new WeakSet<ServiceWorker>();

function setState(next: OfflineState) {
  if (state === next) return;
  state = next;
  document.documentElement.dataset.offlineState = next;
}

function observe(registration: ServiceWorkerRegistration) {
  const refresh = () => {
    if (registration.active?.state === "activated") {
      setState(registration.waiting ? "update-ready" : "ready");
    }
  };

  const watch = (worker: ServiceWorker | null) => {
    if (!worker || watchedWorkers.has(worker)) return;
    watchedWorkers.add(worker);
    worker.addEventListener("statechange", () => {
      if (worker.state === "redundant" && !registration.active) setState("error");
      else refresh();
    });
  };

  registration.addEventListener("updatefound", () => watch(registration.installing));
  watch(registration.installing);
  watch(registration.waiting);
  watch(registration.active);
  refresh();
}

function activateOnReload(worker: ServiceWorker | null) {
  const [navigation] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (!worker || navigation?.type !== "reload") return;

  let reloading = false;
  navigator.serviceWorker.addEventListener(
    "controllerchange",
    () => {
      if (reloading) return;
      reloading = true;
      window.location.reload();
    },
    { once: true },
  );
  worker.postMessage({ type: "SKIP_WAITING" });
}

export function startOffline() {
  if (process.env.NODE_ENV !== "production" || state !== "disabled") return;
  if (!window.isSecureContext || !("serviceWorker" in navigator)) {
    setState("error");
    return;
  }

  let registration: ServiceWorkerRegistration | undefined;
  let lastUpdateCheck = 0;

  async function register() {
    // A failed first install is discarded by the browser. Reconnecting starts a fresh install.
    if (state === "downloading") return;
    setState("downloading");
    try {
      registration = await navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, {
        updateViaCache: "none",
      });
      lastUpdateCheck = Date.now();
      observe(registration);
      activateOnReload(registration.waiting);
    } catch {
      setState("error");
    }
  }

  function checkForUpdate(force = false) {
    if (!registration?.active) {
      if (force) void register();
      return;
    }
    const now = Date.now();
    if (!force && now - lastUpdateCheck < UPDATE_CHECK_INTERVAL_MS) return;
    lastUpdateCheck = now;
    void registration.update().catch(() => {
      // The active release remains available if the update check fails.
    });
  }

  window.addEventListener("online", () => checkForUpdate(true));
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && navigator.onLine) {
      checkForUpdate(false);
    }
  });

  void register();
}
