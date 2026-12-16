import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { PageHeader } from '@/components/common/page-header';
import { Button } from '@/components/ui/button';
import type { CoachModule } from '../types';
import { useCoachContext } from '../hooks/use-coach-context';
import { COACH_BASE_PATH, coachModules, withCoachContext } from '../lib/modules';
import { CoachBreadcrumb } from './coach-breadcrumb';
import { FeatureCard } from './feature-card';
import { NextStep } from './next-step';
import { RelatedFeatures } from './related-features';

/** One page per module. Features are deep-linkable with ?feature=<id> and carry ?topic/?goal forward. */
export function ModulePage({ module, intro }: { module: CoachModule; intro?: ReactNode }) {
  const urlContext = useCoachContext(module.id);
  const context = { ...urlContext, feature: null };
  const selected = module.features.find((feature) => feature.id === urlContext.feature);
  const index = coachModules.findIndex((m) => m.id === module.id);
  const previous = coachModules[index - 1];
  const next = coachModules[index + 1];

  return (
    <div className="space-y-6">
      <CoachBreadcrumb items={[{ label: module.label }, ...(selected ? [{ label: selected.label }] : [])]} />

      <PageHeader
        title={module.label}
        description={module.description}
        actions={
          <Button asChild size="sm">
            <Link to={withCoachContext(module.next.to, context)}>
              {module.next.label} <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Button>
        }
      />

      {intro}

      <section aria-label="Journey steps" className="rounded-xl border bg-card p-4">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Your journey</p>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-xs text-muted-foreground">
          {module.flow.map((step, stepIndex) => (
            <li key={step} className="flex items-center gap-2">
              <span className="flex items-center gap-1.5">
                <span className="flex size-5 items-center justify-center rounded-full bg-brand-orange-50 font-semibold text-primary-text dark:bg-brand-orange-950">
                  {stepIndex + 1}
                </span>
                {step}
              </span>
              {stepIndex < module.flow.length - 1 && <ChevronRight className="size-3.5" aria-hidden />}
            </li>
          ))}
        </ol>
      </section>

      {selected && (
        <section aria-label="Selected feature" className="rounded-xl border border-primary/40 bg-card p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary-text">Selected feature</p>
          <h2 className="mt-1 text-lg font-semibold text-foreground">{selected.label}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{selected.description}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {selected.actions?.map((action) => (
              <Button key={action.to + action.label} variant="outline" size="sm" asChild>
                <Link to={withCoachContext(action.to, context)}>{action.label}</Link>
              </Button>
            ))}
            <Button variant="ghost" size="sm" asChild>
              <Link to={withCoachContext(module.path, context)}>Show all features</Link>
            </Button>
          </div>
          {!selected.actions?.length && (
            <p className="mt-3 text-xs text-muted-foreground">
              This feature is a foundation placeholder. Data and AI actions connect in later phases.
            </p>
          )}
        </section>
      )}

      <section aria-labelledby="features-heading">
        <h2 id="features-heading" className="mb-3 text-base font-semibold text-foreground">
          Features
        </h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {module.features.map((feature) => (
            <FeatureCard
              key={feature.id}
              title={feature.label}
              description={feature.description}
              to={withCoachContext(`${module.path}?feature=${feature.id}`, context)}
              selected={selected?.id === feature.id}
              footer={feature.actions?.length ? <span className="text-muted-foreground">{feature.actions.length} next links</span> : undefined}
            />
          ))}
        </div>
      </section>

      <RelatedFeatures
        links={module.related.map((link) => ({ ...link, to: withCoachContext(link.to, context) }))}
      />
      <NextStep link={{ ...module.next, to: withCoachContext(module.next.to, context) }} />

      <nav aria-label="Feature navigation" className="flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-sm">
        <Link to={COACH_BASE_PATH} className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden /> Back to AI Coach
        </Link>
        <div className="flex flex-wrap gap-4">
          {previous && (
            <Link to={withCoachContext(previous.path, context)} className="text-muted-foreground transition-colors hover:text-foreground">
              Previous: {previous.shortLabel}
            </Link>
          )}
          {next && (
            <Link to={withCoachContext(next.path, context)} className="text-primary-text hover:underline">
              Next: {next.shortLabel}
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
