import { http } from "./http";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LEAD_STATUSES = ["New", "Contacted", "Qualified", "Converted", "Lost"];

export const dashboardService = {
  async get() {
    const [stats, blogs] = await Promise.all([
      http("/admin/dashboard"),
      http("/admin/blogs", { params: { limit: 5, sortBy: "createdAt", order: "desc" } }),
    ]);
    const { content, leads } = stats;

    // The API only returns months that have leads; fill the last six.
    const now = new Date();
    const monthly = Array.from({ length: 6 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
      const hit = leads.monthly.find((m) => m.year === d.getFullYear() && m.month === d.getMonth() + 1);
      return { month: MONTHS[d.getMonth()], leads: hit?.leads || 0 };
    });

    return {
      leads,
      content,
      monthly,
      leadStatus: LEAD_STATUSES.map((label) => ({ label, value: leads.byStatus[label] || 0 })).filter((s) => s.value > 0),
      recentLeads: leads.recent,
      recentBlogs: blogs.items,
    };
  },
};
