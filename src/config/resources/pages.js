import { Files } from "lucide-react";
import { activeColumn, activeField, activeFilter, autoSlug, seoFields, slugField } from "./common";

export const pages = {
  key: "pages",
  endpoint: "/admin/pages",
  title: "Pages & Sections",
  singular: "Page",
  icon: Files,
  description: "Pages and their ordered content sections. “Page content” edits the fixed fields of the main pages.",
  titleKey: "title",
  columns: [
    { key: "title", label: "Page", type: "primary", subtitle: "slug" },
    { key: "summary", label: "Summary", type: "truncate", sortable: false, hideBelow: "lg" },
    activeColumn(),
    { key: "updatedAt", label: "Updated", type: "date" },
  ],
  filters: [activeFilter()],
  defaults: { isActive: true, sections: [] },
  fields: [
    { name: "title", label: "Title", required: true },
    slugField,
    { name: "summary", label: "Summary", type: "textarea", rows: 2 },
    { name: "bannerImage", label: "Banner image", type: "image" },
    {
      name: "sections",
      label: "Sections",
      type: "repeater",
      itemLabel: "Section",
      fields: [
        { name: "key", label: "Key", placeholder: "mission" },
        { name: "eyebrow", label: "Eyebrow" },
        { name: "title", label: "Title", span: 6 },
        { name: "body", label: "Body", type: "textarea", rows: 3, span: 6 },
        {
          name: "items",
          label: "Items",
          type: "repeater",
          itemLabel: "Item",
          span: 6,
          fields: [
            { name: "title", label: "Title" },
            { name: "icon", label: "Icon" },
            { name: "description", label: "Description", span: 6 },
          ],
        },
        { name: "sortOrder", label: "Order", type: "number" },
        { name: "isActive", label: "Visible", type: "switch", default: true },
      ],
    },
    activeField(),
    ...seoFields,
  ],
  compute: autoSlug,
};
