/**
 * Registry of every admin module. To add a new module:
 *   1. Create config/resources/<name>.js (copy an existing one)
 *   2. Register it below
 *   3. Add a route: src/app/(panel)/<path>/page.js → <ResourcePage resource="<key>" />
 *   4. Add it to config/navigation.js
 */
import { blogs } from "./blogs";
import { coupons } from "./coupons";
import { employees } from "./employees";
import { expenses } from "./expenses";
import { invoices } from "./invoices";
import { jobs } from "./jobs";
import { leads } from "./leads";
import { orders } from "./orders";
import { portfolio } from "./portfolio";
import { projects } from "./projects";
import { salaries } from "./salaries";
import { sales } from "./sales";
import { services } from "./services";
import { subscribers } from "./subscribers";
import { testimonials } from "./testimonials";
import { users } from "./users";

export const resources = {
  leads,
  subscribers,
  blogs,
  portfolio,
  services,
  testimonials,
  jobs,
  projects,
  sales,
  invoices,
  expenses,
  employees,
  salaries,
  orders,
  coupons,
  users,
};

export function getResource(name) {
  const r = resources[name];
  if (!r) throw new Error(`Unknown admin resource "${name}"`);
  return r;
}
