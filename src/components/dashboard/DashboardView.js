"use client";

import { useCallback, useEffect, useState } from "react";
import { FileText, GraduationCap, Inbox, Mail, RefreshCw } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { dashboardService } from "../../services/dashboard.service";
import { Button, Card, CardBody, CardHeader, ErrorState, PageHeader, Skeleton } from "../ui";
import { GrowthChart } from "./GrowthChart";
import { KpiCard } from "./KpiCard";
import { LeadStatus, QuickActions, RecentBlogs, RecentLeads } from "./Widgets";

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
            <KpiCard loading={!data} label="Leads" value={k?.leads} hint={k && `${k.newLeads} new`} icon={Inbox} href="/leads" />
            <KpiCard
              loading={!data}
              label="Subscribers"
              value={k?.subscribers}
              hint={k && `active · ${k.totalSubscribers} total`}
              icon={Mail}
              href="/subscribers"
            />
            <KpiCard
              loading={!data}
              label="Published blogs"
              value={k?.publishedBlogs}
              hint={k && `${k.draftBlogs} in draft`}
              icon={FileText}
              href="/blogs"
            />
            <KpiCard
              loading={!data}
              label="Open jobs"
              value={k?.openJobs}
              hint={k && `${k.totalJobs} total`}
              icon={GraduationCap}
              href="/jobs"
            />
          </div>

          <QuickActions />

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
            <Card className="xl:col-span-2">
              <CardHeader title="New leads and subscribers" description="Last 6 months" />
              <CardBody>{data ? <GrowthChart data={data.monthly} /> : <Skeleton className="h-[290px] w-full" />}</CardBody>
            </Card>
            {data ? <LeadStatus data={data.leadStatus} /> : <Skeleton className="h-80 rounded-2xl" />}
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {data ? (
              <>
                <RecentLeads leads={data.recentLeads} />
                <RecentBlogs blogs={data.recentBlogs} />
              </>
            ) : (
              [0, 1].map((i) => <Skeleton key={i} className="h-80 rounded-2xl" />)
            )}
          </div>
        </div>
      )}
    </>
  );
}
