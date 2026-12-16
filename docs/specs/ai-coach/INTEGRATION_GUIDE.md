# AI Coach — integration guide (draft)

> Draft owned by Team 5 for repo-admin promotion to the repository root.

## Adding a capability
1. Pick the owning module in `MODULE_OWNERSHIP.md`; work on a `feature/team5/AIC-<n>-...` branch.
2. Edit that module's page (or pass an `intro` to `ModulePage`). Update `lib/modules.ts` only with the Team Lead's awareness.
3. Add feature-to-feature links through `withCoachContext()` so `topic`, `goal`, `from` and `feature` survive navigation.
4. Add services/hooks for real data; never invent AI answers.
5. Run checks, open a PR into `dev`, request Team Lead review.

## Integrating with the existing app
- `/ai-coach` is already registered by `config/navigation.ts`; no router or navigation edits are needed.
- Account actions link to the existing `/profile`, `/settings` and `/notifications`; no duplicate account UI.
- Official logo comes from `components/common/logo.tsx`; do not add another logo asset.
- Shared components and hooks come from `src/components/**` and `src/hooks/**`; ask the platform owner if something is missing.

## Repo-admin actions (not Team 5 edits)
- Flip `ai-coach` from `coming-soon` to `live` in `config/navigation.ts` when the foundation is accepted.
- Promote these drafts from `docs/specs/ai-coach/` to repository-root files if the team wants them there.
- Approve any new permission strings, env vars, dependencies or shared components.

## Integration order (phases)
1. Foundation: entry point, seven modules, contextual navigation, platform design tokens.
2. Enhanced learning: studio viewers, quiz generator, study planner, resource centre, revision tools.
3. Advanced AI: 3D/voice runtimes, analytics, recommendations, personalisation — each behind real contracts.
