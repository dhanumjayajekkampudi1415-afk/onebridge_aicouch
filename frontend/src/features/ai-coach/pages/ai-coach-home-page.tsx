import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Logo } from '@/components/common/logo';
import { useDocumentTitle } from '@/hooks/use-document-title';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FEATURE_PATHS, ROUTES } from '@/constants/routes';
import { FeatureCard } from '../components/feature-card';
import { FeatureSearch } from '../components/feature-search';
import { useCoachContext } from '../hooks/use-coach-context';
import { coachModules, withCoachContext } from '../lib/modules';

/** AI Coach entry point. Integrates into the existing app — no sidebar, no second dashboard. */
export default function AiCoachHomePage() {
  useDocumentTitle('AI Coach');
  const [query, setQuery] = useState('');
  const context = useCoachContext('home');
  const { topic, goal } = context;

  const term = query.trim().toLowerCase();
  const modules = term
    ? coachModules.filter((module) =>
        [module.label, module.description, ...module.features.map((feature) => feature.label)]
          .join(' ')
          .toLowerCase()
          .includes(term),
      )
    : coachModules;

  return (
    <div className="space-y-8">
      <section className="rounded-xl border bg-card p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <Logo variant="full" />
            <Badge variant="soft">AI Coach</Badge>
            <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              One learning journey. Connected intelligence.
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Turn a career goal into a clear path. Discover your strengths, build a roadmap, ask a tutor,
              explore concepts visually and practise until you are ready. Every feature leads to the next.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button asChild size="sm">
                <Link to={withCoachContext(coachModules[0].path, { ...context, from: 'home' })}>
                  Start with Career Assistant <ArrowRight className="size-4" aria-hidden />
                </Link>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a href="#features">Explore all features</a>
              </Button>
            </div>
          </div>
          <div className="w-full max-w-sm rounded-xl border bg-muted/30 p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary-text">
              <Sparkles className="size-3.5" aria-hidden />
              {topic || goal ? 'Continue your journey' : 'Suggested start'}
            </p>
            <p className="mt-2 text-sm font-medium text-foreground">
              {topic ? `Continue learning about ${topic}` : goal ? `Work toward ${goal}` : 'Set a career direction first'}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {topic || goal
                ? 'Pick up the thread with a tutor, then practise what you learn.'
                : 'A short career assessment gives the rest of the journey a clear direction.'}
            </p>
            <Button variant="link" size="sm" className="mt-2 h-auto p-0" asChild>
              <Link to={withCoachContext(topic || goal ? `${FEATURE_PATHS['ai-coach']}/knowledge-assistant?feature=chat` : `${FEATURE_PATHS['ai-coach']}/career-assistant?feature=assessment`, context)}>
                {topic || goal ? 'Ask the AI Tutor' : 'Take a career assessment'}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="features" aria-labelledby="features-heading" className="scroll-mt-6 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="features-heading" className="text-lg font-semibold text-foreground">
              Explore AI Coach
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">Seven connected features. Choose where to begin.</p>
          </div>
          <FeatureSearch value={query} onChange={setQuery} placeholder="Search features and topics" />
        </div>

        {modules.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {modules.map((module) => (
              <FeatureCard
                key={module.id}
                title={module.label}
                description={module.description}
                icon={module.icon}
                to={withCoachContext(module.path, context)}
                footer={<span className="text-muted-foreground">{module.features.length} capabilities</span>}
              />
            ))}
          </div>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">No features match “{query}”</CardTitle>
              <CardDescription>Try a topic like “career”, “skills”, “quiz” or “3D”.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" size="sm" onClick={() => setQuery('')}>
                Clear search
              </Button>
            </CardContent>
          </Card>
        )}
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-xs text-muted-foreground">
        <p>AI Coach uses your existing OneBridge account and settings.</p>
        <nav aria-label="Account links" className="flex flex-wrap gap-4">
          <Link to={ROUTES.profile} className="hover:text-foreground">My Profile</Link>
          <Link to={ROUTES.settings} className="hover:text-foreground">Settings</Link>
          <Link to={FEATURE_PATHS.notifications} className="hover:text-foreground">Notifications</Link>
        </nav>
      </footer>
    </div>
  );
}
