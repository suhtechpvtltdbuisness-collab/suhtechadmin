import { http } from "./http";

/** Site-wide settings (single document; PUT is partial and deep-merged). */
export const settingsService = {
  get: () => http("/admin/settings"),
  save: (body) => http("/admin/settings", { method: "PUT", body }),
};
