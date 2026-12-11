import { USE_MOCK } from "./config";
import { http, pickItem, pickList } from "./http";
import { delay, mockDb } from "../mock/db";
import { getPath } from "../utils/format";

/**
 * Generic CRUD service. Every module (blogs, invoices, employees, ...) uses this
 * with its resource config, so wiring a real API is done in ONE place.
 *
 * Real API contract expected (matches the existing /api routes):
 *   GET    {endpoint}?search=&page=&limit=&<filter>=   → { success, <plural>: [...], total? }
 *   GET    {endpoint}/{id}                             → { success, <singular>: {...} }
 *   POST   {endpoint}                                  → { success, <singular>: {...} }
 *   PUT    {endpoint}/{id}                             → { success, <singular>: {...} }
 *   DELETE {endpoint}/{id}                             → { success }
 */

function applyQuery(rows, resource, { search = "", filters = {}, sort, page = 1, pageSize = 10 }) {
  let out = rows;
  const q = search.trim().toLowerCase();
  if (q) {
    const fields = resource.searchFields || [];
    out = out.filter((r) => fields.some((f) => String(getPath(r, f) ?? "").toLowerCase().includes(q)));
  }
  Object.entries(filters).forEach(([key, value]) => {
    if (value === "" || value == null) return;
    out = out.filter((r) => String(getPath(r, key)) === String(value));
  });
  const sortKey = sort?.key || "createdAt";
  const dir = sort?.dir === "asc" ? 1 : -1;
  out = [...out].sort((a, b) => {
    const av = getPath(a, sortKey);
    const bv = getPath(b, sortKey);
    if (av == null) return 1;
    if (bv == null) return -1;
    if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
    return String(av).localeCompare(String(bv), undefined, { numeric: true }) * dir;
  });
  const total = out.length;
  const start = (page - 1) * pageSize;
  return { items: out.slice(start, start + pageSize), total };
}

export function createResourceService(resource) {
  const { key, endpoint, listKey, itemKey } = resource;

  if (USE_MOCK) {
    return {
      async list(query = {}) {
        await delay();
        return applyQuery(mockDb.all(key), resource, query);
      },
      async all() {
        await delay(150);
        return mockDb.all(key);
      },
      async get(id) {
        await delay(150);
        return mockDb.get(key, id);
      },
      async create(data) {
        await delay();
        return mockDb.insert(key, data);
      },
      async update(id, data) {
        await delay();
        return mockDb.update(key, id, data);
      },
      async remove(ids) {
        await delay();
        mockDb.remove(key, ids);
        return true;
      },
    };
  }

  return {
    async list(query = {}) {
      const { search, filters = {}, sort, page = 1, pageSize = 10 } = query;
      const data = await http(endpoint, {
        params: {
          search,
          page,
          limit: pageSize,
          sortBy: sort?.key,
          order: sort?.dir,
          ...filters,
        },
      });
      const rows = pickList(data, listKey);
      // If the API doesn't paginate yet, paginate/search on the client.
      if (data?.total == null) return applyQuery(rows, resource, query);
      return { items: rows, total: data.total };
    },
    async all() {
      return pickList(await http(endpoint), listKey);
    },
    async get(id) {
      return pickItem(await http(`${endpoint}/${id}`), itemKey);
    },
    async create(payload) {
      return pickItem(await http(endpoint, { method: "POST", body: payload }), itemKey);
    },
    async update(id, payload) {
      return pickItem(await http(`${endpoint}/${id}`, { method: "PUT", body: payload }), itemKey);
    },
    async remove(ids) {
      const list = Array.isArray(ids) ? ids : [ids];
      await Promise.all(list.map((id) => http(`${endpoint}/${id}`, { method: "DELETE" })));
      return true;
    },
  };
}
