import { Layers } from "lucide-react";
import { slugify } from "../../utils/format";

/** Service pages (src/models/Service.js). API route /api/services still needs to be added. */
export const services = {
  key: "services",
  endpoint: "/services",
  title: "Services",
  singular: "Service",
  icon: Layers,
  description: "Services listed on the website and their detail pages.",
  searchFields: ["title", "subtitle", "slug"],
  titleKey: "title",
  columns: [
    { key: "title", label: "Service", type: "primary", subtitle: "subtitle" },
    { key: "technologies", label: "Technologies", type: "tags", sortable: false, hideBelow: "lg" },
    { key: "isActive", label: "Visible", type: "boolean", labels: ["Visible", "Hidden"], toggle: true },
    { key: "createdAt", label: "Added", type: "date", hideBelow: "lg" },
  ],
  filters: [{ key: "isActive", label: "Visibility", options: [{ value: true, label: "Visible" }, { value: false, label: "Hidden" }] }],
  defaults: { isActive: true, faqs: [] },
  fields: [
    { type: "section", label: "Basics" },
    { name: "title", label: "Title", required: true },
    { name: "slug", label: "Slug", required: true },
    { name: "subtitle", label: "Subtitle", full: true },
    { name: "overview", label: "Overview", type: "textarea" },
    { type: "section", label: "Details" },
    { name: "outcomes", label: "Outcomes", type: "tags" },
    { name: "process", label: "Process steps", type: "tags" },
    { name: "technologies", label: "Technologies", type: "tags" },
    { name: "pricing", label: "Pricing lines", type: "tags", placeholder: "Starting at ₹25,000" },
    {
      name: "faqs",
      label: "FAQs",
      type: "repeater",
      itemLabel: "FAQ",
      fields: [
        { name: "q", label: "Question", span: 6 },
        { name: "a", label: "Answer", span: 6 },
      ],
    },
    { name: "isActive", label: "Visible on website", type: "switch" },
  ],
  compute: (next, prev) =>
    next.title !== prev.title && (!prev.slug || prev.slug === slugify(prev.title)) ? { ...next, slug: slugify(next.title) } : next,
};
