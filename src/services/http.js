import { API_BASE_URL, TOKEN_STORAGE_KEY } from "./config";

export class ApiError extends Error {
  constructor(message, status, errors) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

/**
 * Fetch wrapper used by every service. Adds the base URL and Bearer token,
 * unwraps the API envelope { success, message, data } and returns `data`.
 * Validation errors (422) are folded into the thrown message.
 */
export async function http(path, { method = "GET", body, params } = {}) {
  const url = new URL(`${API_BASE_URL}${path}`);
  Object.entries(params || {}).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, v);
  });

  const token = getToken();
  const isForm = typeof FormData !== "undefined" && body instanceof FormData;
  let res;
  try {
    res = await fetch(url, {
      method,
      headers: {
        // The browser sets the multipart boundary itself for FormData.
        ...(body && !isForm ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: isForm ? body : body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError("Can't reach the server. Check your connection and that this site is allowed by the API (CORS).", 0);
  }

  const json = await res.json().catch(() => null);

  if (!res.ok || json?.success === false) {
    if (res.status === 401 && token && path !== "/admin/auth/login" && typeof window !== "undefined") {
      window.dispatchEvent(new Event("admin:unauthorized"));
    }
    const details = json?.errors?.map((e) => e.message).join(", ");
    const message = details ? `${json.message}: ${details}` : json?.message || `Request failed (${res.status})`;
    throw new ApiError(message, res.status, json?.errors);
  }
  return json?.data;
}
