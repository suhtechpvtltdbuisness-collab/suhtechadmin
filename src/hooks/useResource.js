"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createResourceService } from "../services/resource.service";
import { useDebounce } from "./useDebounce";

/**
 * List state for a resource: search, filters, sort, pagination + CRUD actions.
 * Every list screen in the admin uses this hook.
 */
export function useResource(resource, { pageSize: initialPageSize = 10 } = {}) {
  const service = useMemo(() => createResourceService(resource), [resource]);

  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState(resource.defaultSort || { key: "createdAt", dir: "desc" });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const debouncedSearch = useDebounce(search, 300);
  const requestId = useRef(0);

  const load = useCallback(async () => {
    const current = ++requestId.current;
    setLoading(true);
    setError(null);
    try {
      const res = await service.list({ search: debouncedSearch, filters, sort, page, pageSize });
      if (current !== requestId.current) return;
      // The last record of a page was deleted: step back instead of showing an empty page.
      if (!res.items.length && page > 1) return setPage(page - 1);
      setItems(res.items);
      setTotal(res.total);
    } catch (e) {
      if (current === requestId.current) setError(e.message || "Failed to load data");
    } finally {
      if (current === requestId.current) setLoading(false);
    }
  }, [service, debouncedSearch, filters, sort, page, pageSize]);

  useEffect(() => {
    load();
  }, [load]);

  // Reset to page 1 whenever the query changes.
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, filters, pageSize]);

  const setFilter = useCallback((key, value) => setFilters((f) => ({ ...f, [key]: value })), []);
  const clearFilters = useCallback(() => {
    setFilters({});
    setSearch("");
  }, []);

  const toggleSort = useCallback(
    (key) => setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" })),
    []
  );

  const create = useCallback(async (data) => {
    const row = await service.create(data);
    await load();
    return row;
  }, [service, load]);

  const update = useCallback(async (id, data) => {
    const row = await service.update(id, data);
    await load();
    return row;
  }, [service, load]);

  const setStatus = useCallback(async (id, data) => {
    await service.setStatus(id, data);
    await load();
  }, [service, load]);

  const remove = useCallback(async (ids) => {
    await service.remove(ids);
    await load();
  }, [service, load]);

  return {
    service,
    items,
    total,
    loading,
    error,
    reload: load,
    search,
    setSearch,
    filters,
    setFilter,
    clearFilters,
    sort,
    toggleSort,
    page,
    setPage,
    pageSize,
    setPageSize,
    create,
    update,
    setStatus,
    remove,
  };
}
