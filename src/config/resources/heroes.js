import { GalleryHorizontal } from "lucide-react";
import { activeColumn, activeField, activeFilter, orderField } from "./common";

export const heroes = {
  key: "heroes",
  endpoint: "/admin/heroes",
  title: "Hero Banners",
  singular: "Banner",
  icon: GalleryHorizontal,
  description: "Top-of-page banners, grouped by where they appear.",
  titleKey: "title",
  columns: [
    { key: "title", label: "Title", type: "primary", image: "image", subtitle: "badge" },
    { key: "placement", label: "Placement" },
    { key: "sortOrder", label: "Order", type: "number", hideBelow: "lg" },
    activeColumn(),
    { key: "createdAt", label: "Added", type: "date", hideBelow: "lg" },
  ],
  filters: [activeFilter()],
  defaults: { placement: "home", isActive: true, sortOrder: 0 },
  fields: [
    { name: "title", label: "Title", required: true, full: true },
    { name: "placement", label: "Placement", placeholder: "home, about, services…" },
    { name: "badge", label: "Badge text" },
    { name: "subtitle", label: "Subtitle", type: "textarea", rows: 2 },
    { name: "image", label: "Image", type: "image" },
    { name: "primaryCta.label", label: "Primary button" },
    { name: "primaryCta.url", label: "Primary button link", type: "url" },
    { name: "secondaryCta.label", label: "Secondary button" },
    { name: "secondaryCta.url", label: "Secondary button link", type: "url" },
    { name: "stats", label: "Stats", type: "repeater", itemLabel: "Stat", fields: [{ name: "value", label: "Value" }, { name: "label", label: "Label" }] },
    orderField,
    activeField(),
  ],
};
