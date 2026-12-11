import { API_BASE_URL, TOKEN_STORAGE_KEY } from "./config";

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

/**
 * Thin fetch wrapper used by every admin service.
 * Adds base URL, JSON headers and the Bearer token; throws ApiError on failure.
 */
export async function http(path, { method = "GET", body, params, headers = {} } = {}) {
  const url = new URL(`${API_BASE_URL}${path}`, typeof window !== "undefined" ? window.location.origin : "http://localhost");
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, v);
    });
  }

  const token = getToken();
  const res = await fetch(url.toString(), {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok || data?.success === false) {
    if (res.status === 401 && typeof window !== "undefined") {
      window.dispatchEvent(new Event("admin:unauthorized"));
    }
    throw new ApiError(data?.message || data?.error || `Request failed (${res.status})`, res.status, data);
  }
  return data;
}

/**
 * The existing API returns shapes like { success, blogs: [...] } or { success, blog: {...} }.
 * These helpers pull out the payload regardless of the key name.
 */
export function pickList(data, key) {
  if (Array.isArray(data)) return data;
  if (key && Array.isArray(data?.[key])) return data[key];
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.items)) return data.items;
  const firstArray = Object.values(data || {}).find(Array.isArray);
  return firstArray || [];
}

export function pickItem(data, key) {
  if (key && data?.[key]) return data[key];
  if (data?.data && !Array.isArray(data.data)) return data.data;
  const firstObject = Object.entries(data || {}).find(
    ([k, v]) => k !== "success" && v && typeof v === "object" && !Array.isArray(v)
  );
  return firstObject ? firstObject[1] : data;
}
