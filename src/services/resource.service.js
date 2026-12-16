import { http } from "./http";

/**
 * Generic CRUD service. Every module uses this with its resource config.
 *
 *   GET    {endpoint}?search=&page=&limit=&sortBy=&order=&<filter>=  → { items, pagination }
 *   GET    {endpoint}/:id
 *   POST   {endpoint}
 *   PUT    {endpoint}/:id          (partial update)
 *   PATCH  {endpoint}/:id/status   { isActive } or { isRead }
 *   DELETE {endpoint}/:id
 */
export function createResourceService({ endpoint }) {
  const list = async ({ search, filters = {}, sort, page = 1, pageSize = 10 } = {}) => {
    const data = await http(endpoint, {
      params: { search, page, limit: pageSize, sortBy: sort?.key, order: sort?.dir, ...filters },
    });
    return { items: data.items, total: data.pagination.total, pages: data.pagination.pages };
  };

  return {
    list,
    /** Every record (the API caps a page at 100). Used for summaries and export. */
    async all() {
      const first = await list({ pageSize: 100 });
      const rows = [...first.items];
      for (let page = 2; page <= first.pages; page += 1) rows.push(...(await list({ page, pageSize: 100 })).items);
      return rows;
    },
    get: (id) => http(`${endpoint}/${id}`),
    create: (body) => http(endpoint, { method: "POST", body }),
    update: (id, body) => http(`${endpoint}/${id}`, { method: "PUT", body }),
    setStatus: (id, body) => http(`${endpoint}/${id}/status`, { method: "PATCH", body }),
    async remove(ids) {
      const targets = Array.isArray(ids) ? ids : [ids];
      await Promise.all(targets.map((id) => http(`${endpoint}/${id}`, { method: "DELETE" })));
    },
  };
}
