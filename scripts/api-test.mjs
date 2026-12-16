/**
 * End-to-end test of the SUH Tech API (every request in the Postman collection).
 *
 *   API_EMAIL=... API_PASSWORD=... node scripts/api-test.mjs
 *
 * Optional: API_URL (default https://api.suhtech.top/api/v1)
 *           API_DUMP=<file>  write every response to a JSON file
 *
 * It creates records prefixed "zz-api-test" and deletes them again, even when a
 * step fails. It never changes the password (only the rejection paths are
 * checked). The last step is logout, which revokes every token of this admin.
 */
import { writeFileSync } from "node:fs";

const BASE = (process.env.API_URL || "https://api.suhtech.top/api/v1").replace(/\/$/, "");
const { API_EMAIL: email, API_PASSWORD: password, API_DUMP: dumpFile } = process.env;
if (!email || !password) {
  console.error("Set API_EMAIL and API_PASSWORD");
  process.exit(1);
}

const stamp = Date.now().toString(36);
const results = [];
const dump = {};
const cleanup = new Map(); // path -> true, anything still to be deleted
let token = null;

async function call(method, path, { body, form, auth = true, headers = {} } = {}) {
  const started = Date.now();
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...(auth && token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: form || (body ? JSON.stringify(body) : undefined),
    signal: AbortSignal.timeout(30000),
  });
  let json = null;
  try {
    json = await res.json();
  } catch {
    json = null;
  }
  return { status: res.status, json, data: json?.data, ms: Date.now() - started };
}

/** Run one check. `expect` is a status code (or list); `check` returns an error string or nothing. */
async function test(group, name, method, path, { expect = 200, check, ...opts } = {}) {
  let res;
  let problem;
  try {
    res = await call(method, path, opts);
    const allowed = [].concat(expect);
    if (!allowed.includes(res.status)) {
      const fields = res.json?.errors ? ` ${JSON.stringify(res.json.errors)}` : "";
      problem = `expected ${allowed.join("/")}, got ${res.status}: ${res.json?.message || ""}${fields}`;
    } else problem = check?.(res) || null;
  } catch (e) {
    problem = e.message;
    res = { status: 0, ms: 0 };
  }
  results.push({ group, name, method, path, status: res.status, ms: res.ms, ok: !problem, problem });
  dump[`${group} | ${name}`] = res.json;
  console.log(`${problem ? "FAIL" : "ok  "} ${String(res.status).padEnd(3)} ${method.padEnd(6)} ${path}  [${group}: ${name}]${problem ? `  -> ${problem}` : ""}`);
  return res;
}

const has = (value, what) => (r) => (value(r) ? null : what);
const isList = has((r) => Array.isArray(r.data?.items) && r.data?.pagination, "no data.items / data.pagination");
const inList = (id) => (r) => (r.data?.items?.some((i) => i.id === id) ? null : "record missing from list");

const MODULES = [
  {
    group: "Heroes", path: "heroes", slug: false,
    create: { placement: "api-test", badge: "zz", title: `zz-api-test ${stamp}`, subtitle: "temp", primaryCta: { label: "Go", url: "/contact" }, stats: [{ value: "1", label: "x" }], sortOrder: 999, isActive: true },
    update: { badge: "updated" }, changed: (d) => d.badge === "updated",
  },
  {
    group: "Pages", path: "pages", slug: true,
    create: { title: `zz-api-test ${stamp}`, slug: `zz-api-test-${stamp}`, summary: "temp", sections: [{ key: "mission", title: "T", body: "B", sortOrder: 1, isActive: true, items: [{ title: "Q", description: "d", icon: "star" }] }], content: { any: "value" }, seo: { metaTitle: "zz" }, isActive: true },
    update: { summary: "updated" }, changed: (d) => d.summary === "updated",
  },
  {
    group: "Blogs", path: "blogs", slug: true,
    create: { title: `zz-api-test ${stamp}`, excerpt: "temp", content: "<p>temp</p>", coverImage: "/uploads/x.jpg", category: "Development", tags: ["zz"], author: "API test", isFeatured: false, seo: { metaTitle: "zz" }, isActive: true },
    update: { excerpt: "updated" }, changed: (d) => d.excerpt === "updated",
  },
  {
    group: "Services", path: "services", slug: true,
    create: { title: `zz-api-test ${stamp}`, shortDescription: "temp", overview: "temp", icon: "code", outcomes: ["a"], process: [{ title: "Discover", description: "d" }], technologies: ["Next.js"], pricing: ["From 1"], faqs: [{ question: "q?", answer: "a" }], sortOrder: 999, isActive: true },
    update: { shortDescription: "updated" }, changed: (d) => d.shortDescription === "updated",
  },
  {
    group: "Portfolio", path: "portfolio", slug: true,
    create: { title: `zz-api-test ${stamp}`, client: "Test", category: "Web", description: "temp", images: [], technologies: ["Next.js"], metrics: [{ label: "L", value: "V" }], projectUrl: "https://example.com", completedOn: "2025-11-01", isFeatured: false, sortOrder: 999, isActive: true },
    update: { client: "updated" }, changed: (d) => d.client === "updated",
  },
  {
    group: "Testimonials", path: "testimonials", slug: false,
    create: { name: `zz-api-test ${stamp}`, designation: "QA", company: "Test", rating: 5, message: "temp", sortOrder: 999, isActive: true },
    update: { designation: "updated" }, changed: (d) => d.designation === "updated",
  },
  {
    group: "FAQs", path: "faqs", slug: false,
    create: { question: `zz-api-test ${stamp}?`, answer: "temp", category: "General", sortOrder: 999, isActive: true },
    update: { answer: "updated" }, changed: (d) => d.answer === "updated",
  },
  {
    group: "Jobs", path: "jobs", slug: true,
    create: { title: `zz-api-test ${stamp}`, department: "QA", location: "Remote", type: "Full-time", experience: "1 year", salary: "n/a", description: "temp", responsibilities: ["a"], requirements: ["b"], skills: ["c"], applyEmail: "jobs@suhtech.in", deadline: "2027-03-31", isActive: true },
    update: { department: "updated" }, changed: (d) => d.department === "updated",
  },
];

async function auth() {
  const login = await test("Auth", "Admin login", "POST", "/admin/auth/login", { body: { email, password }, auth: false, check: has((r) => r.data?.token, "no token") });
  token = login.data?.token;
  if (!token) throw new Error("Cannot continue without a token");

  await test("Security", "Wrong password is rejected", "POST", "/admin/auth/login", { body: { email, password: `${password}-wrong` }, auth: false, expect: 401 });
  await test("Security", "No token is rejected", "GET", "/admin/blogs", { auth: false, expect: 401 });
  await test("Security", "Bad token is rejected", "GET", "/admin/auth/me", { auth: false, headers: { Authorization: "Bearer not-a-token" }, expect: 401 });

  const me = await test("Auth", "Get my profile", "GET", "/admin/auth/me", { check: has((r) => r.data?.email, "no profile") });
  await test("Auth", "Update my profile (same values)", "PUT", "/admin/auth/me", { body: { name: me.data?.name, email: me.data?.email } });
  await test("Auth", "Change password: wrong current password rejected", "PUT", "/admin/auth/change-password", { body: { currentPassword: `${password}-wrong`, newPassword: "Unused@12345" }, expect: [400, 401, 422] });
  await test("Auth", "Change password: short new password rejected", "PUT", "/admin/auth/change-password", { body: { currentPassword: password, newPassword: "short" }, expect: [400, 422] });
}

async function contentModule(m) {
  const g = m.group;
  const base = `/admin/${m.path}`;
  await test(g, "List (admin)", "GET", base, { check: isList });
  await test(g, "Create with empty body rejected", "POST", base, { body: {}, expect: 422 });

  const created = await test(g, "Create", "POST", base, { body: m.create, expect: 201, check: has((r) => r.data?.id, "no data.id") });
  const id = created.data?.id;
  if (!id) return;
  cleanup.set(`${base}/${id}`, true);
  const slug = created.data.slug;

  await test(g, "Get one", "GET", `${base}/${id}`, { check: has((r) => r.data?.id === id, "wrong record") });
  await test(g, "Search and sort", "GET", `${base}?search=${stamp}&sortBy=createdAt&order=desc&limit=100`, { check: inList(id) });
  await test(g, "Update (partial)", "PUT", `${base}/${id}`, { body: m.update, check: has((r) => r.data && m.changed(r.data), "change not saved") });

  await test(g, "Public list", "GET", `/public/${m.path}?limit=100`, { auth: false, check: inList(id) });
  if (m.slug) await test(g, "Public get by slug", "GET", `/public/${m.path}/${slug}`, { auth: false, check: has((r) => r.data?.id === id, "wrong record") });

  await test(g, "Set status to inactive", "PATCH", `${base}/${id}/status`, { body: { isActive: false }, check: has((r) => r.data?.isActive === false, "still active") });
  await test(g, "Inactive is hidden from public list", "GET", `/public/${m.path}?limit=100`, { auth: false, check: (r) => (r.data?.items?.some((i) => i.id === id) ? "inactive record is public" : null) });
  if (m.slug) await test(g, "Inactive slug returns 404", "GET", `/public/${m.path}/${slug}`, { auth: false, expect: 404 });
  await test(g, "Toggle status (no body)", "PATCH", `${base}/${id}/status`, { check: has((r) => r.data?.isActive === true, "did not flip") });

  const del = await test(g, "Delete", "DELETE", `${base}/${id}`);
  if (del.status === 200) cleanup.delete(`${base}/${id}`);
  await test(g, "Deleted record returns 404", "GET", `${base}/${id}`, { expect: 404 });
}

async function contacts() {
  const g = "Enquiries";
  const mail = `zz-api-test-${stamp}@example.com`;
  await test(g, "Submit contact form (public)", "POST", "/public/contact", { auth: false, expect: [200, 201], body: { name: "zz-api-test", email: mail, phone: "+91 98765 43210", subject: "API test - please ignore", service: "Web Development", message: "Automated API test, please ignore." } });
  await test(g, "Invalid contact form rejected", "POST", "/public/contact", { auth: false, expect: 422, body: {} });
  const list = await test(g, "List", "GET", `/admin/contacts?search=${stamp}`, { check: has((r) => r.data?.items?.length === 1, "submitted enquiry not found") });
  const id = list.data?.items?.[0]?.id;
  if (!id) return;
  cleanup.set(`/admin/contacts/${id}`, true);
  await test(g, "Get one", "GET", `/admin/contacts/${id}`);
  await test(g, "Update status / notes", "PUT", `/admin/contacts/${id}`, { body: { status: "Qualified", notes: "test", isRead: true }, check: has((r) => r.data?.status === "Qualified" && r.data?.notes === "test", "change not saved") });
  await test(g, "Filter by status", "GET", "/admin/contacts?status=Qualified&limit=100", { check: inList(id) });
  await test(g, "Toggle read", "PATCH", `/admin/contacts/${id}/status`, { body: { isRead: false }, check: has((r) => r.data?.isRead === false, "isRead not changed") });
  await test("Dashboard", "Stats include the new lead", "GET", "/admin/dashboard", { check: has((r) => r.data?.leads?.total >= 1 && r.data?.leads?.recent?.length, "lead not counted") });
  const del = await test(g, "Delete", "DELETE", `/admin/contacts/${id}`);
  if (del.status === 200) cleanup.delete(`/admin/contacts/${id}`);
}

async function newsletter() {
  const g = "Newsletter";
  const mail = `zz-api-test-${stamp}@example.com`;
  await test(g, "Subscribe (public)", "POST", "/public/newsletter/subscribe", { auth: false, expect: [200, 201], body: { email: mail } });
  await test(g, "Invalid email rejected", "POST", "/public/newsletter/subscribe", { auth: false, expect: 422, body: { email: "nope" } });
  const list = await test(g, "List", "GET", `/admin/newsletter?search=${stamp}`, { check: has((r) => r.data?.items?.length === 1, "subscriber not found") });
  const id = list.data?.items?.[0]?.id;
  if (!id) return;
  cleanup.set(`/admin/newsletter/${id}`, true);
  await test(g, "Get one", "GET", `/admin/newsletter/${id}`);
  await test(g, "Unsubscribe (public)", "POST", "/public/newsletter/unsubscribe", { auth: false, body: { email: mail } });
  await test(g, "Unsubscribe is reflected", "GET", `/admin/newsletter/${id}`, { check: has((r) => r.data?.isActive === false, "still active") });
  await test(g, "Set status", "PATCH", `/admin/newsletter/${id}/status`, { body: { isActive: true }, check: has((r) => r.data?.isActive === true, "not reactivated") });
  const del = await test(g, "Delete", "DELETE", `/admin/newsletter/${id}`);
  if (del.status === 200) cleanup.delete(`/admin/newsletter/${id}`);
}

async function settings() {
  const g = "Settings";
  const current = await test(g, "Get", "GET", "/admin/settings", { check: has((r) => r.data?.siteName, "no settings") });
  if (current.data) {
    await test(g, "Update (same values, deep merge)", "PUT", "/admin/settings", {
      body: { siteName: current.data.siteName, contact: { phone: current.data.contact?.phone } },
      check: has((r) => r.data?.contact?.email === current.data.contact?.email, "partial update dropped other fields"),
    });
  }
  await test(g, "Get (public)", "GET", "/public/settings", { auth: false, check: has((r) => r.data?.siteName && !("leadEmailAlerts" in r.data), "admin-only flags exposed or data missing") });
}

async function media() {
  const g = "Media";
  await test(g, "List", "GET", "/admin/media", { check: isList });
  const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhWpN6QAAAABJRU5ErkJggg==", "base64");
  const form = new FormData();
  form.append("file", new Blob([png], { type: "image/png" }), `zz-api-test-${stamp}.png`);
  form.append("folder", "api-test");
  form.append("alt", "test");
  const up = await test(g, "Upload file", "POST", "/admin/media/upload", { form, expect: [200, 201], check: has((r) => r.data?.url && r.data?.id, "no data.url / data.id") });
  const bad = new FormData();
  bad.append("file", new Blob(["hello"], { type: "text/plain" }), "zz.txt");
  await test(g, "Disallowed file type rejected", "POST", "/admin/media/upload", { form: bad, expect: [400, 415, 422] });
  const id = up.data?.id;
  if (!id) return;
  cleanup.set(`/admin/media/${id}`, true);
  const url = new URL(up.data.url, BASE).href;
  const file = await fetch(url);
  const problem = file.ok ? null : `file URL returned ${file.status}`;
  results.push({ group: g, name: "Uploaded file is downloadable", method: "GET", path: new URL(url).pathname, status: file.status, ms: 0, ok: !problem, problem });
  console.log(`${problem ? "FAIL" : "ok  "} ${file.status} GET    ${url}  (corp: ${file.headers.get("cross-origin-resource-policy")})`);
  await test(g, "Get one", "GET", `/admin/media/${id}`);
  await test(g, "Update alt / title / folder", "PUT", `/admin/media/${id}`, { body: { alt: "updated", title: "zz", folder: "api-test" }, check: has((r) => r.data?.alt === "updated", "change not saved") });
  await test(g, "Set status", "PATCH", `/admin/media/${id}/status`, { body: { isActive: false }, check: has((r) => r.data?.isActive === false, "still active") });
  const del = await test(g, "Delete", "DELETE", `/admin/media/${id}`);
  if (del.status === 200) cleanup.delete(`/admin/media/${id}`);
}

try {
  await auth();
  await test("Dashboard", "Stats", "GET", "/admin/dashboard", { check: has((r) => r.data?.content && r.data?.leads, "unexpected shape") });
  for (const m of MODULES) await contentModule(m);
  await contacts();
  await newsletter();
  await settings();
  await media();
} finally {
  for (const path of cleanup.keys()) {
    const r = await call("DELETE", path).catch(() => ({ status: 0 }));
    console.log(`cleanup ${path}: ${r.status}`);
  }
  if (token) {
    await test("Auth", "Logout", "POST", "/admin/auth/logout");
    await test("Security", "Token is revoked after logout", "GET", "/admin/auth/me", { expect: 401 });
  }
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} passed, ${failed.length} failed`);
  if (dumpFile) writeFileSync(dumpFile, JSON.stringify({ results, dump }, null, 2));
  process.exitCode = failed.length ? 1 : 0;
}
