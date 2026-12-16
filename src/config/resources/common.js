import { slugify } from "../../utils/format";

/** Fill the slug from the title until the admin edits the slug manually. */
export const autoSlug = (next, prev) =>
  next.title !== prev.title && (!prev.slug || prev.slug === slugify(prev.title)) ? { ...next, slug: slugify(next.title) } : next;

export const slugField = { name: "slug", label: "URL slug", hint: "Generated from the title. Must be unique; the server adjusts duplicates." };
export const orderField = { name: "sortOrder", label: "Sort order", type: "number" };

export const activeColumn = (on = "Visible", off = "Hidden") => ({ key: "isActive", label: on, type: "boolean", labels: [on, off], toggle: true });
export const activeFilter = (on = "Visible", off = "Hidden") => ({
  key: "isActive",
  label: "Status",
  options: [{ value: true, label: on }, { value: false, label: off }],
});
export const activeField = (label = "Visible on website") => ({ name: "isActive", label, type: "switch" });

export const seoFields = [
  { type: "section", label: "SEO" },
  { name: "seo.metaTitle", label: "Meta title", full: true },
  { name: "seo.metaDescription", label: "Meta description", type: "textarea", rows: 2 },
  { name: "seo.keywords", label: "Keywords", type: "tags" },
];
