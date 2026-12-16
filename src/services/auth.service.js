import { TOKEN_STORAGE_KEY, USER_STORAGE_KEY } from "./config";
import { http } from "./http";

function persist(user, token) {
  if (token) localStorage.setItem(TOKEN_STORAGE_KEY, token);
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
  return user;
}

export const authService = {
  getStoredUser() {
    if (typeof window === "undefined") return null;
    try {
      const token = localStorage.getItem(TOKEN_STORAGE_KEY);
      const user = JSON.parse(localStorage.getItem(USER_STORAGE_KEY) || "null");
      return token && user ? user : null;
    } catch {
      return null;
    }
  },

  async login(email, password) {
    const data = await http("/admin/auth/login", { method: "POST", body: { email, password } });
    return persist(data.admin, data.token);
  },

  /** Validates the stored token on page load. */
  async me() {
    return persist(await http("/admin/auth/me"));
  },

  async updateProfile({ name, email }) {
    return persist(await http("/admin/auth/me", { method: "PUT", body: { name, email } }));
  },

  /** Revokes all old tokens; the API returns a fresh one which must be kept. */
  async changePassword(currentPassword, newPassword) {
    const data = await http("/admin/auth/change-password", { method: "PUT", body: { currentPassword, newPassword } });
    localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
  },

  /** Server-side logout revokes every token of this admin (all devices). */
  async logout() {
    try {
      await http("/admin/auth/logout", { method: "POST" });
    } finally {
      this.clear();
    }
  },

  clear() {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
  },
};
