---
name: app-structure-forms-ui
description: Restora Admin React conventions, platform permissions, forms, data and UI.
---

# Restora Admin client

Follow Restora Web conventions for React 19, TypeScript, Vite, React Compiler and Tailwind v4. Keep this internal console independent of restaurant workplace and POS workflows.

## Structure

- Use one default export per module. Use snake_case paths, camelCase hooks, pages/<name>_page/index.tsx and page-local components next to their page. Shared components belong in components, controls in ui, types in types, state in store and API clients in config.
- Keep state near its owner. Derive values during render. Avoid routine memoization and effects that synchronize duplicate state.
- Define paths, labels and access handles together in app.tsx. Apply resolveRouteAccess to both direct visits and navigation from the same auth snapshot. Retain the layout on denial. Never mount a restricted page or start its requests.

## Sessions and data

- main.tsx checks platform identity once. Better Auth uses config/auth_api and an HTTP-only cookie. A successful password check still requires platform /me. Restaurant ownership grants no platform access. The API enforces every permission.
- Keep admin data in memory only. Do not restore privileged data offline, persist tokens, or queue writes. Scope the query client to the signed-in layout and discard it on logout or loss of access.
- Use hooks/useGet at the page that owns a read. Pass results to children. Keep server filters and pagination in options.params. Merge changes with get({ params }, delay) and debounce search by 400 ms. Use get() for user refresh and retry only.
- Use the saved record to update the cache with update. Do not fetch the list again after a write. Invalidate dependent history when its next entry is unknown.
- Use the platform API's id and userId fields. No fabricated records, per-row requests, restaurant writes or owner grants.

## Components and verification

- Use Form or AuthForm with registered fields and zod validation. Use Input, Select, Button and withOverlay. Use the roles in src/index.css and logical layout properties. Keep loading, empty, retry, forbidden and expired-session states distinct.
- Keep the web design primitives consistent when updating them. Check keyboard navigation, narrow viewports and readable status labels.
- Add behavior tests for changes and run npm run verify. For authentication or permission work also run restora-backend/tests/platform_admin.test.ts against an isolated database.
