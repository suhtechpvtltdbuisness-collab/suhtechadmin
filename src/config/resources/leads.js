import { Inbox } from "lucide-react";

const STATUSES = ["New", "Contacted", "Qualified", "Converted", "Lost"];

/** Contact form enquiries. Created only by the website; status, notes and read flag are editable. */
export const leads = {
  key: "contacts",
  endpoint: "/admin/contacts",
  title: "Leads",
  singular: "Lead",
  icon: Inbox,
  description: "Enquiries from the website contact form.",
  emptyText: "New contact form submissions will show up here.",
  titleKey: "name",
  actions: { create: false },
  columns: [
    { key: "name", label: "Name", type: "primary", avatar: true, subtitle: "email" },
    { key: "phone", label: "Phone", type: "phone" },
    { key: "message", label: "Message", type: "truncate", hideBelow: "xl", sortable: false },
    { key: "service", label: "Service", hideBelow: "lg" },
    { key: "status", label: "Status", type: "badge" },
    { key: "isRead", label: "Read", type: "boolean", labels: ["Read", "Unread"], toggle: true },
    { key: "createdAt", label: "Received", type: "relative" },
  ],
  exportColumns: ["name", "email", "phone", "subject", "service", "message", "source", "status", "notes", "createdAt"].map((key) => ({
    key,
    label: key === "createdAt" ? "Received" : key[0].toUpperCase() + key.slice(1),
  })),
  filters: [
    { key: "status", label: "Status", options: STATUSES },
    { key: "isRead", label: "Read", options: [{ value: true, label: "Read" }, { value: false, label: "Unread" }] },
  ],
  fields: [
    { type: "section", label: "Enquiry" },
    { name: "name", label: "Full name", readOnly: true },
    { name: "email", label: "Email", type: "email", readOnly: true },
    { name: "phone", label: "Phone", type: "tel", readOnly: true },
    { name: "source", label: "Source", readOnly: true },
    { name: "service", label: "Service", readOnly: true },
    { name: "subject", label: "Subject", readOnly: true },
    { name: "message", label: "Message", type: "textarea", readOnly: true },
    { type: "section", label: "Follow-up" },
    { name: "status", label: "Status", type: "select", options: STATUSES, badge: true },
    { name: "isRead", label: "Marked as read", type: "switch" },
    { name: "notes", label: "Internal notes", type: "textarea", hint: "Only visible to admins." },
  ],
  summary: (rows) => [
    { label: "Total leads", value: rows.length },
    { label: "New", value: rows.filter((r) => r.status === "New").length, hint: "Awaiting first contact" },
    { label: "Unread", value: rows.filter((r) => !r.isRead).length },
    {
      label: "Conversion rate",
      value: rows.length ? `${Math.round((rows.filter((r) => r.status === "Converted").length / rows.length) * 100)}%` : "0%",
    },
  ],
};
