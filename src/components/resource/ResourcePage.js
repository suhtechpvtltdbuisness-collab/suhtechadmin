"use client";

import { Download, Pencil, Plus, Search, SlidersHorizontal, Trash2, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { getResource } from "../../config/resources";
import { useResource } from "../../hooks/useResource";
import { useToast } from "../../context/ToastContext";
import { DataTable } from "../data/DataTable";
import { Pagination } from "../data/Pagination";
import { ResourceDetail } from "./ResourceDetail";
import { initialValues, ResourceForm } from "./ResourceForm";
import { UploadButton } from "./UploadButton";
import { Button, Card, ConfirmDialog, Drawer, EmptyState, ErrorState, Input, PageHeader, Select } from "../ui";
import { cn, exportCsv, getPath, setPath } from "../../utils/format";

/**
 * Request body built from the form fields only, so server-managed values
 * (id, views, timestamps) are never sent back. Blank emails, dates and numbers
 * are omitted on create and sent as null on edit (the API rejects "").
 */
function toPayload(resource, values, isEdit) {
  let out = {};
  resource.fields.forEach((f) => {
    if (f.type === "section" || f.readOnly) return;
    let v = getPath(values, f.name);
    if (v === undefined) return;
    if (v === "" || v === null) {
      if (!isEdit) return;
      if (["email", "date", "number"].includes(f.type)) v = null;
    }
    out = setPath(out, f.name, v);
  });
  return out;
}

function SummaryCards({ items }) {
  if (!items?.length) return null;
  return (
    <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((s) => (
        <Card key={s.label} className="p-4">
          <p className="text-xs font-medium text-muted-foreground">{s.label}</p>
          <p className="mt-1.5 text-xl font-semibold tabular-nums text-foreground sm:text-2xl">{s.value}</p>
          {s.hint && <p className="mt-0.5 truncate text-xs text-muted-foreground">{s.hint}</p>}
        </Card>
      ))}
    </div>
  );
}

/**
 * Full CRUD screen for any resource in config/resources.
 * Usage in a route: <ResourcePage resource="blogs" />
 */
export function ResourcePage({ resource: resourceKey }) {
  const resource = getResource(resourceKey);
  const toast = useToast();
  const list = useResource(resource);
  const { actions = {} } = resource;
  const canCreate = actions.create !== false;
  const canEdit = actions.edit !== false;
  const canDelete = actions.delete !== false;

  const [selected, setSelected] = useState(new Set());
  const [formState, setFormState] = useState(null); // { mode: 'create'|'edit', record? }
  const [viewing, setViewing] = useState(null);
  const [deleting, setDeleting] = useState(null); // array of ids
  const [busy, setBusy] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [summaryRows, setSummaryRows] = useState(null);

  // Summary cards use the whole collection, refreshed after each change.
  const refreshSummary = useCallback(() => {
    if (!resource.summary) return;
    list.service.all().then(setSummaryRows).catch(() => setSummaryRows(null));
  }, [resource, list.service]);
  useEffect(refreshSummary, [refreshSummary]);
  const summary = useMemo(() => (summaryRows && resource.summary ? resource.summary(summaryRows) : null), [summaryRows, resource]);

  useEffect(() => setSelected(new Set()), [list.page, list.filters, list.search]);

  const activeFilterCount = Object.values(list.filters).filter((v) => v !== "" && v != null).length;
  const formId = `${resource.key}-form`;

  const handleSave = async (values) => {
    setBusy(true);
    try {
      const payload = toPayload(resource, values, formState.mode === "edit");
      if (formState.mode === "edit") {
        await list.update(formState.record.id, payload);
        toast.success(`${resource.singular} updated`);
      } else {
        await list.create(payload);
        toast.success(`${resource.singular} created`);
      }
      setFormState(null);
      refreshSummary();
    } catch (e) {
      toast.error(e.message || "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    setBusy(true);
    try {
      await list.remove(deleting);
      toast.success(deleting.length > 1 ? `${deleting.length} ${resource.title.toLowerCase()} deleted` : `${resource.singular} deleted`);
      setSelected(new Set());
      setDeleting(null);
      setViewing(null);
      refreshSummary();
    } catch (e) {
      toast.error(e.message || "Delete failed");
    } finally {
      setBusy(false);
    }
  };

  const handleToggle = async (row, key, value) => {
    try {
      await list.setStatus(row.id, { [key]: value });
      toast.success("Updated");
      refreshSummary();
    } catch (e) {
      toast.error(e.message || "Update failed");
    }
  };

  const handleExport = async () => {
    try {
      const rows = await list.service.all();
      const cols = resource.exportColumns || resource.columns.map((c) => ({ key: c.key, label: c.label }));
      exportCsv(resource.key, cols, rows);
    } catch (e) {
      toast.error(e.message || "Export failed");
    }
  };

  const titleOf = (row) =>
    (typeof resource.titleKey === "function" ? resource.titleKey(row) : getPath(row, resource.titleKey || resource.columns[0].key)) ||
    resource.singular;

  return (
    <>
      <PageHeader
        title={resource.title}
        description={resource.description}
        actions={
          <>
            <Button variant="outline" onClick={handleExport}>
              <Download /> <span className="hidden sm:inline">Export</span>
            </Button>
            {resource.upload && (
              <UploadButton
                onUploaded={() => {
                  list.reload();
                  refreshSummary();
                }}
              />
            )}
            {canCreate && (
              <Button onClick={() => setFormState({ mode: "create" })}>
                <Plus /> {resource.createLabel || `Add ${resource.singular}`}
              </Button>
            )}
          </>
        }
      />

      <SummaryCards items={summary} />

      <Card className="overflow-hidden">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b border-border p-3 sm:p-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={list.search}
                onChange={(e) => list.setSearch(e.target.value)}
                placeholder={resource.searchPlaceholder || `Search ${resource.title.toLowerCase()}…`}
                className="pl-9"
                aria-label="Search"
              />
            </div>
            {resource.filters?.length > 0 && (
              <Button variant="outline" className="lg:hidden" onClick={() => setShowFilters((s) => !s)} aria-expanded={showFilters}>
                <SlidersHorizontal />
                {activeFilterCount > 0 && (
                  <span className="grid size-5 place-items-center rounded-full bg-primary text-[10px] text-primary-foreground">{activeFilterCount}</span>
                )}
              </Button>
            )}
            {resource.filters?.length > 0 && (
              <div className="hidden gap-2 lg:flex">
                {resource.filters.map((f) => (
                  <div key={f.key} className="w-44">
                    <Select value={list.filters[f.key] ?? ""} onChange={(e) => list.setFilter(f.key, e.target.value)} placeholder={`All ${f.label.toLowerCase()}`} aria-label={f.label}>
                      {f.options.map((o) => {
                        const opt = typeof o === "object" ? o : { value: o, label: o };
                        return <option key={String(opt.value)} value={String(opt.value)}>{opt.label}</option>;
                      })}
                    </Select>
                  </div>
                ))}
              </div>
            )}
            {(activeFilterCount > 0 || list.search) && (
              <Button variant="ghost" className="hidden sm:inline-flex" onClick={list.clearFilters}>
                <X /> Clear
              </Button>
            )}
          </div>

          {showFilters && resource.filters?.length > 0 && (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:hidden">
              {resource.filters.map((f) => (
                <Select key={f.key} value={list.filters[f.key] ?? ""} onChange={(e) => list.setFilter(f.key, e.target.value)} placeholder={`All ${f.label.toLowerCase()}`} aria-label={f.label}>
                  {f.options.map((o) => {
                    const opt = typeof o === "object" ? o : { value: o, label: o };
                    return <option key={String(opt.value)} value={String(opt.value)}>{opt.label}</option>;
                  })}
                </Select>
              ))}
              {activeFilterCount > 0 && (
                <Button variant="ghost" size="sm" onClick={list.clearFilters} className="justify-self-start">
                  <X /> Clear filters
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Bulk action bar */}
        {selected.size > 0 && (
          <div className="flex items-center justify-between gap-3 border-b border-border bg-primary/5 px-4 py-2.5 text-sm sm:px-5">
            <span className="font-medium text-foreground">{selected.size} selected</span>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={() => setSelected(new Set())}>Cancel</Button>
              {canDelete && (
                <Button variant="danger" size="sm" onClick={() => setDeleting([...selected])}>
                  <Trash2 /> Delete
                </Button>
              )}
            </div>
          </div>
        )}

        {list.error ? (
          <ErrorState message={list.error} onRetry={list.reload} />
        ) : (
          <DataTable
            columns={resource.columns}
            rows={list.items}
            loading={list.loading}
            sort={list.sort}
            onSort={list.toggleSort}
            selected={selected}
            onSelect={canDelete ? setSelected : undefined}
            onRowClick={(row) => setViewing(row)}
            onView={(row) => setViewing(row)}
            onEdit={canEdit ? (row) => setFormState({ mode: "edit", record: row }) : undefined}
            onDelete={canDelete ? (row) => setDeleting([row.id]) : undefined}
            onToggle={handleToggle}
            pageSize={list.pageSize}
            empty={
              <EmptyState
                icon={resource.icon}
                title={list.search || activeFilterCount ? "No matching results" : `No ${resource.title.toLowerCase()} yet`}
                description={list.search || activeFilterCount ? "Try a different search or clear the filters." : resource.emptyText}
                action={
                  list.search || activeFilterCount ? (
                    <Button variant="outline" onClick={list.clearFilters}>Clear filters</Button>
                  ) : canCreate ? (
                    <Button onClick={() => setFormState({ mode: "create" })}>
                      <Plus /> Add {resource.singular}
                    </Button>
                  ) : null
                }
              />
            }
          />
        )}

        {!list.error && list.total > 0 && (
          <Pagination
            page={list.page}
            pageSize={list.pageSize}
            total={list.total}
            onPageChange={list.setPage}
            onPageSizeChange={list.setPageSize}
          />
        )}
      </Card>

      {/* Create / edit */}
      <Drawer
        open={!!formState}
        onClose={() => !busy && setFormState(null)}
        title={formState?.mode === "edit" ? `Edit ${resource.singular}` : `New ${resource.singular}`}
        description={formState?.mode === "edit" ? titleOf(formState.record) : resource.formDescription}
        footer={
          <>
            <Button variant="outline" onClick={() => setFormState(null)} disabled={busy}>Cancel</Button>
            <Button type="submit" form={formId} loading={busy}>
              {formState?.mode === "edit" ? "Save changes" : `Create ${resource.singular}`}
            </Button>
          </>
        }
      >
        {formState && (
          <ResourceForm
            key={formState.record?.id || "new"}
            resource={resource}
            formId={formId}
            initial={initialValues(resource, formState.record)}
            onSubmit={handleSave}
          />
        )}
      </Drawer>

      {/* View */}
      <Drawer
        open={!!viewing}
        onClose={() => setViewing(null)}
        title={viewing ? titleOf(viewing) : ""}
        description={`${resource.singular} details`}
        width="max-w-xl"
        footer={
          viewing && (
            <>
              {canDelete && (
                <Button variant="danger-ghost" className={cn("sm:mr-auto")} onClick={() => setDeleting([viewing.id])}>
                  <Trash2 /> Delete
                </Button>
              )}
              {canEdit && (
                <Button
                  onClick={() => {
                    setFormState({ mode: "edit", record: viewing });
                    setViewing(null);
                  }}
                >
                  <Pencil /> Edit
                </Button>
              )}
            </>
          )
        }
      >
        {viewing && <ResourceDetail resource={resource} record={viewing} />}
      </Drawer>

      <ConfirmDialog
        open={!!deleting}
        onClose={() => !busy && setDeleting(null)}
        onConfirm={handleDelete}
        loading={busy}
        title={deleting?.length > 1 ? `Delete ${deleting.length} ${resource.title.toLowerCase()}?` : `Delete this ${resource.singular.toLowerCase()}?`}
        message="This will permanently remove the record. This action cannot be undone."
      />
    </>
  );
}
