import Link from "next/link";
import { Card, Skeleton } from "../ui";
import { cn } from "../../utils/format";

export function KpiCard({ label, value, hint, icon: Icon, href, loading }) {
  const body = (
    <Card className={cn("h-full p-4 transition-colors sm:p-5", href && "hover:border-primary/40")}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        {Icon && (
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
            <Icon className="size-[18px]" />
          </span>
        )}
      </div>
      {loading ? (
        <>
          <Skeleton className="mt-2 h-8 w-28" />
          <Skeleton className="mt-2 h-3 w-20" />
        </>
      ) : (
        <>
          <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums text-foreground sm:text-[28px]">{value}</p>
          <div className="mt-1 flex items-center gap-1.5 text-xs">
            {hint && <span className="truncate text-muted-foreground">{hint}</span>}
          </div>
        </>
      )}
    </Card>
  );
  return href ? (
    <Link href={href} className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      {body}
    </Link>
  ) : (
    body
  );
}
