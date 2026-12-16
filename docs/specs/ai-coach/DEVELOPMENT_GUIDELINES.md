# AI Coach — development guidelines (draft)

> Draft owned by Team 5 for repo-admin promotion to the repository root.

1. Work from `dev` on `feature/team5/AIC-<n>-<short-desc>`; open a PR into `dev`. Never push to `dev` or `prod`.
2. Change only the paths in `AGENTS.md` for this feature. Platform files (router, layout, theme, shared components, nav config, dependencies) require repo-admin approval.
3. Follow the existing flow: `routes → controller → service → repository → Prisma` on the backend; `pages → hooks → services → api` on the frontend.
4. Add one module capability by editing `lib/modules.ts`. Reuse `@/components/ui` and `@/components/common`; do not duplicate buttons, cards, search or breadcrumbs.
5. TypeScript strict: no `any`, `import type` for types, kebab-case file names, small default-exported page components.
6. Styling: theme tokens only, no hex colours or inline styles. Verify light/dark and 375px width.
7. Keep navigation contextual: every feature offers a related-feature link and one recommended next step; propagate `topic`, `goal`, `from` and `feature` via the URL.
8. Never present placeholder text as AI output. Backend/AI endpoints are added only when their contracts and services exist.
9. Before PR: `npm run lint && npm run typecheck && npm run build && npm run check:scope`; Python changes also need `ruff check . && pytest`.
10. Commit with Conventional Commits, e.g. `feat(ai-coach): connect skill gap to learning path`.
