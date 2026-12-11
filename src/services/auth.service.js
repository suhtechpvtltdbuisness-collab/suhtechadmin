import { MOCK_CREDENTIALS, TOKEN_STORAGE_KEY, USE_MOCK, USER_STORAGE_KEY } from "./config";
import { http } from "./http";
import { delay, mockDb } from "../mock/db";

const MOCK_USER = { id: "admin-1", name: "Yuvraj Singh", email: MOCK_CREDENTIALS.email, role: "admin" };

function persist(token, user) {
  localStorage.setItem(TOKEN_STORAGE_KEY, token);
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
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

  /** POST /auth/login → { token, user } */
  async login(email, password) {
    if (USE_MOCK) {
      await delay(600);
      const stored = mockDb.getObject("credentials", MOCK_CREDENTIALS);
      if (email.toLowerCase() !== stored.email || password !== stored.password) {
        throw new Error("Invalid email or password");
      }
      const user = mockDb.getObject("profile", MOCK_USER);
      persist("mock-token", user);
      return user;
    }
    const data = await http("/auth/login", { method: "POST", body: { email, password } });
    if (data.user?.role !== "admin") throw new Error("Only admins can access this panel");
    persist(data.token, data.user);
    return data.user;
  },

  /** GET /auth/me — validates the token on load. */
  async me() {
    if (USE_MOCK) return this.getStoredUser();
    const data = await http("/auth/me");
    return data.user || data;
  },

  /** POST /auth/change-password */
  async changePassword(currentPassword, newPassword) {
    if (USE_MOCK) {
      await delay();
      const stored = mockDb.getObject("credentials", MOCK_CREDENTIALS);
      if (currentPassword !== stored.password) throw new Error("Current password is incorrect");
      mockDb.setObject("credentials", { ...stored, password: newPassword });
      return true;
    }
    await http("/auth/change-password", { method: "POST", body: { currentPassword, newPassword } });
    return true;
  },

  /** Profile update (mock only for now — add a PUT /auth/me route when ready). */
  async updateProfile(profile) {
    if (USE_MOCK) {
      await delay();
      const user = { ...this.getStoredUser(), ...profile };
      mockDb.setObject("profile", user);
      const creds = mockDb.getObject("credentials", MOCK_CREDENTIALS);
      mockDb.setObject("credentials", { ...creds, email: String(user.email).toLowerCase() });
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      return user;
    }
    const data = await http("/auth/me", { method: "PUT", body: profile });
    const user = data.user || data;
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    return user;
  },

  logout() {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
  },
};
