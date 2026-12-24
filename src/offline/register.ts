// offline/register.ts
// Responsibility: start the offline worker, and tell whether everything the
// app needs has been saved on this device.

export type OfflineStatus = "checking" | "ready" | "failed" | "unsupported";

export async function prepareOffline(): Promise<OfflineStatus> {
  // The worker lists built files, so it only exists in a production build.
  if (process.env.NODE_ENV !== "production") return "unsupported";
  if (!("serviceWorker" in navigator)) return "unsupported";

  try {
    const registration = await navigator.serviceWorker.register("/sw.js", {
      updateViaCache: "none",
    });
    // A worker only becomes active after every file has been saved.
    if (registration.active) return "ready";
    const worker = registration.installing ?? registration.waiting;
    if (!worker) return "failed";
    return await new Promise((resolve) => {
      const check = () => {
        if (worker.state === "activated") resolve("ready");
        if (worker.state === "redundant") resolve("failed");
      };
      worker.addEventListener("statechange", check);
      check();
    });
  } catch {
    // Offline since an earlier visit: the saved copy still works.
    const saved = await navigator.serviceWorker.getRegistration().catch(() => undefined);
    return saved?.active ? "ready" : "failed";
  }
}
