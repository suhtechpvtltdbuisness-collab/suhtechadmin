import { Briefcase } from "lucide-react";
import { slugify } from "../../utils/format";

/** Case studies (src/models/Portfolio.js). */
export const portfolio = {
  key: "portfolio",
  endpoint: "/portfolio",
  title: "Portfolio",
  singular: "Case study",
  icon: Briefcase,
  description: "Case studies shown on the portfolio page.",
  searchFields: ["title", "subtitle", "slug"],
  titleKey: "title",
  columns: [
    { key: "title", label: "Project", type: "primary", image: "overviewImage", subtitle: "subtitle" },
    { key: "technologies", label: "Tech stack", type: "tags", sortable: false, hideBelow: "lg" },
    { key: "isActive", label: "Visible", type: "boolean", labels: ["Visible", "Hidden"], toggle: true },
    { key: "createdAt", label: "Added", type: "date" },
  ],
  filters: [{ key: "isActive", label: "Visibility", options: [{ value: true, label: "Visible" }, { value: false, label: "Hidden" }] }],
  defaults: { isActive: true, primaryCta: "View Live", secondaryCta: "Contact Us", secondaryLink: "/contact", metrics: [] },
  fields: [
    { type: "section", label: "Hero" },
    { name: "title", label: "Title", required: true },
    { name: "slug", label: "Slug", required: true },
    { name: "subtitle", label: "Subtitle", full: true },
    { name: "primaryCta", label: "Primary button text" },
    { name: "primaryLink", label: "Primary button link", type: "url" },
    { name: "secondaryCta", label: "Secondary button text" },
    { name: "secondaryLink", label: "Secondary button link", type: "url" },
    { type: "section", label: "Overview" },
    { name: "overviewBody", label: "Overview", type: "textarea" },
    { name: "overviewGoals", label: "Goals", type: "tags" },
    { name: "overviewImage", label: "Overview image URL", type: "image" },
    { type: "section", label: "Problem & solution" },
    { name: "problemIntro", label: "Problem intro", type: "textarea", rows: 2 },
    { name: "problems", label: "Problems", type: "tags" },
    { name: "solutionIntro", label: "Solution intro", type: "textarea", rows: 2 },
    { name: "solutions", label: "Solutions", type: "tags" },
    { type: "section", label: "Results" },
    { name: "technologies", label: "Technologies", type: "tags" },
    { name: "results", label: "Results", type: "tags" },
    {
      name: "metrics",
      label: "Metrics",
      type: "repeater",
      itemLabel: "Metric",
      fields: [
        { name: "label", label: "Label", placeholder: "Faster load" },
        { name: "value", label: "Value", placeholder: "2.4x" },
      ],
    },
    { name: "isActive", label: "Visible on website", type: "switch" },
  ],
  compute: (next, prev) =>
    next.title !== prev.title && (!prev.slug || prev.slug === slugify(prev.title)) ? { ...next, slug: slugify(next.title) } : next,
};
