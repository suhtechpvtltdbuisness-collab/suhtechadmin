import { Receipt } from "lucide-react";
import { formatCompactCurrency } from "../../utils/format";

const STATUSES = ["Draft", "Sent", "Pending", "Paid", "Overdue", "Cancelled"];
const DOC_TYPES = ["Invoice", "Quotation", "Proforma Invoice"];
const SERVICE_TYPES = ["One-Time Project", "AMC", "Weekly Deliverables", "Monthly Deliverables", "Project Updates", "Maintenance", "Consulting", "Custom"];
const CATEGORIES = ["Development", "Design", "Maintenance", "Support", "Consulting", "Infrastructure", "Testing", "Other"];
const UNITS = ["hours", "days", "weeks", "months", "items", "project", "user", "license"];

const round = (n) => Math.round((Number(n) || 0) * 100) / 100;

/** Invoices & quotations (src/models/Invoice.js). Totals are calculated live. */
export const invoices = {
  key: "invoices",
  endpoint: "/invoices",
  title: "Invoices",
  singular: "Invoice",
  createLabel: "New invoice",
  icon: Receipt,
  description: "Create invoices and quotations, and track payments.",
  searchFields: ["invoiceNumber", "clientName", "projectName", "clientEmail"],
  titleKey: "invoiceNumber",
  defaultSort: { key: "invoiceDate", dir: "desc" },
  columns: [
    { key: "invoiceNumber", label: "Invoice", type: "primary", subtitle: "clientName" },
    { key: "documentType", label: "Type", hideBelow: "xl" },
    { key: "total", label: "Amount", type: "currency" },
    { key: "status", label: "Status", type: "badge" },
    { key: "invoiceDate", label: "Issued", type: "date", hideBelow: "lg" },
    { key: "dueDate", label: "Due", type: "date" },
  ],
  filters: [
    { key: "status", label: "Status", options: STATUSES },
    { key: "documentType", label: "Type", options: DOC_TYPES },
  ],
  defaults: {
    documentType: "Invoice",
    serviceType: "One-Time Project",
    paymentTerms: "Net 30",
    status: "Draft",
    taxRate: 18,
    discount: 0,
    services: [{ description: "", serviceCategory: "Development", quantity: 1, unit: "project", rate: 0, amount: 0 }],
  },
  fields: [
    { type: "section", label: "Document" },
    { name: "invoiceNumber", label: "Invoice number", required: true, placeholder: "SUH/26/113" },
    { name: "documentType", label: "Document type", type: "select", options: DOC_TYPES },
    { name: "invoiceDate", label: "Invoice date", type: "date" },
    { name: "dueDate", label: "Due date", type: "date", required: true },
    { name: "validUntil", label: "Quote valid until", type: "date", showIf: (v) => v.documentType === "Quotation" },
    { name: "status", label: "Status", type: "select", options: STATUSES, badge: true },
    { type: "section", label: "Bill to" },
    { name: "clientName", label: "Client name", required: true },
    { name: "clientEmail", label: "Client email", type: "email", required: true },
    { name: "clientPhone", label: "Client phone", type: "tel", required: true },
    { name: "clientAddress", label: "Client address", required: true },
    { name: "projectName", label: "Project" },
    { name: "projectCode", label: "Project code" },
    { type: "section", label: "Line items" },
    { name: "serviceType", label: "Service type", type: "select", options: SERVICE_TYPES },
    { name: "paymentTerms", label: "Payment terms" },
    {
      name: "services",
      label: "Services",
      type: "repeater",
      itemLabel: "Line item",
      fields: [
        { name: "description", label: "Description", span: 6 },
        { name: "serviceCategory", label: "Category", type: "select", options: CATEGORIES, span: 3 },
        { name: "unit", label: "Unit", type: "select", options: UNITS, span: 3 },
        { name: "quantity", label: "Qty", type: "number", span: 2 },
        { name: "rate", label: "Rate", type: "currency", span: 2 },
        { name: "amount", label: "Amount", type: "currency", span: 2, readOnly: true },
      ],
      onRowChange: (row) => ({ ...row, amount: round((Number(row.quantity) || 0) * (Number(row.rate) || 0)) }),
    },
    { type: "section", label: "Totals", description: "Subtotal, GST and total are calculated automatically." },
    { name: "subtotal", label: "Subtotal", type: "currency", readOnly: true },
    { name: "discount", label: "Discount", type: "currency" },
    { name: "taxRate", label: "GST %", type: "number" },
    { name: "taxAmount", label: "GST amount", type: "currency", readOnly: true },
    { name: "total", label: "Grand total", type: "currency", readOnly: true },
    { type: "section", label: "Payment" },
    { name: "paymentDate", label: "Payment date", type: "date", showIf: (v) => v.status === "Paid" },
    { name: "paymentMethod", label: "Payment method", showIf: (v) => v.status === "Paid" },
    { name: "notes", label: "Notes", type: "textarea", rows: 2 },
    { name: "termsAndConditions", label: "Terms & conditions", type: "textarea", rows: 3 },
  ],
  compute: (v) => {
    const subtotal = round((v.services || []).reduce((a, s) => a + (Number(s.amount) || 0), 0));
    const taxable = Math.max(0, subtotal - (Number(v.discount) || 0));
    const taxAmount = round((taxable * (Number(v.taxRate) || 0)) / 100);
    return { ...v, subtotal, taxAmount, total: round(taxable + taxAmount) };
  },
  validate: (v) => (!(v.services || []).length ? { services: "Add at least one line item" } : {}),
  summary: (rows) => {
    const sumOf = (list) => list.reduce((a, r) => a + (r.total || 0), 0);
    const paid = rows.filter((r) => r.status === "Paid");
    const open = rows.filter((r) => ["Sent", "Pending", "Overdue"].includes(r.status));
    const overdue = rows.filter((r) => r.status === "Overdue");
    return [
      { label: "Total billed", value: formatCompactCurrency(sumOf(rows)), hint: `${rows.length} documents` },
      { label: "Paid", value: formatCompactCurrency(sumOf(paid)), hint: `${paid.length} invoices` },
      { label: "Outstanding", value: formatCompactCurrency(sumOf(open)), hint: `${open.length} invoices` },
      { label: "Overdue", value: overdue.length, hint: formatCompactCurrency(sumOf(overdue)) },
    ];
  },
};
