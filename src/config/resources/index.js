/**
 * Registry of every admin module. To add a new module:
 *   1. Create config/resources/<name>.js (copy an existing one)
 *   2. Register it below
 *   3. Add a route: src/app/(panel)/<path>/page.js → <ResourcePage resource="<key>" />
 *   4. Add it to config/navigation.js
 */
import { blogs } from "./blogs";
import { faqs } from "./faqs";
import { heroes } from "./heroes";
import { jobs } from "./jobs";
import { leads } from "./leads";
import { media } from "./media";
import { pages } from "./pages";
import { portfolio } from "./portfolio";
import { services } from "./services";
import { subscribers } from "./subscribers";
import { testimonials } from "./testimonials";

export const resources = { leads, subscribers, heroes, pages, blogs, portfolio, services, testimonials, faqs, jobs, media };

export function getResource(name) {
  const r = resources[name];
  if (!r) throw new Error(`Unknown admin resource "${name}"`);
  return r;
}
