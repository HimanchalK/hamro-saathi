// The services only need localStorage from the browser, so a small stand-in is
// enough and no browser package has to be installed.
import { beforeEach } from "vitest";

class MemoryStorage {
  [key: string]: unknown;
  getItem(key: string) {
    return Object.hasOwn(this, key) ? String(this[key]) : null;
  }
  setItem(key: string, value: string) {
    this[key] = String(value);
  }
  removeItem(key: string) {
    delete this[key];
  }
}

beforeEach(() => {
  const localStorage = new MemoryStorage();
  Object.assign(globalThis, { localStorage, window: { localStorage } });
});
