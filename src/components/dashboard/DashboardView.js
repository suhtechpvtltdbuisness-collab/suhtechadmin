"use client";

import { useCallback, useEffect, useState } from "react";
import { FolderKanban, IndianRupee, Inbox, Receipt, RefreshCw } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { dashboardService } from "../../services/dashboard.service";
import { Button, Card, CardBody, CardHeader, ErrorState, PageHeader, Skeleton } from "../ui";
import { formatCompactCurrency } from "../../utils/format";
import { KpiCard } from "./KpiCard";
import { RevenueChart } from "./RevenueChart";
import { ActiveProjects, ProjectStatus, QuickActions, RecentInvoices, RecentLeads } from "./Widgets";

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}

export function DashboardView() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await dashboardService.get());
    } catch (e) {
      setError(e.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const k = data?.kpis;
  const profit = data ? data.monthly.reduce((a, m) => a + m.revenue - m.expenses, 0) : 0;

  return (
    <>
      <PageHeader
        title={`${greeting()}, ${user?.name?.split(" ")[0] || "Admin"}`}
        description="Here's what's happening at SUH Tech today."
        actions={
          <Button variant="outline" onClick={load} loading={loading && !!data}>
            {!(loading && data) && <RefreshCw />} Refresh
          </Button>
        }
      />

      {error ? (
        <Card>
          <ErrorState message={error} onRetry={load} />
        </Card>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 xl:grid-cols-4 sm:gap-4">
            <KpiCard
              loading={!data}
              label="Total revenue"
              value={k && formatCompactCurrency(k.revenue)}
              change={k?.revenueChange}
              hint="vs last month"
              icon={IndianRupee}
              href="/sales"
            />
            <KpiCard
              loading={!data}
              label="Active projects"
              value={k?.activeProjects}
              hint={k && `${k.totalProjects} total`}
              icon={FolderKanban}
              href="/projects"
            />
            <KpiCard
              loading={!data}
              label="Leads"
              value={k?.leads}
              hint={k && `${k.newLeads} new · ${k.subscribers} subscribers`}
              icon={Inbox}
              href="/leads"
            />
            <KpiCard
              loading={!data}
              label="Unpaid invoices"
              value={k && formatCompactCurrency(k.pendingAmount)}
              hint={k && `${k.pendingInvoices} open · ${k.overdueInvoices} overdue`}
              icon={Receipt}
              href="/invoices"
            />
          </div>

          <QuickActions />

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
            <Card className="xl:col-span-2">
              <CardHeader
                title="Revenue vs expenses"
                description={data ? `Last 6 months · Net ${formatCompactCurrency(profit)}` : "Last 6 months"}
              />
              <CardBody>{data ? <RevenueChart data={data.monthly} /> : <Skeleton className="h-[290px] w-full" />}</CardBody>
            </Card>
            {data ? <ProjectStatus data={data.projectStatus} /> : <Skeleton className="h-80 rounded-2xl" />}
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
            {data ? (
              <>
                <RecentLeads leads={data.recentLeads} />
                <RecentInvoices invoices={data.recentInvoices} />
                <div className="lg:col-span-2 xl:col-span-1">
                  <ActiveProjects projects={data.activeProjectList} />
                </div>
              </>
            ) : (
              [0, 1, 2].map((i) => <Skeleton key={i} className="h-80 rounded-2xl" />)
            )}
          </div>
        </div>
      )}
    </>
  );
}
