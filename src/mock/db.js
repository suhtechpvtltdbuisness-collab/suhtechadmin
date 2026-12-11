import { MOCK_LATENCY } from "../services/config";
import { uid } from "../utils/format";
import { seedData } from "./seed";

/**
 * Tiny localStorage-backed database used in mock mode.
 * Each collection is seeded once from ./seed.js; changes persist across reloads.
 * Use resetMockDb() (Settings → Danger zone) to restore the demo data.
 */
const PREFIX = "suh_admin_db:";

export const delay = (ms = MOCK_LATENCY) => new Promise((r) => setTimeout(r, ms));

function read(collection) {
  if (typeof window === "undefined") return [...(seedData[collection] || [])];
  const raw = localStorage.getItem(PREFIX + collection);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {
      /* fall through and reseed */
    }
  }
  const seeded = seedData[collection] || [];
  localStorage.setItem(PREFIX + collection, JSON.stringify(seeded));
  return [...seeded];
}

function write(collection, rows) {
  if (typeof window !== "undefined") {
    localStorage.setItem(PREFIX + collection, JSON.stringify(rows));
  }
}

export const mockDb = {
  all(collection) {
    return read(collection);
  },
  get(collection, id) {
    return read(collection).find((r) => r._id === id) || null;
  },
  insert(collection, data) {
    const now = new Date().toISOString();
    const row = { ...data, _id: uid(), createdAt: now, updatedAt: now };
    write(collection, [row, ...read(collection)]);
    return row;
  },
  update(collection, id, data) {
    const rows = read(collection);
    const idx = rows.findIndex((r) => r._id === id);
    if (idx === -1) throw new Error("Record not found");
    rows[idx] = { ...rows[idx], ...data, _id: id, updatedAt: new Date().toISOString() };
    write(collection, rows);
    return rows[idx];
  },
  remove(collection, ids) {
    const set = new Set(Array.isArray(ids) ? ids : [ids]);
    write(collection, read(collection).filter((r) => !set.has(r._id)));
  },
  getObject(key, fallback) {
    if (typeof window === "undefined") return fallback;
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? JSON.parse(raw) : fallback;
  },
  setObject(key, value) {
    if (typeof window !== "undefined") localStorage.setItem(PREFIX + key, JSON.stringify(value));
  },
};

export function resetMockDb() {
  if (typeof window === "undefined") return;
  Object.keys(localStorage)
    .filter((k) => k.startsWith(PREFIX))
    .forEach((k) => localStorage.removeItem(k));
}
