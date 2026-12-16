import { http } from "./http";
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

async function findPage(slug) {
  const data = await http("/admin/pages", { params: { search: slug, limit: 100 } });
  return data.items.find((p) => p.slug === slug);
}

/**
 * Website page content lives in the API's Pages module: one page per editor tab
 * (slug = "home", "about", ...) with the fields stored in its `content` object.
 * The website reads it from GET /public/pages/:slug.
 */
export const cmsService = {
  async get(slug) {
    const page = await findPage(slug);
    return merge(structuredClone(cmsDefaults[slug] || {}), page?.content || {});
  },
  async save(slug, content, label) {
    const page = await findPage(slug);
    if (page) await http(`/admin/pages/${page.id}`, { method: "PUT", body: { content } });
    else await http("/admin/pages", { method: "POST", body: { title: label, slug, content, isActive: true } });
  },
};
