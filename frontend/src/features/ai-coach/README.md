# AI Coach (Team 5)

Chatbot-first AI Coach experience at `/ai-coach` inside the existing OneBridge Academy app.

## Shape
- **No sidebar and no second dashboard.** `/ai-coach` opens directly into a conversational interface (ChatGPT/Gemini-style layout): header, welcome state, suggested prompts, message list, and composer.
- **One chat experience.** The 7 capabilities are accessed through the same conversation (local intent routing). The Knowledge Assistant deep route reuses the same chat shell.
- **Conversation history** is a drawer/panel (not permanent sidebar): new, search, rename, delete, clear, restore. Stored locally in browser `localStorage` (demo-only).
- **Local demo mode (no fake AI).** Messages are routed to a capability by `lib/chat-orchestrator.ts` and answered with an honest "Local demo mode" response that explains what the real capability will do when connected. No fabricated AI explanations, scores, roadmaps, or quizzes.
- **Existing module deep routes preserved:** `/ai-coach/career-assistant`, `/skill-intelligence`, `/learning-path`, `/knowledge-assistant`, `/learning-studio`, `/adaptive-learning`, `/resources`.

## Files
- `routes.tsx` â€” feature routes, auto-registered by `src/app/router.tsx` (never edit the router).
- `pages/ai-coach-home-page.tsx` â€” chat-first entry.
- `pages/ai-coach-layout-page.tsx` â€” thin layout (no frame/sidebar).
- `pages/modules/knowledge-assistant-page.tsx` â€” deep route that reuses the same chat shell.
- `components/chat-shell.tsx` â€” main conversational UI.
- `components/chat-message.tsx` â€” message rendering (lightweight markdown/code/table), copy/feedback/regenerate.
- `components/chat-composer.tsx` â€” multiline composer, send/Enter, voice/attachment UI demos (not connected).
- `components/conversation-drawer.tsx` â€” local history management.
- `components/suggested-prompts.tsx` â€” welcome prompt chips.
- `hooks/use-coach-chat.ts` â€” conversation state/actions.
- `lib/chat-storage.ts` â€” safe localStorage persistence.
- `lib/chat-orchestrator.ts` â€” local intent routing + honest demo responses.
- `lib/modules.ts` â€” module registry (capabilities, prompts, intent metadata, links).
- `types/index.ts` â€” chat/module types.

## Limits (Phase 2)
- No real AI/LLM, no backend, no DB, no file upload analysis, no voice transcription.
- Voice/attachment controls are explicit UI demos.
- Regenerate re-runs local demo routing for the last user prompt (not model inference).

## Branding
Platform design tokens only: white/black/orange via existing theme tokens (`primary`, `foreground`, `background`, `brand-orange-*`, `dark:`). Official logo comes from shared `Logo`. No hex values or inline styles.

## Check before PR
```bash
npm run lint && npm run typecheck && npm run build && npm run check:scope
```
