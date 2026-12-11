"use client";

import { ArrowDown, ArrowUp, ArrowUpDown, Eye, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Cell } from "./Cell";
import { Skeleton } from "../ui";
import { cn } from "../../utils/format";

function Checkbox({ checked, indeterminate, onChange, label }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = !!indeterminate;
  }, [indeterminate]);
  return (
    <input
      ref={ref}
      type="checkbox"
      aria-label={label}
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      onClick={(e) => e.stopPropagation()}
      className="size-4 cursor-pointer rounded border-border accent-[var(--primary)]"
    />
  );
}

function RowMenu({ onView, onEdit, onDelete }) {
  const [pos, setPos] = useState(null); // fixed-position coords; null = closed
  const open = !!pos;
  const ref = useRef(null);
  const setOpen = (next) => {
    if (!next) return setPos(null);
    const rect = ref.current.getBoundingClientRect();
    const menuH = 132;
    const above = rect.bottom + menuH > window.innerHeight - 8;
    setPos({ top: above ? rect.top - menuH - 4 : rect.bottom + 4, left: Math.max(8, rect.right - 160) });
  };
  useEffect(() => {
    if (!open) return;
    const close = (e) => !ref.current?.contains(e.target) && setPos(null);
    const closeNow = () => setPos(null);
    document.addEventListener("mousedown", close);
    window.addEventListener("scroll", closeNow, true);
    window.addEventListener("resize", closeNow);
    return () => {
      document.removeEventListener("mousedown", close);
      window.removeEventListener("scroll", closeNow, true);
      window.removeEventListener("resize", closeNow);
    };
  }, [open]);

  const items = [
    onView && { label: "View details", icon: Eye, onClick: onView },
    onEdit && { label: "Edit", icon: Pencil, onClick: onEdit },
    onDelete && { label: "Delete", icon: Trash2, onClick: onDelete, danger: true },
  ].filter(Boolean);

  return (
    <div ref={ref} className="relative" onClick={(e) => e.stopPropagation()}>
      <button
        onClick={() => setOpen(!open)}
        className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
        aria-label="Row actions"
        aria-expanded={open}
      >
        <MoreHorizontal className="size-4" />
      </button>
      {open && (
        <div
          style={{ position: "fixed", top: pos.top, left: pos.left }}
          className="z-40 w-40 overflow-hidden rounded-xl border border-border bg-popover p-1 shadow-lg animate-in fade-in zoom-in-95"
        >
          {items.map(({ label, icon: Icon, onClick, danger }) => (
            <button
              key={label}
              onClick={() => {
                setOpen(false);
                onClick();
              }}
              className={cn(
                "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm hover:bg-muted",
                danger ? "text-red-600 dark:text-red-400" : "text-foreground"
              )}
            >
              <Icon className="size-4" />
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Responsive data table.
 * ≥ md: classic table with sortable headers.  < md: stacked cards.
 */
export function DataTable({
  columns,
  rows,
  loading,
  rowKey = "_id",
  sort,
  onSort,
  selected,
  onSelect,
  onRowClick,
  onView,
  onEdit,
  onDelete,
  onToggle,
  empty,
  pageSize = 10,
}) {
  const selectable = !!onSelect;
  const allIds = rows.map((r) => r[rowKey]);
  const allSelected = selectable && rows.length > 0 && allIds.every((id) => selected.has(id));
  const someSelected = selectable && allIds.some((id) => selected.has(id));
  const hasActions = onView || onEdit || onDelete;

  const toggleAll = (checked) => {
    const next = new Set(selected);
    allIds.forEach((id) => (checked ? next.add(id) : next.delete(id)));
    onSelect(next);
  };
  const toggleOne = (id, checked) => {
    const next = new Set(selected);
    checked ? next.add(id) : next.delete(id);
    onSelect(next);
  };

  if (!loading && rows.length === 0) return empty;

  const skeletonRows = Array.from({ length: Math.min(pageSize, 6) });
  const primary = columns.find((c) => c.type === "primary") || columns[0];
  const secondary = columns.filter((c) => c !== primary && !c.hideOnCard).slice(0, 4);

  return (
    <>
      {/* Desktop / tablet table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {selectable && (
                <th className="w-10 py-3 pl-5 pr-2">
                  <Checkbox checked={allSelected} indeterminate={!allSelected && someSelected} onChange={toggleAll} label="Select all" />
                </th>
              )}
              {columns.map((col) => {
                const sortable = col.sortable !== false && onSort;
                const active = sort?.key === (col.sortKey || col.key);
                const Icon = active ? (sort.dir === "asc" ? ArrowUp : ArrowDown) : ArrowUpDown;
                return (
                  <th
                    key={col.key}
                    className={cn("px-4 py-3 font-medium first:pl-5", col.hideBelow === "lg" && "hidden lg:table-cell", col.hideBelow === "xl" && "hidden xl:table-cell", col.align === "right" && "text-right")}
                    aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : undefined}
                  >
                    {sortable ? (
                      <button onClick={() => onSort(col.sortKey || col.key)} className="group inline-flex items-center gap-1 uppercase hover:text-foreground">
                        {col.label}
                        <Icon className={cn("size-3.5", active ? "opacity-100" : "opacity-0 group-hover:opacity-60")} />
                      </button>
                    ) : (
                      col.label
                    )}
                  </th>
                );
              })}
              {hasActions && <th className="w-14 py-3 pr-5" />}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading
              ? skeletonRows.map((_, i) => (
                  <tr key={i}>
                    {selectable && <td className="py-4 pl-5 pr-2"><Skeleton className="size-4" /></td>}
                    {columns.map((col, j) => (
                      <td key={col.key} className={cn("px-4 py-4 first:pl-5", col.hideBelow === "lg" && "hidden lg:table-cell", col.hideBelow === "xl" && "hidden xl:table-cell")}>
                        <Skeleton className={cn("h-4", j === 0 ? "w-40" : "w-20")} />
                      </td>
                    ))}
                    {hasActions && <td />}
                  </tr>
                ))
              : rows.map((row) => {
                  const id = row[rowKey];
                  const isSel = selectable && selected.has(id);
                  return (
                    <tr
                      key={id}
                      onClick={() => onRowClick?.(row)}
                      className={cn("transition-colors hover:bg-muted/40", onRowClick && "cursor-pointer", isSel && "bg-primary/5")}
                    >
                      {selectable && (
                        <td className="py-3 pl-5 pr-2">
                          <Checkbox checked={isSel} onChange={(c) => toggleOne(id, c)} label="Select row" />
                        </td>
                      )}
                      {columns.map((col) => (
                        <td
                          key={col.key}
                          className={cn(
                            "max-w-[280px] px-4 py-3 first:pl-5",
                            col.hideBelow === "lg" && "hidden lg:table-cell",
                            col.hideBelow === "xl" && "hidden xl:table-cell",
                            col.align === "right" && "text-right"
                          )}
                        >
                          <Cell column={col} row={row} onToggle={onToggle} />
                        </td>
                      ))}
                      {hasActions && (
                        <td className="py-3 pr-5 text-right">
                          <RowMenu
                            onView={onView && (() => onView(row))}
                            onEdit={onEdit && (() => onEdit(row))}
                            onDelete={onDelete && (() => onDelete(row))}
                          />
                        </td>
                      )}
                    </tr>
                  );
                })}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <ul className="divide-y divide-border md:hidden">
        {loading
          ? skeletonRows.map((_, i) => (
              <li key={i} className="space-y-3 p-4">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-3 w-1/2" />
              </li>
            ))
          : rows.map((row) => {
              const id = row[rowKey];
              const isSel = selectable && selected.has(id);
              return (
                <li
                  key={id}
                  onClick={() => onRowClick?.(row)}
                  className={cn("flex gap-3 p-4 active:bg-muted/50", isSel && "bg-primary/5")}
                >
                  {selectable && (
                    <div className="pt-1">
                      <Checkbox checked={isSel} onChange={(c) => toggleOne(id, c)} label="Select row" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <Cell column={primary} row={row} onToggle={onToggle} />
                    {secondary.length > 0 && (
                      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
                        {secondary.map((col) => (
                          <div key={col.key} className="min-w-0">
                            <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">{col.label}</dt>
                            <dd className="mt-0.5 truncate">
                              <Cell column={col} row={row} onToggle={onToggle} />
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                  {hasActions && (
                    <RowMenu
                      onView={onView && (() => onView(row))}
                      onEdit={onEdit && (() => onEdit(row))}
                      onDelete={onDelete && (() => onDelete(row))}
                    />
                  )}
                </li>
              );
            })}
      </ul>
    </>
  );
}
