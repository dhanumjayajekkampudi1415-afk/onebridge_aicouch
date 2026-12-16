# AI Coach (Team 5)

Integrated AI Coach experience at `/ai-coach` inside the existing OneBridge Academy app.

## Shape
- **No sidebar and no second dashboard.** The entry point is a landing page with seven feature cards, search and contextual suggestions.
- **Seven connected modules**, each with its own route, feature list and related-feature links:
  `/ai-coach/career-assistant`, `/skill-intelligence`, `/learning-path`, `/knowledge-assistant`, `/learning-studio`, `/adaptive-learning`, `/resources`.
- Context (`topic`, `goal`, `from`, `feature`) travels in the URL via `withCoachContext()` and `useCoachContext()`, so links carry the current topic into the next feature.
- Global account links point at the existing platform pages (`/profile`, `/settings`, `/notifications`); no duplicate settings or auth.

## Files
- `routes.tsx` — feature routes, auto-registered by `src/app/router.tsx` (never edit the router).
- `lib/modules.ts` — the module registry: labels, features, journey flow, related links and next steps. Single source of truth.
- `hooks/use-coach-context.ts` — reads shared URL context.
- `components/` — `FeatureCard`, `RelatedFeatures`, `NextStep`, `CoachBreadcrumb`, `FeatureSearch`, `ModulePage`, `CoachIcon`.
- `pages/ai-coach-home-page.tsx` — landing page; `pages/modules/*` — one page per module.
- `services/`, `types/` — seams for future API/AI work. No fake AI responses.

## Extending a module
1. Add or edit a feature in `lib/modules.ts` (including its `actions` links). The module page renders it automatically.
2. For a richer feature surface, pass an `intro` element to `ModulePage` (see knowledge assistant, studio and adaptive learning pages).
3. Put API calls in `services/` using `api` from `@/lib/api-client`, then expose them via hooks in `hooks/` (TanStack Query).
4. Reuse `@/components/ui` and `@/components/common`. Do not add global components, change the router, theme or another feature.

## Branding
Platform design tokens only: white/black/orange via `primary`, `foreground`, `background`, `brand-orange-*` and `dark:` variants. Official logo comes from the shared `Logo` component. No hex values or inline styles.

## Check before PR
```bash
npm run lint && npm run typecheck && npm run build && npm run check:scope
```
`check:scope` only runs on a `feature/<team>/...` branch. Drafts of the team collaboration docs live in `docs/specs/ai-coach/`; root-level versions need repo-admin approval.
