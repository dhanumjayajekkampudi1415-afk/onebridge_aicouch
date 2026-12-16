import { Outlet } from 'react-router';

/** Thin layout: AI Coach has no sidebar or dashboard frame of its own. */
export default function AiCoachLayoutPage() {
  return <Outlet />;
}
