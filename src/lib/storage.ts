// lib/storage.ts
// Responsibility: the app's only persistence layer. Everything a child does is
// saved as JSON in this browser's localStorage; nothing leaves the device.
// Reads and writes never throw, so blocked or full storage cannot crash the UI.

export function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

export function writeJSON(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Could not save "${key}"`, error);
  }
}

export function removeKey(key: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // storage is blocked, so there is nothing to remove
  }
}

// crypto.randomUUID is unavailable on plain-http origins (e.g. testing on a
// phone over the LAN), and these ids only need to be unique on one device.
export function newId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
