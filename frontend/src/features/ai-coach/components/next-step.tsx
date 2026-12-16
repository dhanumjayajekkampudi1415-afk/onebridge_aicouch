import { Link } from 'react-router';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { CoachLink } from '../types';

/** Single recommended action, kept visually distinct from the related-feature list. */
export function NextStep({ link }: { link: CoachLink }) {
  return (
    <section className="flex flex-col gap-3 rounded-xl border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary-text">
          <Sparkles className="size-3.5" aria-hidden />
          Recommended next step
        </p>
        <p className="mt-1 text-sm font-medium text-foreground">{link.label}</p>
      </div>
      <Button asChild size="sm">
        <Link to={link.to}>
          Continue <ArrowRight className="size-4" aria-hidden />
        </Link>
      </Button>
    </section>
  );
}
