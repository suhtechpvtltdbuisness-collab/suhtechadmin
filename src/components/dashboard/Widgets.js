import Link from "next/link";
import { ArrowRight, Briefcase, FileText, Layers, PanelsTopLeft } from "lucide-react";
import { Avatar, Card, CardHeader, EmptyState, StatusBadge } from "../ui";
import { formatDate, formatRelative } from "../../utils/format";

function ViewAll({ href }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
      View all <ArrowRight className="size-3.5" />
    </Link>
  );
}

/** Horizontal bars: lead count per status (single hue — it's magnitude). */
export function LeadStatus({ data }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const total = data.reduce((a, d) => a + d.value, 0);
  return (
    <Card className="h-full">
      <CardHeader title="Leads by status" description={`${total} leads in total`} action={<ViewAll href="/leads" />} />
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
        {!data.length && <p className="text-sm text-muted-foreground">No leads yet.</p>}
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

export function RecentBlogs({ blogs }) {
  return (
    <Card className="h-full">
      <CardHeader title="Latest blog posts" description="Newest first" action={<ViewAll href="/blogs" />} />
      {blogs.length ? (
        <ul className="divide-y divide-border">
          {blogs.map((b) => (
            <li key={b._id} className="flex items-center gap-3 px-4 py-3 sm:px-5">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{b.title}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {[b.category, formatDate(b.createdAt)].filter(Boolean).join(" · ")}
                </p>
              </div>
              <StatusBadge value={b.isPublished ? "Published" : "Draft"} />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title="No blog posts yet" className="py-10" />
      )}
    </Card>
  );
}

const QUICK = [
  { href: "/content", label: "Edit page content", icon: PanelsTopLeft },
  { href: "/blogs", label: "Write a blog", icon: FileText },
  { href: "/portfolio", label: "Update portfolio", icon: Briefcase },
  { href: "/services", label: "Edit services", icon: Layers },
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
