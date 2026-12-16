import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card';
import type { CoachLink } from '../types';
import { CoachIcon } from './coach-icon';

interface FeatureCardProps {
  title: string;
  description: string;
  to: string;
  icon?: string;
  actions?: CoachLink[];
  selected?: boolean;
  footer?: ReactNode;
}

export function FeatureCard({
  title,
  description,
  to,
  icon,
  actions = [],
  selected = false,
  footer,
}: FeatureCardProps) {
  return (
    <Card
      className={cn(
        'h-full transition-colors hover:border-primary/50',
        selected && 'border-primary bg-brand-orange-50/40 dark:bg-brand-orange-950/20',
      )}
    >
      <CardHeader className="gap-3">
        <div className="flex items-start justify-between gap-3">
          {icon ? (
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-primary-text">
              <CoachIcon name={icon} className="size-4" />
            </span>
          ) : null}
          <Link
            to={to}
            className="group inline-flex min-w-0 items-start gap-1 text-base font-semibold leading-tight text-foreground transition-colors hover:text-primary-text"
          >
            <span className="min-w-0">{title}</span>
            <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </Link>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      {(actions.length > 0 || footer) && (
        <CardContent className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-3 text-xs">
          {actions.map((action) => (
            <Link key={action.to + action.label} to={action.to} className="font-medium text-primary-text hover:underline">
              {action.label}
            </Link>
          ))}
          {footer}
        </CardContent>
      )}
    </Card>
  );
}
