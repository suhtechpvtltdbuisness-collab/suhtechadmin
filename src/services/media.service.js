import { API_ORIGIN } from "./config";
import { http } from "./http";

export const MEDIA_ACCEPT = "image/jpeg,image/png,image/webp,image/gif,image/avif,image/x-icon,application/pdf";

/** Uploads up to 10 files; each result gets a `url` that works from any origin. */
export async function uploadFiles(files, folder) {
  const form = new FormData();
  Array.from(files).forEach((file) => form.append("files", file));
  if (folder) form.append("folder", folder);
  const data = await http("/admin/media/upload", { method: "POST", body: form });
  return [].concat(data).map((m) => ({ ...m, url: `${API_ORIGIN}${m.path}` }));
}
