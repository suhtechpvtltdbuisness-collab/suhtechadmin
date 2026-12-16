/** Admin app configuration (set in .env.local — see .env.example). */
export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || "https://api.suhtech.top/api/v1").replace(/\/$/, "");

/** Origin that serves uploaded files (/uploads/...). */
export const API_ORIGIN = new URL(API_BASE_URL).origin;

export const WEBSITE_URL = process.env.NEXT_PUBLIC_WEBSITE_URL || "https://www.suhtech.top";

export const TOKEN_STORAGE_KEY = "suh_admin_token";
export const USER_STORAGE_KEY = "suh_admin_user";

/**
 * Turns a stored image value into a loadable URL.
 * The server currently returns "http://localhost:5000/uploads/..." from uploads
 * (its public URL setting is wrong), so those are re-pointed at the API origin.
 */
export function assetUrl(value) {
  if (!value || typeof value !== "string") return value;
  const local = value.match(/^https?:\/\/localhost(:\d+)?(\/uploads\/.*)$/);
  if (local) return `${API_ORIGIN}${local[2]}`;
  if (value.startsWith("/uploads/")) return `${API_ORIGIN}${value}`;
  if (value.startsWith("/")) return `${WEBSITE_URL}${value}`;
  return value;
}
