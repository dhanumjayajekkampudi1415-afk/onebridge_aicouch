import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ModulePage } from '../../components/module-page';
import { useCoachContext } from '../../hooks/use-coach-context';
import { COACH_BASE_PATH, getCoachModuleById, withCoachContext } from '../../lib/modules';

/** Quiz generation stays explicit: it never shows invented questions or scores. */
function PracticePanel() {
  const [topic, setTopic] = useState('');
  const [requested, setRequested] = useState(false);
  const urlContext = useCoachContext('adaptive-learning');
  const context = { ...urlContext, topic: topic || urlContext.topic };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (topic.trim()) setRequested(true);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">AI Quiz Generator</CardTitle>
          <CardDescription>Enter a topic to prepare a quiz request.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <form onSubmit={submit} className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="quiz-topic">Topic</Label>
              <Input
                id="quiz-topic"
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                placeholder="e.g. JavaScript promises"
              />
            </div>
            <Button type="submit" size="sm">Prepare quiz</Button>
          </form>
          {requested && (
            <p className="rounded-md border bg-muted/30 p-3 text-sm text-muted-foreground">
              Quiz generation connects to the AI service in Phase 2. No questions or results were produced.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">Quiz results</CardTitle>
          <CardDescription>After an assessment, review weak topics here.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">No results yet. Relevant actions will appear once a quiz is completed.</p>
          <div className="flex flex-wrap gap-2 text-sm">
            <Link to={withCoachContext(`${COACH_BASE_PATH}/adaptive-learning?feature=weak-topics`, context)} className="text-primary-text hover:underline">
              Review incorrect topics
            </Link>
            <Link to={withCoachContext(`${COACH_BASE_PATH}/adaptive-learning?feature=practice`, context)} className="text-primary-text hover:underline">
              Practise again
            </Link>
            <Link to={withCoachContext(`${COACH_BASE_PATH}/learning-path?feature=generator`, context)} className="text-primary-text hover:underline">
              Update learning path
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function AdaptiveLearningPage() {
  return <ModulePage module={getCoachModuleById('adaptive-learning')!} intro={<PracticePanel />} />;
}
