/**
 * Public API of the "ai-coach" feature. Other features may import ONLY from here
 * (enforced by ESLint: no deep imports into another team's folder).
 */
export { routes } from './routes';
export { coachModules, COACH_BASE_PATH, withCoachContext } from './lib/modules';
export type { CoachContext, CoachFeature, CoachLink, CoachModule, CoachModuleId } from './types';
