import { USE_MOCK } from "./config";
import { http, pickList } from "./http";
import { delay, mockDb } from "../mock/db";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const sum = (rows, fn) => rows.reduce((acc, r) => acc + (Number(fn(r)) || 0), 0);

/** Turns raw collections into everything the dashboard renders. */
function buildDashboard({ sales, invoices, expenses, projects, contacts, newsletter, employees, blogs }) {
  const paidInvoices = invoices.filter((i) => i.status === "Paid");
  const revenueRows = [
    ...sales.filter((s) => s.status !== "Pending").map((s) => ({ date: s.date || s.createdAt, amount: s.amount })),
    ...paidInvoices.map((i) => ({ date: i.paymentDate || i.invoiceDate || i.createdAt, amount: i.total })),
  ];
  const expenseRows = expenses.map((e) => ({ date: e.date || e.createdAt, amount: e.amount }));

  // Last 6 calendar months
  const now = new Date();
  const monthly = Array.from({ length: 6 }, (_, idx) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - idx), 1);
    const inMonth = (row) => {
      const x = new Date(row.date);
      return x.getFullYear() === d.getFullYear() && x.getMonth() === d.getMonth();
    };
    return {
      month: MONTHS[d.getMonth()],
      revenue: sum(revenueRows.filter(inMonth), (r) => r.amount),
      expenses: sum(expenseRows.filter(inMonth), (r) => r.amount),
    };
  });

  const statusOrder = ["Planning", "In Progress", "On Hold", "Completed", "Cancelled"];
  const projectStatus = statusOrder
    .map((label) => ({ label, value: projects.filter((p) => p.status === label).length }))
    .filter((s) => s.value > 0);

  const byDate = (a, b) => new Date(b.createdAt) - new Date(a.createdAt);
  const pendingInv = invoices.filter((i) => ["Pending", "Sent", "Overdue"].includes(i.status));
  const thisMonth = monthly[monthly.length - 1];
  const lastMonth = monthly[monthly.length - 2];
  const pct = (a, b) => (b ? Math.round(((a - b) / b) * 100) : null);

  return {
    kpis: {
      revenue: sum(revenueRows, (r) => r.amount),
      revenueChange: pct(thisMonth.revenue, lastMonth.revenue),
      expenses: sum(expenseRows, (r) => r.amount),
      activeProjects: projects.filter((p) => p.status === "In Progress").length,
      totalProjects: projects.length,
      leads: contacts.length,
      newLeads: contacts.filter((c) => !c.status || c.status === "New").length,
      subscribers: newsletter.filter((n) => n.isActive !== false).length,
      pendingInvoices: pendingInv.length,
      pendingAmount: sum(pendingInv, (i) => i.total),
      overdueInvoices: invoices.filter((i) => i.status === "Overdue").length,
      activeEmployees: employees.filter((e) => e.status === "Active").length,
      totalEmployees: employees.length,
      publishedBlogs: blogs.filter((b) => b.isPublished).length,
    },
    monthly,
    projectStatus,
    recentLeads: [...contacts].sort(byDate).slice(0, 5),
    recentInvoices: [...invoices].sort(byDate).slice(0, 5),
    activeProjectList: projects.filter((p) => p.status === "In Progress").slice(0, 4),
  };
}

const COLLECTIONS = {
  sales: "/sales",
  invoices: "/invoices",
  expenses: "/expenses",
  projects: "/projects",
  contacts: "/contact",
  newsletter: "/newsletter",
  employees: "/employees",
  blogs: "/blogs",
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
