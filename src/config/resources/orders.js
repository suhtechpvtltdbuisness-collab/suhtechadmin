import { ShoppingBag } from "lucide-react";
import { formatCompactCurrency } from "../../utils/format";

const STATUSES = ["pending", "processing", "shipped", "delivered", "cancelled"];

/** Store orders from the designer / shop (src/models/Order.js). Created by checkout, not by admins. */
export const orders = {
  key: "orders",
  endpoint: "/orders",
  title: "Orders",
  singular: "Order",
  icon: ShoppingBag,
  description: "Orders placed through the online store.",
  actions: { create: false },
  searchFields: ["orderNumber", "customer.name", "customer.email", "customer.phone"],
  titleKey: "orderNumber",
  columns: [
    { key: "orderNumber", label: "Order", type: "primary", subtitle: "customer.name" },
    { key: "customer.email", label: "Email", type: "email", hideBelow: "xl" },
    { key: "items", label: "Items", sortable: false, hideBelow: "lg", format: (r) => `${(r.items || []).reduce((a, i) => a + (i.quantity || 0), 0)} item(s)` },
    { key: "total", label: "Total", type: "currency" },
    { key: "status", label: "Status", type: "badge" },
    { key: "createdAt", label: "Placed", type: "relative" },
  ],
  filters: [{ key: "status", label: "Status", options: STATUSES.map((s) => ({ value: s, label: s[0].toUpperCase() + s.slice(1) })) }],
  fields: [
    { type: "section", label: "Order" },
    { name: "orderNumber", label: "Order number", readOnly: true },
    { name: "status", label: "Status", type: "select", options: STATUSES, badge: true },
    { name: "couponCode", label: "Coupon used", readOnly: true },
    { type: "section", label: "Customer" },
    { name: "customer.name", label: "Name" },
    { name: "customer.email", label: "Email", type: "email" },
    { name: "customer.phone", label: "Phone", type: "tel" },
    { name: "customer.address.city", label: "City" },
    { name: "customer.address.postal_code", label: "PIN code" },
    { type: "section", label: "Items & payment" },
    {
      name: "items",
      label: "Items",
      type: "repeater",
      itemLabel: "Item",
      fields: [
        { name: "name", label: "Product", span: 4 },
        { name: "quantity", label: "Qty", type: "number", span: 1 },
        { name: "price", label: "Price", type: "currency", span: 1 },
      ],
    },
    { name: "subtotal", label: "Subtotal", type: "currency", readOnly: true },
    { name: "discount", label: "Discount", type: "currency", readOnly: true },
    { name: "total", label: "Total", type: "currency", readOnly: true },
  ],
  summary: (rows) => {
    const valid = rows.filter((r) => r.status !== "cancelled");
    return [
      { label: "Orders", value: rows.length },
      { label: "Revenue", value: formatCompactCurrency(valid.reduce((a, r) => a + (r.total || 0), 0)) },
      { label: "To fulfil", value: rows.filter((r) => ["pending", "processing"].includes(r.status)).length },
      { label: "Delivered", value: rows.filter((r) => r.status === "delivered").length },
    ];
  },
};
