import { LayoutDashboard, Settings } from "lucide-react";
import { resources } from "./resources";

const item = (href, resourceKey, label) => {
  const r = resources[resourceKey];
  return { href, label: label || r.title, icon: r.icon };
};

/** Sidebar structure. `href` must match a route under src/app/(panel). */
export const navigation = [
  {
    label: "Overview",
    items: [{ href: "/", label: "Dashboard", icon: LayoutDashboard, exact: true }],
  },
  {
    label: "CRM",
    items: [item("/leads", "leads"), item("/subscribers", "subscribers")],
  },
  {
    label: "Website",
    items: [
      item("/blogs", "blogs"),
      item("/portfolio", "portfolio"),
      item("/services", "services"),
      item("/testimonials", "testimonials"),
      item("/jobs", "jobs", "Careers"),
    ],
  },
  {
    label: "Business",
    items: [
      item("/projects", "projects"),
      item("/sales", "sales"),
      item("/invoices", "invoices"),
      item("/expenses", "expenses"),
    ],
  },
  {
    label: "Team",
    items: [item("/employees", "employees"), item("/payroll", "salaries")],
  },
  {
    label: "Store",
    items: [item("/orders", "orders"), item("/coupons", "coupons")],
  },
  {
    label: "System",
    items: [item("/users", "users"), { href: "/settings", label: "Settings", icon: Settings }],
  },
];

export const flatNavigation = navigation.flatMap((g) => g.items.map((i) => ({ ...i, group: g.label })));

export function isActive(pathname, navItem) {
  return navItem.exact ? pathname === navItem.href : pathname === navItem.href || pathname.startsWith(`${navItem.href}/`);
}
