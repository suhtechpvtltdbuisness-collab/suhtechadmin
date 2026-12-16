import { CircleHelp } from "lucide-react";
import { activeColumn, activeField, activeFilter, orderField } from "./common";

export const faqs = {
  key: "faqs",
  endpoint: "/admin/faqs",
  title: "FAQs",
  singular: "FAQ",
  icon: CircleHelp,
  description: "Frequently asked questions shown on the website.",
  titleKey: "question",
  columns: [
    { key: "question", label: "Question", type: "primary", subtitle: "answer" },
    { key: "category", label: "Category" },
    { key: "sortOrder", label: "Order", type: "number", hideBelow: "lg" },
    activeColumn(),
  ],
  filters: [activeFilter()],
  defaults: { category: "General", isActive: true, sortOrder: 0 },
  fields: [
    { name: "question", label: "Question", required: true, full: true },
    { name: "answer", label: "Answer", type: "textarea", required: true },
    { name: "category", label: "Category" },
    orderField,
    activeField(),
  ],
};
