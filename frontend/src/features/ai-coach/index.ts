/**
 * Public API of the "ai-coach" feature. Other features may import ONLY from here
 * (enforced by ESLint: no deep imports into another team's folder).
 */
export { routes } from './routes';
export { coachModules, COACH_BASE_PATH, withCoachContext, welcomePrompts } from './lib/modules';
export type {
  ChatMessage,
  CoachContext,
  CoachFeature,
  CoachLink,
  CoachModule,
  CoachModuleId,
  Conversation,
  MessageRole,
  MessageStatus,
  SuggestedAction,
} from './types';
