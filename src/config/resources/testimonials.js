import { MessageSquareQuote } from "lucide-react";
import { activeColumn, activeField, activeFilter, orderField } from "./common";

export const testimonials = {
  key: "testimonials",
  endpoint: "/admin/testimonials",
  title: "Testimonials",
  singular: "Testimonial",
  icon: MessageSquareQuote,
  description: "Client reviews shown on the website.",
  titleKey: "name",
  columns: [
    { key: "name", label: "Client", type: "primary", avatar: true, subtitle: (r) => [r.designation, r.company].filter(Boolean).join(", ") },
    { key: "message", label: "Review", type: "truncate", sortable: false, hideBelow: "lg" },
    { key: "rating", label: "Rating", type: "rating" },
    activeColumn(),
  ],
  filters: [activeFilter(), { key: "rating", label: "Rating", options: [5, 4, 3, 2, 1] }],
  defaults: { rating: 5, isActive: true, sortOrder: 0 },
  fields: [
    { name: "name", label: "Client name", required: true },
    { name: "designation", label: "Designation", placeholder: "Founder" },
    { name: "company", label: "Company" },
    orderField,
    { name: "message", label: "Review", type: "textarea", required: true },
    { name: "rating", label: "Rating", type: "rating" },
    { name: "avatar", label: "Photo", type: "image" },
    activeField(),
  ],
  summary: (rows) => [
    { label: "Total", value: rows.length },
    { label: "Visible", value: rows.filter((r) => r.isActive).length },
    { label: "Average rating", value: `${(rows.reduce((a, r) => a + (r.rating || 0), 0) / (rows.length || 1)).toFixed(1)} / 5` },
    { label: "5-star reviews", value: rows.filter((r) => r.rating === 5).length },
  ],
};
