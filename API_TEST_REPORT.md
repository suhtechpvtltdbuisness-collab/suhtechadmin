# SUH Tech API v1: integration and test report

**Date:** 16 Dec 2026 · **API:** https://api.suhtech.top/api/v1 · **Panel:** local production build on http://localhost:3001

## Summary

| Test run | Result |
|---|---|
| API tests (`scripts/api-test.mjs`), all 88 collection requests plus negative cases | **144 / 145 passed** |
| Panel tests in a headless browser against the live API | **46 / 46 passed** |
| Lint and production build | Passed |

The one API failure is the upload URL problem (issue 2 below).

## Fix these on the server

1. **The admin password is still the sample one from the Postman collection.** Anyone with that file can sign in as superadmin on the live API. Change it (Settings → Security).
2. **Uploads return `http://localhost:5000/uploads/...` in `data.url`.** The server's public URL setting is wrong. The file itself loads from `https://api.suhtech.top/uploads/...`. The panel works around this, but anything else that uses `data.url` gets broken images.
3. **CORS blocks deployed panels.** `http://localhost:3001` is allowed; `https://admin.suhtech.top` and `https://www.suhtech.top` got 403 on the preflight. Allow the panel's real domain (and the website's, if it calls the API from the browser).

Minor: a job's `applyEmail` rejects `""` and must be cleared with `null`. The panel handles this.

## API results by module

| Module | Passed | Covered |
|---|---|---|
| Auth | 6/6 | login, profile read and update, password rejection cases, logout |
| Security | 4/4 | wrong password, missing token, bad token, token revoked after logout |
| Dashboard | 2/2 | stats, new lead counted |
| Heroes | 12/12 | CRUD, search, status, public list, validation |
| Pages | 14/14 | as above, plus public get by slug |
| Blogs | 14/14 | as above, plus public get by slug |
| Services | 14/14 | as above, plus public get by slug |
| Portfolio | 14/14 | as above, plus public get by slug |
| Testimonials | 12/12 | CRUD, search, status, public list, validation |
| FAQs | 12/12 | CRUD, search, status, public list, validation |
| Jobs | 14/14 | as above, plus public get by slug |
| Enquiries | 8/8 | public submit, list, get, update, filter, read flag, delete |
| Newsletter | 8/8 | subscribe, unsubscribe, list, get, status, delete |
| Settings | 3/3 | get, partial update, public get without admin flags |
| Media | 7/8 | upload, type rejection, get, update, status, delete; **failed:** returned file URL |

## What changed in the panel

- Every screen now uses the live API. Demo mode and its sample data were removed.
- Added screens: Hero Banners, Pages & Sections, FAQs, Media Library.
- Image fields have an upload button.
- Page content is saved through the Pages API (`content` field, one page per tab).
- Removed the Admin Users screen: the API has no endpoints for managing users.
- Leads can't be created by hand and subscribers can't be edited, matching the API.
- "Sign out" calls the API's logout, which signs this account out on **all devices**.

## Not tested

- A successful password change (a failed revert could have locked you out). Only the rejection cases ran.
- Rate limits, the 5 MB upload limit and multi-file upload of more than one file.
- Pagination and sorting with many records, since the database was empty.
- CSV export and bulk delete in the panel.
- Whether the public website reads this API. Check that before relying on the panel to change the website.

## Effects on the live data

- All test records and files were deleted. Every module showed 0 records afterwards.
- Test contact-form submissions may have sent lead alert emails; they are marked as tests or use names starting `zz`.
- Settings now holds three empty fields that were not there before: `logo`, `gstNumber`, `social.linkedin`.
- Logout tests revoked existing tokens. Run **Admin Login** again in Postman.
- While test records existed (seconds), they were visible on the public endpoints.
