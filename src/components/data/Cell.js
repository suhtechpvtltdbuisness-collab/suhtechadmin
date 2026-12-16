"use client";

import { Star } from "lucide-react";
import { Avatar, Badge, StatusBadge, Switch } from "../ui";
import { assetUrl } from "../../services/config";
import { cn, formatCurrency, formatDate, formatNumber, formatRelative, getPath } from "../../utils/format";

/**
 * Renders one table cell from a column config. Column types:
 * primary | text | email | phone | badge | boolean | date | relative | currency | number | rating | tags | truncate | link
 * Optional: format(row) → string to compute the value.
 */
export function Cell({ column, row, onToggle }) {
  const value = column.format ? column.format(row) : getPath(row, column.key);

  switch (column.type) {
    case "primary": {
      const subtitle = column.subtitle ? (typeof column.subtitle === "function" ? column.subtitle(row) : getPath(row, column.subtitle)) : null;
      const image = column.image ? assetUrl(typeof column.image === "function" ? column.image(row) : getPath(row, column.image)) : null;
      return (
        <div className="flex min-w-0 items-center gap-3">
          {column.avatar && <Avatar name={String(value || "")} size="sm" />}
          {image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt="" className="size-10 shrink-0 rounded-lg border border-border object-cover" />
          )}
          <div className="min-w-0">
            <p className="truncate font-medium text-foreground">{value || "—"}</p>
            {subtitle && <p className="truncate text-xs text-muted-foreground">{subtitle}</p>}
          </div>
        </div>
      );
    }
    case "badge":
      return <StatusBadge value={value} map={column.tones} />;
    case "boolean": {
      const [on, off] = column.labels || ["Active", "Inactive"];
      if (column.toggle && onToggle) {
        return (
          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <Switch checked={!!value} onChange={(v) => onToggle(row, column.key, v)} />
            <span className="hidden text-xs text-muted-foreground xl:inline">{value ? on : off}</span>
          </div>
        );
      }
      return <Badge tone={value ? "green" : "gray"}>{value ? on : off}</Badge>;
    }
    case "date":
      return <span className="whitespace-nowrap text-muted-foreground">{formatDate(value)}</span>;
    case "relative":
      return <span className="whitespace-nowrap text-muted-foreground" title={formatDate(value)}>{formatRelative(value)}</span>;
    case "currency":
      return <span className="whitespace-nowrap font-medium tabular-nums text-foreground">{formatCurrency(value)}</span>;
    case "number":
      return <span className="tabular-nums">{formatNumber(value)}</span>;
    case "bytes":
      return <span className="whitespace-nowrap tabular-nums">{value >= 1048576 ? `${(value / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(value / 1024))} KB`}</span>;
    case "rating":
      return (
        <span className="flex items-center gap-0.5" aria-label={`${value} out of 5`}>
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} className={cn("size-3.5", i < value ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30")} />
          ))}
        </span>
      );
    case "tags": {
      const list = Array.isArray(value) ? value : [];
      if (!list.length) return <span className="text-muted-foreground">—</span>;
      return (
        <div className="flex flex-wrap gap-1">
          {list.slice(0, 3).map((t) => (
            <span key={t} className="rounded-md bg-secondary px-1.5 py-0.5 text-xs text-secondary-foreground">{t}</span>
          ))}
          {list.length > 3 && <span className="text-xs text-muted-foreground">+{list.length - 3}</span>}
        </div>
      );
    }
    case "truncate":
      return <p className="line-clamp-2 max-w-xs text-muted-foreground">{value || "—"}</p>;
    case "email":
      return value ? (
        <a href={`mailto:${value}`} onClick={(e) => e.stopPropagation()} className="text-foreground hover:text-primary hover:underline">
          {value}
        </a>
      ) : "—";
    case "phone":
      return value ? (
        <a href={`tel:${value}`} onClick={(e) => e.stopPropagation()} className="whitespace-nowrap hover:text-primary">
          {value}
        </a>
      ) : "—";
    case "mono":
      return <span className="font-mono text-xs text-foreground">{value || "—"}</span>;
    default:
      return <span className="text-foreground">{value == null || value === "" ? "—" : String(value)}</span>;
  }
}
