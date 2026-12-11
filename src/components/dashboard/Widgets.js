import Link from "next/link";
import { ArrowRight, FileText, FolderKanban, Receipt, UserPlus } from "lucide-react";
import { Avatar, Card, CardHeader, EmptyState, StatusBadge } from "../ui";
import { formatCurrency, formatDate, formatRelative } from "../../utils/format";

function ViewAll({ href }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
      View all <ArrowRight className="size-3.5" />
    </Link>
  );
}

/** Horizontal bars: project count per status (single hue — it's magnitude). */
export function ProjectStatus({ data }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const total = data.reduce((a, d) => a + d.value, 0);
  return (
    <Card className="h-full">
      <CardHeader title="Projects by status" description={`${total} projects in total`} action={<ViewAll href="/projects" />} />
      <ul className="space-y-4 p-4 sm:p-5">
        {data.map((d) => (
          <li key={d.label}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="text-foreground">{d.label}</span>
              <span className="font-medium tabular-nums text-foreground">{d.value}</span>
            </div>
            <div className="h-2 rounded-full bg-muted">
              <div className="h-2 rounded-full bg-[#257de0] dark:bg-[#338ced]" style={{ width: `${(d.value / max) * 100}%` }} />
            </div>
          </li>
        ))}
        {!data.length && <p className="text-sm text-muted-foreground">No projects yet.</p>}
      </ul>
    </Card>
  );
}

export function RecentLeads({ leads }) {
  return (
    <Card className="h-full">
      <CardHeader title="Latest leads" description="Most recent enquiries" action={<ViewAll href="/leads" />} />
      {leads.length ? (
        <ul className="divide-y divide-border">
          {leads.map((l) => (
            <li key={l._id} className="flex items-start gap-3 px-4 py-3 sm:px-5">
              <Avatar name={l.name} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-medium text-foreground">{l.name}</p>
                  <span className="shrink-0 text-xs text-muted-foreground">{formatRelative(l.createdAt)}</span>
                </div>
                <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{l.message}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title="No leads yet" className="py-10" />
      )}
    </Card>
  );
}

export function RecentInvoices({ invoices }) {
  return (
    <Card className="h-full">
      <CardHeader title="Recent invoices" action={<ViewAll href="/invoices" />} />
      {invoices.length ? (
        <ul className="divide-y divide-border">
          {invoices.map((inv) => (
            <li key={inv._id} className="flex items-center gap-3 px-4 py-3 sm:px-5">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{inv.clientName}</p>
                <p className="text-xs text-muted-foreground">
                  {inv.invoiceNumber} · Due {formatDate(inv.dueDate)}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-sm font-medium tabular-nums text-foreground">{formatCurrency(inv.total)}</span>
                <StatusBadge value={inv.status} />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title="No invoices yet" className="py-10" />
      )}
    </Card>
  );
}

export function ActiveProjects({ projects }) {
  return (
    <Card className="h-full">
      <CardHeader title="Active projects" description="Budget used so far" action={<ViewAll href="/projects" />} />
      {projects.length ? (
        <ul className="divide-y divide-border">
          {projects.map((p) => {
            const pct = p.budget ? Math.min(100, Math.round(((p.spentAmount || 0) / p.budget) * 100)) : 0;
            return (
              <li key={p._id} className="px-4 py-3.5 sm:px-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">{p.projectName}</p>
                    <p className="truncate text-xs text-muted-foreground">{p.clientName} · due {formatDate(p.endDate)}</p>
                  </div>
                  <span className="shrink-0 text-sm font-medium tabular-nums text-foreground">{pct}%</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-muted">
                  <div className="h-1.5 rounded-full bg-primary" style={{ width: `${pct}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <EmptyState title="No active projects" className="py-10" />
      )}
    </Card>
  );
}

const QUICK = [
  { href: "/invoices", label: "New invoice", icon: Receipt },
  { href: "/blogs", label: "Write a blog", icon: FileText },
  { href: "/projects", label: "Add project", icon: FolderKanban },
  { href: "/employees", label: "Add employee", icon: UserPlus },
];

export function QuickActions() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {QUICK.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-primary/5"
        >
          <Icon className="size-4 text-primary" /> {label}
        </Link>
      ))}
    </div>
  );
}
