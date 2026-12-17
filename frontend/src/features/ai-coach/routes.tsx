/**
 * FEATURE: ai-coach â€” OWNER: Team 5 (AI Coach)
 * Spec: docs/feature-playbooks/ai-coach.md
 *
 * Routes are picked up automatically by src/app/router.tsx â€” never edit the router.
 * AI Coach integrates into the existing app; it has no sidebar and no separate dashboard.
 */
import { FEATURE_PATHS } from '@/constants/routes';
import type { FeatureRoute } from '@/types/nav';

const base = FEATURE_PATHS['ai-coach'];

export const routes: FeatureRoute[] = [
  {
    path: base,
    lazy: () => import('./pages/ai-coach-layout-page').then((m) => ({ Component: m.default })),
    children: [
      {
        index: true,
        lazy: () => import('./pages/ai-coach-home-page').then((m) => ({ Component: m.default })),
      },
      {
        path: 'career-assistant',
        lazy: () => import('./pages/modules/career-assistant-page').then((m) => ({ Component: m.default })),
      },
      {
        path: 'skill-intelligence',
        lazy: () => import('./pages/modules/skill-intelligence-page').then((m) => ({ Component: m.default })),
      },
      {
        path: 'learning-path',
        lazy: () => import('./pages/modules/learning-path-page').then((m) => ({ Component: m.default })),
      },
      {
        path: 'knowledge-assistant',
        lazy: () => import('./pages/modules/knowledge-assistant-page').then((m) => ({ Component: m.default })),
      },
      {
        path: 'learning-studio',
        lazy: () => import('./pages/modules/learning-studio-page').then((m) => ({ Component: m.default })),
      },
      {
        path: 'adaptive-learning',
        lazy: () => import('./pages/modules/adaptive-learning-page').then((m) => ({ Component: m.default })),
      },
      {
        path: 'resources',
        lazy: () => import('./pages/modules/resources-page').then((m) => ({ Component: m.default })),
      },
    ],
  },
];
