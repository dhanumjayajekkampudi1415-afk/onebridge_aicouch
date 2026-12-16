import { useSearchParams } from 'react-router';
import type { CoachContext } from '../types';

/** Reads shared navigation context (topic, goal, origin, feature) from the URL. */
export function useCoachContext(from?: string): CoachContext {
  const [params] = useSearchParams();
  return {
    topic: params.get('topic'),
    goal: params.get('goal'),
    from: from ?? params.get('from'),
    feature: params.get('feature'),
  };
}
