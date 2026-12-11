import { cn } from "../../utils/format";

const TONES = {
  gray: "bg-muted text-muted-foreground ring-border",
  blue: "bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-500/10 dark:text-blue-300 dark:ring-blue-400/20",
  green: "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-400/20",
  amber: "bg-amber-50 text-amber-800 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-400/20",
  red: "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-500/10 dark:text-red-300 dark:ring-red-400/20",
  violet: "bg-violet-50 text-violet-700 ring-violet-600/20 dark:bg-violet-500/10 dark:text-violet-300 dark:ring-violet-400/20",
};

const DOTS = {
  gray: "bg-muted-foreground",
  blue: "bg-blue-500",
  green: "bg-emerald-500",
  amber: "bg-amber-500",
  red: "bg-red-500",
  violet: "bg-violet-500",
};

/** Common status words → tone, so most configs don't need their own map. */
const AUTO_TONE = {
  active: "green", paid: "green", completed: "green", delivered: "green", published: "green", converted: "green", approved: "blue",
  "in progress": "blue", sent: "blue", processing: "blue", shipped: "violet", contacted: "blue", qualified: "violet",
  pending: "amber", planning: "amber", draft: "gray", "on hold": "amber", "on leave": "amber", new: "violet",
  overdue: "red", cancelled: "red", terminated: "red", lost: "red", inactive: "gray", resigned: "gray",
  admin: "violet", employee: "gray",
};

export function toneFor(value, map) {
  if (map && map[value]) return map[value];
  return AUTO_TONE[String(value ?? "").toLowerCase()] || "gray";
}

export function Badge({ tone = "gray", children, dot = true, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ring-1 ring-inset capitalize",
        TONES[tone],
        className
      )}
    >
      {dot && <span className={cn("size-1.5 rounded-full", DOTS[tone])} />}
      {children}
    </span>
  );
}

export function StatusBadge({ value, map }) {
  if (value == null || value === "") return <span className="text-muted-foreground">—</span>;
  return <Badge tone={toneFor(value, map)}>{value}</Badge>;
}
