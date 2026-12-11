import { FolderKanban } from "lucide-react";
import { formatCompactCurrency } from "../../utils/format";

const SERVICE_TYPES = ["Web Development", "Mobile Development", "Cloud Services", "DevOps", "Consulting", "Maintenance", "Custom Software", "Other"];
const STATUSES = ["Planning", "In Progress", "On Hold", "Completed", "Cancelled"];

/** Client projects (src/models/Project.js). */
export const projects = {
  key: "projects",
  endpoint: "/projects",
  title: "Projects",
  singular: "Project",
  icon: FolderKanban,
  description: "Track client projects, budgets and delivery status.",
  searchFields: ["projectName", "projectCode", "clientName"],
  titleKey: "projectName",
  columns: [
    { key: "projectName", label: "Project", type: "primary", subtitle: (r) => `${r.projectCode || ""} · ${r.clientName}` },
    { key: "serviceType", label: "Type", hideBelow: "xl" },
    { key: "budget", label: "Budget", type: "currency" },
    {
      key: "spentAmount",
      label: "Spent",
      hideBelow: "lg",
      format: (r) => (r.budget ? `${Math.round(((r.spentAmount || 0) / r.budget) * 100)}%` : "—"),
    },
    { key: "status", label: "Status", type: "badge" },
    { key: "endDate", label: "Deadline", type: "date", hideBelow: "lg" },
  ],
  filters: [
    { key: "status", label: "Status", options: STATUSES },
    { key: "serviceType", label: "Type", options: SERVICE_TYPES },
  ],
  defaults: { status: "Planning", serviceType: "Web Development", spentAmount: 0, isActive: true, technologies: [], deliverables: [] },
  fields: [
    { type: "section", label: "Project" },
    { name: "projectName", label: "Project name", required: true },
    { name: "projectCode", label: "Project code", placeholder: "PRJ-2611" },
    { name: "serviceType", label: "Service type", type: "select", options: SERVICE_TYPES, required: true },
    { name: "status", label: "Status", type: "select", options: STATUSES, badge: true },
    { name: "description", label: "Description", type: "textarea", required: true },
    { type: "section", label: "Client" },
    { name: "clientName", label: "Client / company", required: true },
    { name: "clientEmail", label: "Client email", type: "email", required: true },
    { name: "clientPhone", label: "Client phone", type: "tel", required: true },
    { name: "clientAddress", label: "Client address" },
    { type: "section", label: "Timeline & budget" },
    { name: "startDate", label: "Start date", type: "date", required: true },
    { name: "endDate", label: "Deadline", type: "date" },
    { name: "budget", label: "Budget", type: "currency", required: true },
    { name: "spentAmount", label: "Spent so far", type: "currency" },
    { type: "section", label: "Scope" },
    { name: "technologies", label: "Technologies", type: "tags" },
    { name: "deliverables", label: "Deliverables", type: "tags" },
    { name: "notes", label: "Notes", type: "textarea" },
  ],
  validate: (v) => (v.endDate && v.startDate && new Date(v.endDate) < new Date(v.startDate) ? { endDate: "Deadline must be after the start date" } : {}),
  summary: (rows) => [
    { label: "Total projects", value: rows.length },
    { label: "In progress", value: rows.filter((r) => r.status === "In Progress").length },
    { label: "Completed", value: rows.filter((r) => r.status === "Completed").length },
    { label: "Total budget", value: formatCompactCurrency(rows.reduce((a, r) => a + (r.budget || 0), 0)) },
  ],
};
