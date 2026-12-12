# SUH Tech Admin

Standalone admin console for the SUH Tech website. It is a separate Next.js app
and talks to the website only through its API (`/api/*` in the website project).

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3001
```

Demo login (mock mode): `admin@suhtech.in` / `admin123`

## Folder structure

```
src/
  app/                       routes only (thin files)
    layout.js                html, theme, providers
    login/page.js
    (panel)/layout.js        sidebar + topbar + auth guard
    (panel)/page.js          dashboard
    (panel)/<module>/page.js <ResourcePage resource="<key>" />
  components/
    ui/                      Button, Input, Badge, Modal, Drawer, Logo…
    data/                    DataTable (table on desktop, cards on mobile), Pagination
    resource/                ResourcePage, ResourceForm, ResourceDetail
    dashboard/               KPI cards, chart, widgets
    layout/                  Sidebar, Topbar, Ctrl+K menu
    auth/  settings/  providers/
  config/
    navigation.js            sidebar menu
    resources/*.js           one file per module: columns, filters, form fields
  services/
    config.js                env settings (mock ↔ real API)
    http.js                  fetch wrapper (base URL + Bearer token)
    resource.service.js      generic CRUD used by every module
    auth / dashboard / settings services
  mock/                      demo data (localStorage)
  context/                   AuthContext, ToastContext
  hooks/                     useResource (search, filter, sort, paging, CRUD)
  utils/  lib/
```

## Connecting the real API

In `.env.local`:

```
NEXT_PUBLIC_USE_MOCK=false
NEXT_PUBLIC_API_URL=http://localhost:3000/api      # production: https://www.suhtech.top/api
```

Run the website (`:3000`) and the admin (`:3001`) side by side. The website's API already
sends `Access-Control-Allow-Origin: *`, so cross-origin calls work.

Each module's `endpoint` is set in `src/config/resources/<module>.js`. Expected contract:

| Action | Request | Response |
|---|---|---|
| List   | `GET {endpoint}?search=&page=&limit=&sortBy=&order=&<filter>=` | `{ success, <items>: [...], total? }` |
| Get    | `GET {endpoint}/:id` | `{ success, <item>: {...} }` |
| Create | `POST {endpoint}` | `{ success, <item>: {...} }` |
| Update | `PUT {endpoint}/:id` | `{ success, <item>: {...} }` |
| Delete | `DELETE {endpoint}/:id` | `{ success }` |

The key name of the array/object doesn't matter (`http.js` detects it). If `total` is
missing, search/filter/paging happen in the browser. A `401` logs the admin out.

Still missing on the website API: `/cms/:page`, `/services`, `/users`, `/settings`, `PUT /auth/me`,
and `status` / `source` / `notes` fields on the `Contact` model.

## Adding a module

1. Copy a file in `src/config/resources/` and change the fields.
2. Register it in `src/config/resources/index.js`.
3. Create `src/app/(panel)/<path>/page.js` → `<ResourcePage resource="<key>" />`.
4. Add it to `src/config/navigation.js`.
