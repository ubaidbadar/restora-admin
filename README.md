# Restora Admin

A **separate internal operations portal** for Restora platform employees, not a restaurant dashboard clone. Built with React, TypeScript and Vite. Data comes exclusively from `/api/v1/platform/*` backend endpoints.

## Current screens

- Platform overview: restaurant, branch, order, customer and WhatsApp connection counts
- Restaurant directory: search, pagination, recent registrations
- Restaurant detail: branches, recent order statuses and WhatsApp number health (read-only)
- Platform team: owner-only grant/revoke access by **verified Restora account email**
- Security audit: historical platform-team grants and revocations, owner-only
- System health: guarded database and Meta configuration readiness indicators

The backend enforces verified sessions and platform-specific roles. A restaurant owner is **not** a platform administrator automatically.

## Run locally

```bash
npm ci
cp .env.example .env
npm run verify
npm run dev
```

Use Node 24 and a separate local Restora backend with a development database. Set PORT=3001 on the backend or edit VITE_API_URL to match its actual port. Include http://localhost:5174 in both CLIENT_ORIGIN and PLATFORM_ADMIN_ORIGINS for local use. Configure a verified development account in PLATFORM_ADMIN_BOOTSTRAP_EMAILS on the backend only. Restart the backend after changing its environment.

Open http://localhost:5174. Vite proxies /api in development. The browser uses /api/auth for Better Auth and /api/v1/platform for platform data. For a hosted build, set VITE_API_URL to the HTTPS backend origin or leave it empty with a same-origin /api proxy. Configure SPA fallback to index.html for application routes, excluding API paths and static assets. Never ship a local .env value in a production build.

The UI follows [.claude/app-structure-forms-ui/SKILL.md](.claude/app-structure-forms-ui/SKILL.md). npm run verify checks TypeScript, ESLint, Vitest and the production build.

## Backend security configuration

The Restora backend must set:

- `PLATFORM_ADMIN_BOOTSTRAP_EMAILS`: comma-separated email addresses of verified Restora accounts allowed to manage the internal platform. **Default is no access.** Protect this variable and never commit it.
- `PLATFORM_ADMIN_ORIGINS`: exact HTTPS origins allowed for the admin portal, e.g. `https://admin.restora.live`.
- `CLIENT_ORIGIN`: include the same origin along with the restaurant dashboard domain so credentialed browser API requests pass CORS.
- Existing `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, database and cookie configuration for the API.

**Hosting recommendation:** Deploy at `https://admin.restora.live` (same site as `https://restora.live`). Cross-site browsers may block authenticated cookies when hosting at a distinct `.web.app` domain. Never store session tokens in localStorage. Use HTTPS only.

## Roles

- **owner** — bootstrap via a server-only allowlist. Can view the platform and grant/revoke support and analyst roles.
- **support / analyst** — read-only aggregated restaurant operations. Cannot access platform team provisioning.
- Restaurant employees and owners cannot access the portal unless they have separate platform authorization.

To add a teammate, have them register and verify their normal Restora account first, then enter their email under **Platform team**. There is no public admin signup.

## Deployment

1. Deploy the backend platform API to a staging environment.
2. Confirm admin API origins, session cookies and database are isolated from production.
3. Build the app with the matching `VITE_API_URL` value, point hosting to `dist/`.
4. Log in as a configured bootstrap owner; verify a normal restaurant account receives HTTP 403 from `/api/v1/platform/me`.
5. Confirm platform routes never leak secrets or customer contact information.
6. Run mobile and desktop visual QA, verify build checks, then authorize production deployment separately.

**Do not put secrets, password values or authorization tokens into Vite environment variables. Vite variables are public.**

## Limitations / release gate

This is the initial read-only operations console, not a billing, subscription, impersonation or disaster-recovery tool. It does not yet provide infrastructure metrics, customer-support tickets, audit search, billing control or cross-system incident timelines. Those should be separately designed, authorized and tested before introduction.
