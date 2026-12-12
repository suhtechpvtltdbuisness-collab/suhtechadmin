import { USE_MOCK } from "./config";
import { http } from "./http";
import { delay, mockDb } from "../mock/db";
import { cmsDefaults } from "../config/cms";

/** Merge saved content over defaults (arrays are replaced, objects merged). */
function merge(base, saved) {
  if (Array.isArray(saved)) return saved;
  if (saved && typeof saved === "object" && base && typeof base === "object" && !Array.isArray(base)) {
    const out = { ...base };
    Object.keys(saved).forEach((k) => (out[k] = merge(base[k], saved[k])));
    return out;
  }
  return saved === undefined ? base : saved;
}

/** Website page content. Real API: GET/PUT /cms/:page → { content } */
export const cmsService = {
  async get(page) {
    const defaults = structuredClone(cmsDefaults[page] || {});
    if (USE_MOCK) {
      await delay(200);
      return merge(defaults, mockDb.getObject(`cms:${page}`, {}));
    }
    const data = await http(`/cms/${page}`);
    return merge(defaults, data.content || data);
  },
  async save(page, content) {
    if (USE_MOCK) {
      await delay();
      mockDb.setObject(`cms:${page}`, content);
      return content;
    }
    const data = await http(`/cms/${page}`, { method: "PUT", body: { content } });
    return data.content || content;
  },
};
