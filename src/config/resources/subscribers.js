import { Mail } from "lucide-react";

/** Newsletter subscribers. People subscribe on the website; admins can deactivate or delete. */
export const subscribers = {
  key: "newsletter",
  endpoint: "/admin/newsletter",
  title: "Subscribers",
  singular: "Subscriber",
  icon: Mail,
  description: "People subscribed to the SUH Tech newsletter.",
  titleKey: "email",
  actions: { create: false, edit: false },
  columns: [
    { key: "email", label: "Email", type: "primary", avatar: true },
    { key: "isActive", label: "Status", type: "boolean", labels: ["Subscribed", "Unsubscribed"], toggle: true },
    { key: "subscribedAt", label: "Subscribed on", type: "date" },
  ],
  filters: [{ key: "isActive", label: "Status", options: [{ value: true, label: "Subscribed" }, { value: false, label: "Unsubscribed" }] }],
  fields: [
    { name: "email", label: "Email", type: "email" },
    { name: "isActive", label: "Subscribed", type: "switch" },
  ],
  summary: (rows) => [
    { label: "Total", value: rows.length },
    { label: "Active", value: rows.filter((r) => r.isActive).length },
    { label: "Unsubscribed", value: rows.filter((r) => !r.isActive).length },
    { label: "Last 30 days", value: rows.filter((r) => Date.now() - new Date(r.subscribedAt) < 30 * 864e5).length, hint: "New subscribers" },
  ],
};
