import { USE_MOCK } from "./config";
import { http } from "./http";
import { delay, mockDb } from "../mock/db";

export const DEFAULT_SETTINGS = {
  companyName: "SUH Tech Private Limited",
  tagline: "Web App Development & DevOps Services",
  supportEmail: "reply@suhtech.in",
  phone: "+91-8178939033",
  whatsapp: "+91-8178939033",
  address: "Tower A, Global Technology Park, Marathahalli Outer Ring Road, Bengaluru",
  gstNumber: "",
  linkedin: "https://www.linkedin.com/company/suhtech",
  twitter: "https://twitter.com/suhtech",
  facebook: "https://www.facebook.com/suhtech",
  instagram: "",
  metaTitle: "SUH Tech Private Limited | Web App Development & DevOps Services",
  metaDescription: "India's leading website development company.",
  maintenanceMode: false,
  leadEmailAlerts: true,
};

/** Site-wide settings. Real API expected: GET/PUT /settings → { settings } */
export const settingsService = {
  async get() {
    if (USE_MOCK) {
      await delay(200);
      return { ...DEFAULT_SETTINGS, ...mockDb.getObject("settings", {}) };
    }
    const data = await http("/settings");
    return { ...DEFAULT_SETTINGS, ...(data.settings || data) };
  },
  async save(settings) {
    if (USE_MOCK) {
      await delay();
      mockDb.setObject("settings", settings);
      return settings;
    }
    const data = await http("/settings", { method: "PUT", body: settings });
    return data.settings || settings;
  },
};
