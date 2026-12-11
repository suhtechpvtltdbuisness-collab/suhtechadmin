import { FileText } from "lucide-react";
import { formatNumber, slugify } from "../../utils/format";

const CATEGORIES = ["Development", "DevOps", "Cloud", "Business", "Marketing", "Design"];

/** Blog posts shown on /insights (src/models/Blog.js). */
export const blogs = {
  key: "blogs",
  endpoint: "/blogs",
  title: "Blogs",
  singular: "Blog post",
  createLabel: "New post",
  icon: FileText,
  description: "Write and publish articles for the Insights section.",
  searchFields: ["title", "author", "category", "excerpt"],
  titleKey: "title",
  columns: [
    { key: "title", label: "Title", type: "primary", image: "imageUrl", subtitle: "slug" },
    { key: "category", label: "Category", hideBelow: "lg" },
    { key: "author", label: "Author", hideBelow: "xl" },
    { key: "views", label: "Views", type: "number", hideBelow: "lg" },
    { key: "isPublished", label: "Published", type: "boolean", labels: ["Published", "Draft"], toggle: true },
    { key: "createdAt", label: "Created", type: "date" },
  ],
  filters: [
    { key: "isPublished", label: "Status", options: [{ value: true, label: "Published" }, { value: false, label: "Draft" }] },
    { key: "category", label: "Category", options: CATEGORIES },
  ],
  defaults: { author: "SUH Tech Team", isPublished: false, tags: [], views: 0 },
  fields: [
    { type: "section", label: "Content" },
    { name: "title", label: "Title", required: true, full: true },
    { name: "slug", label: "URL slug", required: true, hint: "Auto-generated from the title. Used in /insights/<slug>." },
    { name: "category", label: "Category", type: "select", options: CATEGORIES },
    { name: "excerpt", label: "Excerpt", type: "textarea", rows: 2, hint: "Short summary shown on cards and in search results." },
    { name: "content", label: "Content (HTML)", type: "richtext", required: true },
    { type: "section", label: "Media & meta" },
    { name: "imageUrl", label: "Cover image URL", type: "image", required: true },
    { name: "author", label: "Author" },
    { name: "publishedAt", label: "Publish date", type: "date" },
    { name: "tags", label: "Tags", type: "tags" },
    { name: "isPublished", label: "Published", type: "switch", hint: "Drafts are hidden from the website." },
  ],
  // Keep slug in sync with the title until the admin edits the slug manually.
  compute: (next, prev) => {
    if (next.title !== prev.title && (!prev.slug || prev.slug === slugify(prev.title))) {
      return { ...next, slug: slugify(next.title) };
    }
    return next;
  },
  toPayload: (v) => ({ ...v, publishedAt: v.isPublished && !v.publishedAt ? new Date().toISOString() : v.publishedAt }),
  summary: (rows) => [
    { label: "Total posts", value: rows.length },
    { label: "Published", value: rows.filter((r) => r.isPublished).length },
    { label: "Drafts", value: rows.filter((r) => !r.isPublished).length },
    { label: "Total views", value: formatNumber(rows.reduce((a, r) => a + (r.views || 0), 0)) },
  ],
};
