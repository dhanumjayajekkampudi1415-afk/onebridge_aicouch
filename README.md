# onebridge_aicoach

Standalone export of Team 5's AI Coach feature from the OneBridge Tech Academy monorepo.

## Contents
- `frontend/src/features/ai-coach/` — the feature: entry point, seven interconnected modules, components, hooks, types and routes.
- `docs/specs/ai-coach/` — repository analysis, architecture, team docs drafts, API contracts and integration guide.

## Using this code
This is a feature export, not a standalone runnable app. It uses the parent monorepo's shared UI (`@/components/ui`, `@/components/common`), aliases, theme tokens, router auto-registration and `api` client. To run it, copy the folders back into a OneBridge Tech Academy checkout at the same paths.

See `frontend/src/features/ai-coach/README.md` for the feature overview and `docs/specs/ai-coach/README.md` for the documentation index.
