import { MessageSquareQuote } from "lucide-react";

/** Client testimonials (src/models/Testimonial.js). */
export const testimonials = {
  key: "testimonials",
  endpoint: "/testimonials",
  title: "Testimonials",
  singular: "Testimonial",
  icon: MessageSquareQuote,
  description: "Client reviews shown on the homepage.",
  searchFields: ["author", "role", "text"],
  titleKey: "author",
  columns: [
    { key: "author", label: "Client", type: "primary", avatar: true, subtitle: "role" },
    { key: "text", label: "Review", type: "truncate", sortable: false, hideBelow: "lg" },
    { key: "rating", label: "Rating", type: "rating" },
    { key: "isActive", label: "Visible", type: "boolean", labels: ["Visible", "Hidden"], toggle: true },
  ],
  filters: [{ key: "isActive", label: "Visibility", options: [{ value: true, label: "Visible" }, { value: false, label: "Hidden" }] }],
  defaults: { rating: 5, isActive: true },
  fields: [
    { name: "author", label: "Client name", required: true },
    { name: "role", label: "Role & company", required: true, placeholder: "Founder, Nimbus Retail" },
    { name: "text", label: "Review", type: "textarea", required: true },
    { name: "rating", label: "Rating", type: "rating" },
    { name: "isActive", label: "Visible on website", type: "switch" },
  ],
  summary: (rows) => {
    const avg = rows.length ? rows.reduce((a, r) => a + (r.rating || 0), 0) / rows.length : 0;
    return [
      { label: "Total", value: rows.length },
      { label: "Visible", value: rows.filter((r) => r.isActive).length },
      { label: "Average rating", value: `${avg.toFixed(1)} / 5` },
      { label: "5-star reviews", value: rows.filter((r) => r.rating === 5).length },
    ];
  },
};
