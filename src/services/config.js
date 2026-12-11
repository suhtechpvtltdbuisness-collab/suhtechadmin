/**
 * Admin app configuration (set in .env.local — see .env.example).
 *
 * Mock mode (default): all data lives in the browser (localStorage), so every
 * screen works without a backend.
 *
 * Real API: set NEXT_PUBLIC_USE_MOCK=false and point NEXT_PUBLIC_API_URL at the
 * website's API (e.g. http://localhost:3000/api locally, https://www.suhtech.top/api in production).
 */
export const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK !== "false";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

export const WEBSITE_URL = process.env.NEXT_PUBLIC_WEBSITE_URL || "https://www.suhtech.top";

export const TOKEN_STORAGE_KEY = "suh_admin_token";
export const USER_STORAGE_KEY = "suh_admin_user";

/** Simulated network latency for mock mode (ms). */
export const MOCK_LATENCY = 350;

/** Demo credentials shown on the login screen in mock mode. */
export const MOCK_CREDENTIALS = {
  email: "admin@suhtech.in",
  password: "admin123",
};
