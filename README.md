# SUH Tech Admin

Standalone admin console for the SUH Tech website. It is a Next.js app that talks
to the SUH Tech API (`https://api.suhtech.top/api/v1`).

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3001
```

Sign in with an API admin account. There is no demo mode; the panel works on live data.

The API only accepts browser requests from allowed origins (CORS). `http://localhost:3001`
is allowed. Add the panel's own domain to the API's allow-list before deploying it.

## Testing the API

```bash
API_EMAIL=you@example.com API_PASSWORD='...' node scripts/api-test.mjs
```

It creates temporary records, deletes them again and finishes by logging out,
which revokes every token of that account. Latest results: `API_TEST_REPORT.md`.

## Folder structure

```
src/
  app/            routes only (thin files)
  components/     ui, data (table), resource (list/form/detail/upload), dashboard, layout
  config/
    navigation.js   sidebar menu
    resources/*.js  one file per module: endpoint, columns, filters, form fields
    cms.js          fields of the "Page content" editor
  services/
    http.js             fetch wrapper (token, envelope, errors)
    resource.service.js generic CRUD used by every module
    auth / cms / dashboard / media / settings services
  context/  hooks/  utils/  lib/
```

## Page content

Each tab of **Page content** is saved as an API page with the slug `home`, `about`,
`contact`, `navigation` or `seo`, with the values in its `content` field. The website
reads them from `GET /public/pages/:slug`.

## Adding a module

1. Copy a file in `src/config/resources/` and change the fields.
2. Register it in `src/config/resources/index.js`.
3. Create `src/app/(panel)/<path>/page.js` → `<ResourcePage resource="<key>" />`.
4. Add it to `src/config/navigation.js`.
