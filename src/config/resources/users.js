import { ShieldCheck } from "lucide-react";

/** Panel logins (src/models/User.js). Real API: /users (to be added) or /auth/register for create. */
export const users = {
  key: "users",
  endpoint: "/users",
  title: "Admin Users",
  singular: "User",
  createLabel: "Invite user",
  icon: ShieldCheck,
  description: "People who can sign in to this panel.",
  searchFields: ["name", "email"],
  titleKey: "name",
  columns: [
    { key: "name", label: "Name", type: "primary", avatar: true, subtitle: "email" },
    { key: "role", label: "Role", type: "badge" },
    { key: "createdAt", label: "Added", type: "date" },
  ],
  filters: [{ key: "role", label: "Role", options: [{ value: "admin", label: "Admin" }, { value: "employee", label: "Employee" }] }],
  defaults: { role: "employee" },
  fields: [
    { name: "name", label: "Full name", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    {
      name: "role",
      label: "Role",
      type: "select",
      options: [{ value: "admin", label: "Admin — full access" }, { value: "employee", label: "Employee — limited access" }],
      required: true,
      badge: true,
    },
    { name: "password", label: "Password", type: "password", minLength: 8, hint: "Min 8 characters. Leave blank when editing to keep the current one." },
  ],
  validate: (v) => (!v._id && !v.password ? { password: "Password is required for new users" } : {}),
  toPayload: (v) => {
    const out = { ...v };
    if (!out.password) delete out.password;
    return out;
  },
};
