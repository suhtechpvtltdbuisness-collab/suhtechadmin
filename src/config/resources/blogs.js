import { FileText } from "lucide-react";
import { formatNumber } from "../../utils/format";
import { activeColumn, activeField, activeFilter, autoSlug, seoFields, slugField } from "./common";

const CATEGORIES = ["Development", "DevOps", "Cloud", "Business", "Marketing", "Design"];

/** Blog posts. isActive = published; publishedAt is set by the server. */
export const blogs = {
  key: "blogs",
  endpoint: "/admin/blogs",
  title: "Blogs",
  singular: "Blog post",
  createLabel: "New post",
  icon: FileText,
  description: "Write and publish articles for the Insights section.",
  titleKey: "title",
  columns: [
    { key: "title", label: "Title", type: "primary", image: "coverImage", subtitle: "slug" },
    { key: "category", label: "Category", hideBelow: "lg" },
    { key: "author", label: "Author", hideBelow: "xl" },
    { key: "views", label: "Views", type: "number", hideBelow: "lg" },
    activeColumn("Published", "Draft"),
    { key: "createdAt", label: "Created", type: "date" },
  ],
  filters: [activeFilter("Published", "Draft"), { key: "category", label: "Category", options: CATEGORIES }],
  defaults: { author: "SUH Tech Team", isActive: false, isFeatured: false, tags: [] },
  fields: [
    { type: "section", label: "Content" },
    { name: "title", label: "Title", required: true, full: true },
    slugField,
    { name: "category", label: "Category", type: "select", options: CATEGORIES },
    { name: "excerpt", label: "Excerpt", type: "textarea", rows: 2, hint: "Short summary shown on cards and in search results." },
    { name: "content", label: "Content (HTML)", type: "richtext", required: true },
    { type: "section", label: "Media & meta" },
    { name: "coverImage", label: "Cover image", type: "image" },
    { name: "author", label: "Author" },
    { name: "tags", label: "Tags", type: "tags" },
    { name: "isFeatured", label: "Featured", type: "switch" },
    activeField("Published"),
    ...seoFields,
  ],
  compute: autoSlug,
  summary: (rows) => [
    { label: "Total posts", value: rows.length },
    { label: "Published", value: rows.filter((r) => r.isActive).length },
    { label: "Drafts", value: rows.filter((r) => !r.isActive).length },
    { label: "Total views", value: formatNumber(rows.reduce((a, r) => a + (r.views || 0), 0)) },
  ],
};
