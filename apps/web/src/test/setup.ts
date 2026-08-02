import "@testing-library/jest-dom/vitest";

// Node >= 22 ships an experimental, non-functional `localStorage` global
// (usable only with `--localstorage-file`). Vitest keeps existing globals, so
// jsdom's working Storage never gets installed. Replace it with an in-memory
// implementation so components and tests share a functional localStorage.
function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear: () => store.clear(),
    getItem: (key) => store.get(key) ?? null,
    key: (index) => [...store.keys()][index] ?? null,
    removeItem: (key) => void store.delete(key),
    setItem: (key, value) => void store.set(key, String(value)),
  };
}

Object.defineProperty(globalThis, "localStorage", {
  value: createMemoryStorage(),
  configurable: true,
  writable: true,
});
