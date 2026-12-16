# AI Coach — module ownership (draft)

> Draft owned by Team 5 for repo-admin promotion to the repository root.

Ownership is by **role slot**, not by person. Fill in names in the team board, never in code.

| Module | Route | Owner slot | Primary files |
|---|---|---|---|
| AI Career Assistant | `/ai-coach/career-assistant` | Member 1 | `pages/modules/career-assistant-page.tsx` |
| Smart Skill Intelligence | `/ai-coach/skill-intelligence` | Member 2 | `pages/modules/skill-intelligence-page.tsx` |
| Personalised Learning Path | `/ai-coach/learning-path` | Member 3 | `pages/modules/learning-path-page.tsx` |
| AI Knowledge Assistant | `/ai-coach/knowledge-assistant` | Member 4 | `pages/modules/knowledge-assistant-page.tsx` |
| Interactive Learning Studio | `/ai-coach/learning-studio` | Unassigned / rotate | `pages/modules/learning-studio-page.tsx` |
| Adaptive Learning & Performance | `/ai-coach/adaptive-learning` | Unassigned / rotate | `pages/modules/adaptive-learning-page.tsx` |
| AI Learning Resources | `/ai-coach/resources` | Unassigned / rotate | `pages/modules/resources-page.tsx` |
| Registry, entry point, integration | `/ai-coach` | Team Lead | `lib/modules.ts`, `routes.tsx`, `pages/ai-coach-home-page.tsx`, `components/*` |

Reassign a slot by editing this table and the team board. A module owner may add files inside their own module's page area and feature-local components; changes to `lib/modules.ts` are coordinated with the Team Lead because it drives every module page.
