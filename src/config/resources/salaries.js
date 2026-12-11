import { Banknote } from "lucide-react";
import { formatCompactCurrency } from "../../utils/format";

const DEPARTMENTS = ["Development", "Design", "DevOps", "QA", "Management", "Sales", "Support", "Other"];
const n = (v) => Number(v) || 0;

/** Monthly payroll (src/models/EmployeeSalary.js). Net pay is calculated live. */
export const salaries = {
  key: "salaries",
  endpoint: "/employee-salary",
  title: "Payroll",
  singular: "Salary slip",
  createLabel: "Add salary",
  icon: Banknote,
  description: "Monthly salary payments with earnings and deductions.",
  searchFields: ["name", "employeeId", "role", "department"],
  titleKey: "name",
  defaultSort: { key: "paymentDate", dir: "desc" },
  columns: [
    { key: "name", label: "Employee", type: "primary", avatar: true, subtitle: (r) => `${r.employeeId} · ${r.role}` },
    { key: "department", label: "Department", hideBelow: "lg" },
    { key: "breakdown.basic", label: "Basic", type: "currency", hideBelow: "xl" },
    { key: "net", label: "Net pay", type: "currency" },
    { key: "status", label: "Status", type: "badge" },
    { key: "paymentDate", label: "Pay date", type: "date" },
  ],
  filters: [
    { key: "status", label: "Status", options: ["Pending", "Paid"] },
    { key: "department", label: "Department", options: DEPARTMENTS },
  ],
  defaults: {
    status: "Pending",
    paymentMode: "Bank Transfer",
    breakdown: { basic: 0, allowances: { HRA: 0, Special: 0 }, deductions: { PF: 0, Tax: 0 } },
    net: 0,
  },
  fields: [
    { type: "section", label: "Employee" },
    { name: "employeeId", label: "Employee ID", required: true },
    { name: "name", label: "Name", required: true },
    { name: "role", label: "Role", required: true },
    { name: "department", label: "Department", type: "select", options: DEPARTMENTS, required: true },
    { name: "phone", label: "Phone", type: "tel", required: true },
    { name: "email", label: "Email", type: "email" },
    { type: "section", label: "Earnings" },
    { name: "breakdown.basic", label: "Basic", type: "currency", required: true },
    { name: "breakdown.allowances.HRA", label: "HRA", type: "currency" },
    { name: "breakdown.allowances.Special", label: "Special allowance", type: "currency" },
    { type: "section", label: "Deductions" },
    { name: "breakdown.deductions.PF", label: "Provident fund", type: "currency" },
    { name: "breakdown.deductions.Tax", label: "TDS / Tax", type: "currency" },
    { name: "net", label: "Net pay", type: "currency", readOnly: true, hint: "Earnings − deductions" },
    { type: "section", label: "Payment" },
    { name: "paymentDate", label: "Payment date", type: "date", required: true },
    { name: "paymentMode", label: "Payment mode", type: "select", options: ["Bank Transfer", "UPI", "Cheque", "Cash"] },
    { name: "status", label: "Status", type: "select", options: ["Pending", "Paid"], badge: true },
  ],
  compute: (v) => {
    const b = v.breakdown || {};
    const earn = n(b.basic) + n(b.allowances?.HRA) + n(b.allowances?.Special);
    const ded = n(b.deductions?.PF) + n(b.deductions?.Tax);
    return { ...v, net: earn - ded };
  },
  summary: (rows) => {
    const total = rows.reduce((a, r) => a + n(r.net), 0);
    const pending = rows.filter((r) => r.status === "Pending");
    return [
      { label: "Total payroll", value: formatCompactCurrency(total), hint: `${rows.length} slips` },
      { label: "Paid", value: rows.filter((r) => r.status === "Paid").length },
      { label: "Pending", value: pending.length, hint: formatCompactCurrency(pending.reduce((a, r) => a + n(r.net), 0)) },
      { label: "Avg. net pay", value: formatCompactCurrency(rows.length ? total / rows.length : 0) },
    ];
  },
};
