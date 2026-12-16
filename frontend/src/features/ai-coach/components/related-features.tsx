import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { CoachLink } from '../types';

/** Contextual feature-to-feature links shown at the end of every module page. */
export function RelatedFeatures({ links }: { links: CoachLink[] }) {
  if (links.length === 0) return null;

  return (
    <Card>
      <CardHeader className="gap-1">
        <CardTitle className="text-base">Continue somewhere relevant</CardTitle>
        <CardDescription>Each link carries your current topic forward.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-2 sm:grid-cols-3">
        {links.map((link) => (
          <Link
            key={link.to + link.label}
            to={link.to}
            className="flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors hover:border-primary/50 hover:bg-muted"
          >
            <span className="min-w-0">{link.label}</span>
            <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
