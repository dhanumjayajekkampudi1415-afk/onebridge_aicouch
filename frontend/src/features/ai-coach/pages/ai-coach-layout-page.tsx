import { Outlet } from 'react-router';

/** Thin layout: AI Coach has no sidebar or dashboard frame of its own. */
export default function AiCoachLayoutPage() {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <Outlet />
    </div>
  );
}
