import { USE_MOCK } from "./config";
import { http, pickList } from "./http";
import { delay, mockDb } from "../mock/db";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LEAD_STATUSES = ["New", "Contacted", "Qualified", "Converted", "Lost"];

/** Turns raw collections into everything the dashboard renders. */
function buildDashboard({ contacts, newsletter, blogs, jobs }) {
  const statusOf = (c) => c.status || "New";

  // Last 6 calendar months
  const now = new Date();
  const monthly = Array.from({ length: 6 }, (_, idx) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - idx), 1);
    const inMonth = (date) => {
      const x = new Date(date);
      return x.getFullYear() === d.getFullYear() && x.getMonth() === d.getMonth();
    };
    return {
      month: MONTHS[d.getMonth()],
      leads: contacts.filter((c) => inMonth(c.createdAt)).length,
      subscribers: newsletter.filter((n) => inMonth(n.subscribedAt || n.createdAt)).length,
    };
  });

  const byDate = (a, b) => new Date(b.createdAt) - new Date(a.createdAt);

  return {
    kpis: {
      leads: contacts.length,
      newLeads: contacts.filter((c) => statusOf(c) === "New").length,
      subscribers: newsletter.filter((n) => n.isActive !== false).length,
      totalSubscribers: newsletter.length,
      publishedBlogs: blogs.filter((b) => b.isPublished).length,
      draftBlogs: blogs.filter((b) => !b.isPublished).length,
      openJobs: jobs.filter((j) => j.isActive !== false).length,
      totalJobs: jobs.length,
    },
    monthly,
    leadStatus: LEAD_STATUSES.map((label) => ({ label, value: contacts.filter((c) => statusOf(c) === label).length })).filter(
      (s) => s.value > 0
    ),
    recentLeads: [...contacts].sort(byDate).slice(0, 5),
    recentBlogs: [...blogs].sort(byDate).slice(0, 5),
  };
}

const COLLECTIONS = {
  contacts: "/contact",
  newsletter: "/newsletter",
  blogs: "/blogs",
  jobs: "/jobs",
};

export const dashboardService = {
  async get() {
    if (USE_MOCK) {
      await delay(500);
      const data = Object.fromEntries(Object.keys(COLLECTIONS).map((k) => [k, mockDb.all(k)]));
      return buildDashboard(data);
    }
    // Real mode: pull each collection (failures fall back to empty so one broken
    // endpoint doesn't blank the whole dashboard).
    const entries = await Promise.all(
      Object.entries(COLLECTIONS).map(async ([k, endpoint]) => {
        try {
          return [k, pickList(await http(endpoint))];
        } catch {
          return [k, []];
        }
      })
    );
    return buildDashboard(Object.fromEntries(entries));
  },
};
