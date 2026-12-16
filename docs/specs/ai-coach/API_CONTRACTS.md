# AI Coach — API contracts (draft)

> Draft owned by Team 5 for repo-admin promotion to the repository root. Nothing below is implemented by the frontend foundation yet.

## Express (frontend calls only `api` from `@/lib/api-client`)
All routes are under `/api/v1/ai-coach`, protected by `authenticate` + `authorize('ai-coach:<action>')`, with Zod-validated input and ownership checks. Responses use `ok`, `created` or `paginated`.

| Method | Path | Purpose | Request (summary) | Response (summary) |
|---|---|---|---|---|
| GET | `/conversations` | List coach conversations | `page`, `limit` | paginated conversation list |
| POST | `/conversations` | Start a conversation | `{ title?, topic? }` | created conversation |
| POST | `/conversations/:id/messages` | Add a message | `{ role, content }` | created message |
| GET | `/skill-profiles` | Current skill profile | — | profile with skills and levels |
| POST | `/skill-profiles/assessment` | Submit assessment answers | `{ roleId, answers[] }` | scores + gaps |
| GET | `/learning-paths` | List learning paths | `goalId`, `page` | paginated paths |
| POST | `/learning-paths` | Generate a roadmap | `{ goalId, level, topics[] }` | created path with milestones |
| PATCH | `/learning-paths/:id/progress` | Update progress | `{ milestoneId, status }` | updated path |
| GET | `/resources` | Search resources | `topic`, `type`, `page` | paginated resources |
| POST | `/resources/saved` | Save a resource | `{ resourceId }` | created saved item |
| GET | `/assessments/:id/results` | Quiz results | — | score, incorrect topics, recommendations |

## AI service (called only by Express)
Base: `http://localhost:8000/features/ai-coach/`. Endpoints planned: `chat`, `career/recommendations`, `skills/gap`, `path/generate`, `quiz/generate`, `resources/recommend`. Requests carry minimal user context; responses are typed Pydantic models. LLM calls go through `app.core.llm.complete()`; embeddings/ranking run in `ai-service/app/features/ai_coach/service.py` with models loaded once.

## Frontend seam
`services/ai-coach.service.ts` will wrap the Express endpoints; `hooks/` will expose them through TanStack Query with loading, empty and error states. No direct React → ai-service calls.
