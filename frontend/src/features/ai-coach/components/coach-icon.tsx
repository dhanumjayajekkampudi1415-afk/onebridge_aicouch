import type { SVGProps } from 'react';
import {
  Activity,
  BookOpen,
  Box,
  BrainCircuit,
  Compass,
  LayoutDashboard,
  MessageSquareText,
  Route,
  type LucideIcon,
} from 'lucide-react';

/** Icons are resolved at module load so React never creates a component during render. */
const icons: Record<string, LucideIcon> = {
  LayoutDashboard,
  Compass,
  BrainCircuit,
  Route,
  MessageSquareText,
  Box,
  Activity,
  BookOpen,
};

export function CoachIcon({ name, ...props }: SVGProps<SVGSVGElement> & { name: string }) {
  const Icon = icons[name] ?? LayoutDashboard;
  return <Icon aria-hidden {...props} />;
}
