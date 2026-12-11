import { TicketPercent } from "lucide-react";

/** Discount codes (src/models/Coupon.js). */
export const coupons = {
  key: "coupons",
  endpoint: "/coupons",
  title: "Coupons",
  singular: "Coupon",
  createLabel: "New coupon",
  icon: TicketPercent,
  description: "Discount codes for the online store.",
  searchFields: ["code"],
  titleKey: "code",
  columns: [
    { key: "code", label: "Code", type: "primary", subtitle: (r) => (r.type === "percentage" ? `${r.value}% off` : `₹${r.value} off`) },
    { key: "minPurchase", label: "Min. order", type: "currency", hideBelow: "lg" },
    { key: "usedCount", label: "Used", format: (r) => `${r.usedCount || 0}${r.usageLimit ? ` / ${r.usageLimit}` : ""}` },
    { key: "validUntil", label: "Expires", type: "date" },
    { key: "isActive", label: "Active", type: "boolean", toggle: true },
  ],
  filters: [{ key: "isActive", label: "Status", options: [{ value: true, label: "Active" }, { value: false, label: "Inactive" }] }],
  defaults: { type: "percentage", isActive: true, usedCount: 0 },
  fields: [
    { name: "code", label: "Code", required: true, placeholder: "DIWALI20", hint: "Customers type this at checkout." },
    { name: "type", label: "Discount type", type: "select", options: [{ value: "percentage", label: "Percentage (%)" }, { value: "fixed", label: "Fixed amount (₹)" }], required: true },
    { name: "value", label: "Discount value", type: "number", required: true },
    { name: "maxDiscount", label: "Max discount", type: "currency", showIf: (v) => v.type === "percentage" },
    { name: "minPurchase", label: "Minimum order", type: "currency" },
    { name: "usageLimit", label: "Usage limit", type: "number", hint: "Leave empty for unlimited." },
    { name: "validFrom", label: "Valid from", type: "date" },
    { name: "validUntil", label: "Valid until", type: "date" },
    { name: "isActive", label: "Active", type: "switch" },
  ],
  toPayload: (v) => ({ ...v, code: String(v.code || "").toUpperCase().trim() }),
  validate: (v) => {
    if (v.type === "percentage" && Number(v.value) > 100) return { value: "Percentage can't exceed 100" };
    if (v.validFrom && v.validUntil && new Date(v.validUntil) < new Date(v.validFrom)) return { validUntil: "End date must be after start date" };
    return {};
  },
};
