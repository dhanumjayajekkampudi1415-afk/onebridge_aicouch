# AI Coach — repository analysis (Team 5)

Inspected before implementation. Changes were confined to `frontend/src/features/ai-coach/**` and `docs/specs/ai-coach/**`.

## Existing architecture (preserved)
- Main dashboard: `frontend/src/pages/dashboard-home-page.tsx`, platform-owned. It renders cards from `config/navigation.ts`. Not modified or duplicated.
- Navigation config: `frontend/src/config/navigation.ts` already lists AI Coach at `/ai-coach` under Career Tools (`coming-soon`); the repo admin flips it to `live`.
- Router: `frontend/src/app/router.tsx` auto-registers `src/features/*/routes.tsx` with `import.meta.glob`. Feature teams never edit it.
- Shared UI: `frontend/src/components/ui/*` (card, button, badge, breadcrumb, tabs, input, textarea, progress, skeleton, alert, sonner…) and `frontend/src/components/common/*` (`PageHeader`, `Logo`, `BrandArch`, loader).
- Shared hooks: `use-auth`, `use-theme`, `use-permission`, `use-document-title`, `use-local-storage`, `use-media-query`, `use-debounce`.
- API client: `frontend/src/lib/api-client.ts` — the single Axios instance; feature services call `api` from here.
- Logo: `frontend/src/assets/logos/logo-mark.png`, exposed via the shared `Logo` component. Original asset untouched; no invented logo.
- Theme: `frontend/src/styles/globals.css` defines white/black/orange tokens and dark mode. No hex values in feature code.
- Dependencies already present: React 19-era + TypeScript strict, Vite, Tailwind 4, React Router 7, Lucide, Framer Motion, Recharts. None added.

## Earlier work corrected for this brief
- Removed the permanent sidebar, dashboard-style entry page and duplicate account pages.
- Replaced the "AI Learning Dashboard" module with "AI Learning Resources" at `/ai-coach/resources`; the seven modules now match the brief.
- Added contextual navigation: related-feature links, next steps and `?topic`/`?goal`/`?from`/`?feature` propagation.

## Deliberately out of scope
- Global sidebar/topbar/theme/logo/router/navigation config (platform-owned).
- Backend and ai-service code, and any real AI integration — no fake AI results are presented.
- Root-level collaboration docs (platform-owned); drafts are provided in this folder.
