import { Wallet } from "lucide-react";
import { formatCompactCurrency } from "../../utils/format";

const CATEGORIES = ["Travel", "Software", "Utilities", "Rent", "Equipment", "Marketing", "Misc"];
const STATUSES = ["Pending", "Approved", "Paid"];
const METHODS = ["Bank Transfer", "Credit Card", "UPI", "Cash", "Cheque"];

/** Company expenses (src/models/Expense.js). */
export const expenses = {
  key: "expenses",
  endpoint: "/expenses",
  title: "Expenses",
  singular: "Expense",
  createLabel: "Add expense",
  icon: Wallet,
  description: "Record and approve company spending.",
  searchFields: ["title", "category", "description"],
  titleKey: "title",
  defaultSort: { key: "date", dir: "desc" },
  columns: [
    { key: "title", label: "Expense", type: "primary", subtitle: "category" },
    { key: "amount", label: "Amount", type: "currency" },
    { key: "paymentMethod", label: "Paid via", hideBelow: "lg" },
    { key: "status", label: "Status", type: "badge" },
    { key: "date", label: "Date", type: "date" },
  ],
  filters: [
    { key: "category", label: "Category", options: CATEGORIES },
    { key: "status", label: "Status", options: STATUSES },
  ],
  defaults: { category: "Misc", status: "Pending", paymentMethod: "Bank Transfer" },
  fields: [
    { name: "title", label: "Title", required: true },
    { name: "amount", label: "Amount", type: "currency", required: true },
    { name: "category", label: "Category", type: "select", options: CATEGORIES, required: true },
    { name: "paymentMethod", label: "Payment method", type: "select", options: METHODS, required: true },
    { name: "status", label: "Status", type: "select", options: STATUSES, badge: true },
    { name: "date", label: "Date", type: "date" },
    { name: "description", label: "Description", type: "textarea", rows: 3 },
  ],
  validate: (v) => (v.amount !== "" && Number(v.amount) <= 0 ? { amount: "Amount must be greater than 0" } : {}),
  toPayload: (v) => ({ ...v, date: v.date || new Date().toISOString() }),
  summary: (rows) => {
    const total = rows.reduce((a, r) => a + (r.amount || 0), 0);
    const now = new Date();
    const month = rows.filter((r) => {
      const d = new Date(r.date || r.createdAt);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });
    const byCat = {};
    rows.forEach((r) => (byCat[r.category] = (byCat[r.category] || 0) + r.amount));
    const top = Object.entries(byCat).sort((a, b) => b[1] - a[1])[0];
    return [
      { label: "Total spent", value: formatCompactCurrency(total) },
      { label: "This month", value: formatCompactCurrency(month.reduce((a, r) => a + r.amount, 0)) },
      { label: "Awaiting approval", value: rows.filter((r) => r.status === "Pending").length },
      { label: "Top category", value: top ? top[0] : "—", hint: top ? formatCompactCurrency(top[1]) : undefined },
    ];
  },
};
