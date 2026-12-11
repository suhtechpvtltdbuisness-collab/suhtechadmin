import { Mail } from "lucide-react";

/** Newsletter subscribers (src/models/Newsletter.js). */
export const subscribers = {
  key: "newsletter",
  endpoint: "/newsletter",
  title: "Subscribers",
  singular: "Subscriber",
  icon: Mail,
  description: "People subscribed to the SUH Tech newsletter.",
  searchFields: ["email"],
  titleKey: "email",
  columns: [
    { key: "email", label: "Email", type: "primary", avatar: true },
    { key: "isActive", label: "Status", type: "boolean", labels: ["Subscribed", "Unsubscribed"], toggle: true },
    { key: "subscribedAt", label: "Subscribed on", type: "date" },
  ],
  filters: [
    { key: "isActive", label: "Status", options: [{ value: true, label: "Subscribed" }, { value: false, label: "Unsubscribed" }] },
  ],
  defaults: { isActive: true },
  fields: [
    { name: "email", label: "Email", type: "email", required: true },
    { name: "isActive", label: "Subscribed", type: "switch", hint: "Turn off to stop sending newsletters." },
  ],
  toPayload: (v) => ({ ...v, subscribedAt: v.subscribedAt || new Date().toISOString() }),
  summary: (rows) => [
    { label: "Total", value: rows.length },
    { label: "Active", value: rows.filter((r) => r.isActive !== false).length },
    { label: "Unsubscribed", value: rows.filter((r) => r.isActive === false).length },
    {
      label: "Last 30 days",
      value: rows.filter((r) => Date.now() - new Date(r.subscribedAt || r.createdAt) < 30 * 864e5).length,
      hint: "New subscribers",
    },
  ],
};
