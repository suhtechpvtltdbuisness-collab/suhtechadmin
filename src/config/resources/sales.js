import { TrendingUp } from "lucide-react";
import { formatCompactCurrency } from "../../utils/format";

const STATUSES = ["Pending", "In Progress", "Completed"];
const METHODS = ["Bank Transfer", "UPI", "Cheque", "Cash", "Credit Card"];

/** Closed deals (src/models/Sale.js). */
export const sales = {
  key: "sales",
  endpoint: "/sales",
  title: "Sales",
  singular: "Sale",
  createLabel: "Record sale",
  icon: TrendingUp,
  description: "Deals closed with clients and payment status.",
  searchFields: ["clientName", "contactPerson", "projectTitle", "email"],
  titleKey: "clientName",
  defaultSort: { key: "date", dir: "desc" },
  columns: [
    { key: "clientName", label: "Client", type: "primary", subtitle: "contactPerson" },
    { key: "projectTitle", label: "Project", hideBelow: "lg" },
    { key: "amount", label: "Amount", type: "currency" },
    { key: "paymentMethod", label: "Payment", hideBelow: "xl" },
    { key: "status", label: "Status", type: "badge" },
    { key: "date", label: "Date", type: "date" },
  ],
  filters: [
    { key: "status", label: "Status", options: STATUSES },
    { key: "paymentMethod", label: "Payment", options: METHODS },
  ],
  defaults: { status: "Pending", paymentMethod: "Bank Transfer" },
  fields: [
    { type: "section", label: "Client" },
    { name: "clientName", label: "Company", required: true },
    { name: "contactPerson", label: "Contact person", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "phone", label: "Phone", type: "tel", required: true },
    { type: "section", label: "Deal" },
    { name: "projectTitle", label: "Project / service", required: true },
    { name: "amount", label: "Amount", type: "currency", required: true },
    { name: "paymentMethod", label: "Payment method", type: "select", options: METHODS },
    { name: "status", label: "Status", type: "select", options: STATUSES, badge: true },
    { name: "date", label: "Sale date", type: "date" },
    { name: "link", label: "Reference link", type: "url" },
  ],
  toPayload: (v) => ({ ...v, date: v.date || new Date().toISOString() }),
  summary: (rows) => {
    const total = rows.reduce((a, r) => a + (r.amount || 0), 0);
    const done = rows.filter((r) => r.status === "Completed");
    return [
      { label: "Total sales", value: formatCompactCurrency(total), hint: `${rows.length} deals` },
      { label: "Collected", value: formatCompactCurrency(done.reduce((a, r) => a + r.amount, 0)), hint: `${done.length} completed` },
      { label: "Pending", value: rows.filter((r) => r.status === "Pending").length },
      { label: "Avg. deal size", value: formatCompactCurrency(rows.length ? total / rows.length : 0) },
    ];
  },
};
