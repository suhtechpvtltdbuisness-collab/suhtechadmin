import { Images } from "lucide-react";
import { activeColumn, activeFilter } from "./common";

/** Uploaded files. Records are created by uploading; alt, title and folder are editable. */
export const media = {
  key: "media",
  endpoint: "/admin/media",
  title: "Media Library",
  singular: "File",
  icon: Images,
  description: "Images and PDFs, max 5 MB each. Copy a file’s URL to use it elsewhere.",
  titleKey: "originalName",
  upload: true,
  actions: { create: false },
  columns: [
    { key: "originalName", label: "File", type: "primary", image: (r) => (r.mimeType?.startsWith("image/") ? r.path : null), subtitle: "path" },
    { key: "folder", label: "Folder" },
    { key: "mimeType", label: "Type", hideBelow: "lg" },
    { key: "size", label: "Size", type: "bytes", hideBelow: "lg" },
    activeColumn("Active", "Hidden"),
    { key: "createdAt", label: "Uploaded", type: "date" },
  ],
  filters: [activeFilter("Active", "Hidden")],
  fields: [
    { name: "path", label: "File URL", type: "asset", readOnly: true },
    { name: "title", label: "Title" },
    { name: "alt", label: "Alt text" },
    { name: "folder", label: "Folder" },
  ],
};
