"use client";

import { Badge, StatusBadge } from "../ui";
import { assetUrl } from "../../services/config";
import { cn, formatCurrency, formatDate, getPath } from "../../utils/format";

function DetailValue({ field, value }) {
  const empty = <span className="text-muted-foreground">—</span>;
  if (value === undefined || value === null || value === "") return empty;

  switch (field.type) {
    case "date":
      return formatDate(value);
    case "currency":
      return <span className="tabular-nums">{formatCurrency(value)}</span>;
    case "switch":
      return <Badge tone={value ? "green" : "gray"}>{value ? "Yes" : "No"}</Badge>;
    case "select":
      return field.badge ? <StatusBadge value={value} /> : String(value);
    case "rating":
      return `${value} / 5`;
    case "tags":
      return Array.isArray(value) && value.length ? (
        <div className="flex flex-wrap gap-1.5">
          {value.map((t) => (
            <span key={t} className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">{t}</span>
          ))}
        </div>
      ) : empty;
    case "image":
      // eslint-disable-next-line @next/next/no-img-element
      return <img src={assetUrl(value)} alt="" className="max-h-48 rounded-lg border border-border object-cover" />;
    case "asset":
      return (
        <a href={assetUrl(value)} target="_blank" rel="noreferrer" className="break-all text-primary hover:underline">
          {assetUrl(value)}
        </a>
      );
    case "url":
      return (
        <a href={value} target="_blank" rel="noreferrer" className="break-all text-primary hover:underline">
          {value}
        </a>
      );
    case "email":
      return <a href={`mailto:${value}`} className="text-primary hover:underline">{value}</a>;
    case "repeater":
      if (!Array.isArray(value) || !value.length) return empty;
      return (
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-xs">
            <thead className="bg-muted/50 text-left text-muted-foreground">
              <tr>
                {field.fields.map((f) => (
                  <th key={f.name} className="px-3 py-2 font-medium">{f.label}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {value.map((row, i) => (
                <tr key={i}>
                  {field.fields.map((f) => (
                    <td key={f.name} className="px-3 py-2">
                      {f.type === "currency" ? formatCurrency(row[f.name]) : Array.isArray(row[f.name]) ? row[f.name].map((x) => x.title).join(", ") || "—" : String(row[f.name] ?? "—")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "password":
      return "••••••••";
    default:
      return <span className="whitespace-pre-wrap break-words">{String(value)}</span>;
  }
}

/** Read-only view of a record, grouped by the form's sections. */
export function ResourceDetail({ resource, record }) {
  const groups = [];
  let current = { title: null, fields: [] };
  resource.fields.forEach((f) => {
    if (f.type === "section") {
      if (current.fields.length) groups.push(current);
      current = { title: f.label, fields: [] };
    } else if (f.type !== "password" && (!f.showIf || f.showIf(record))) {
      current.fields.push(f);
    }
  });
  if (current.fields.length) groups.push(current);

  return (
    <div className="space-y-6">
      {groups.map((g, i) => (
        <section key={i}>
          {g.title && <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{g.title}</h3>}
          <dl className="grid grid-cols-1 gap-x-6 gap-y-4 rounded-xl border border-border p-4 sm:grid-cols-2">
            {g.fields.map((f) => {
              const wide = ["textarea", "richtext", "repeater", "image", "tags"].includes(f.type) || f.full;
              return (
                <div key={f.name} className={cn("min-w-0", wide && "sm:col-span-2")}>
                  <dt className="text-xs text-muted-foreground">{f.label}</dt>
                  <dd className="mt-1 text-sm text-foreground">
                    <DetailValue field={f} value={getPath(record, f.name)} />
                  </dd>
                </div>
              );
            })}
          </dl>
        </section>
      ))}
      <p className="text-xs text-muted-foreground">
        Created {formatDate(record.createdAt)}
        {record.updatedAt && record.updatedAt !== record.createdAt ? ` · Updated ${formatDate(record.updatedAt)}` : ""}
      </p>
    </div>
  );
}
