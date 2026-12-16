# AI Coach — architecture & integration

## Boundary
Team 5 owns `frontend/src/features/ai-coach/**`, `backend/src/modules/ai-coach/**`, `backend/prisma/schema/ai.prisma`, `ai-service/app/features/ai_coach/**`, `docs/feature-playbooks/ai-coach.md` and `docs/specs/ai-coach/**`. Everything else is read-only (repo `AGENTS.md`).

## Navigation model
One entry point (`/ai-coach`) followed by seven modules. There is no sidebar and no feature-owned dashboard. Users move forward through:
- feature cards on the landing page,
- journey steps and deep-linkable features (`?feature=<id>`) on module pages,
- related-feature cards and a single recommended next step,
- previous/next module links and "Back to AI Coach".

Shared URL context is read by `hooks/use-coach-context.ts` and appended by `withCoachContext()` in `lib/modules.ts`. A topic selected in one feature therefore reaches the next one without global state.

## Module map
1. `/ai-coach/career-assistant` → Skill Intelligence → Learning Path
2. `/ai-coach/skill-intelligence` → Learning Path / Adaptive Learning
3. `/ai-coach/learning-path` → Knowledge Assistant / Learning Studio / Adaptive Learning
4. `/ai-coach/knowledge-assistant` → Studio / Adaptive / Resources
5. `/ai-coach/learning-studio` → Knowledge Assistant / Adaptive
6. `/ai-coach/adaptive-learning` → Skill Intelligence / Learning Path / Resources
7. `/ai-coach/resources` → Knowledge Assistant / Adaptive / Learning Path

Registry: `frontend/src/features/ai-coach/lib/modules.ts`. Adding a feature or related link there updates the whole UI.

## Data & AI seams
No AI calls are made by React. Future flow: `pages → hooks (TanStack Query) → services (api) → Express /api/v1/ai-coach → ai-service /features/ai-coach/*`. Express guards every route with `authenticate` + `authorize('ai-coach:<action>')`, validates with Zod, checks ownership and responds via `ok`/`created`/`paginated`. The AI service is called only by Express via `backend/src/shared/ai/ai-service.client.ts`.

## Design
White/black/orange through platform tokens (`background`, `foreground`, `primary`, `brand-orange-*`), light and dark, responsive grids at 375px, shared `Logo` for official branding. Placeholders say they are placeholders; no invented quiz results, tutor answers or 3D sessions.

## Before PR
`npm run lint && npm run typecheck && npm run build && npm run check:scope` (scope check requires a `feature/<team>/...` branch). Python changes additionally require `ruff check . && pytest` in `ai-service/`.
