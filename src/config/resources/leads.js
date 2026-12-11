import { Inbox } from "lucide-react";

const STATUSES = ["New", "Contacted", "Qualified", "Converted", "Lost"];
const SOURCES = ["Website", "Meta Ads", "Google Ads", "Referral", "LinkedIn", "Other"];

/** Contact form submissions (src/models/Contact.js). status/source are new CRM fields. */
export const leads = {
  key: "contacts",
  endpoint: "/contact",
  title: "Leads",
  singular: "Lead",
  icon: Inbox,
  description: "Enquiries from the website contact form and ads.",
  emptyText: "New contact form submissions will show up here.",
  searchFields: ["name", "email", "phone", "message"],
  titleKey: "name",
  columns: [
    { key: "name", label: "Name", type: "primary", avatar: true, subtitle: "email" },
    { key: "phone", label: "Phone", type: "phone" },
    { key: "message", label: "Message", type: "truncate", hideBelow: "xl", sortable: false },
    { key: "source", label: "Source", hideBelow: "lg" },
    { key: "status", label: "Status", type: "badge" },
    { key: "createdAt", label: "Received", type: "relative" },
  ],
  exportColumns: [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "message", label: "Message" },
    { key: "source", label: "Source" },
    { key: "status", label: "Status" },
    { key: "createdAt", label: "Received" },
  ],
  filters: [
    { key: "status", label: "Status", options: STATUSES },
    { key: "source", label: "Source", options: SOURCES },
  ],
  defaults: { status: "New", source: "Website" },
  fields: [
    { type: "section", label: "Contact" },
    { name: "name", label: "Full name", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "phone", label: "Phone", type: "tel" },
    { name: "source", label: "Source", type: "select", options: SOURCES },
    { name: "message", label: "Message", type: "textarea", required: true },
    { type: "section", label: "Follow-up" },
    { name: "status", label: "Status", type: "select", options: STATUSES, badge: true },
    { name: "notes", label: "Internal notes", type: "textarea", hint: "Only visible to admins." },
  ],
  summary: (rows) => [
    { label: "Total leads", value: rows.length },
    { label: "New", value: rows.filter((r) => r.status === "New").length, hint: "Awaiting first contact" },
    { label: "Qualified", value: rows.filter((r) => r.status === "Qualified").length },
    {
      label: "Conversion rate",
      value: rows.length ? `${Math.round((rows.filter((r) => r.status === "Converted").length / rows.length) * 100)}%` : "0%",
    },
  ],
};
