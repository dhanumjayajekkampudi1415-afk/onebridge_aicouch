import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ModulePage } from '../../components/module-page';
import { getCoachModuleById } from '../../lib/modules';

const languages = ['English', 'Telugu', 'Hindi', 'Tamil'];

/** Mode picker with honest placeholders Ã¢â‚¬â€ 3D and voice runtimes arrive in Phase 3. */
function StudioModes() {
  const module = getCoachModuleById('learning-studio')!;
  const [mode, setMode] = useState(module.features[0].id);
  const selected = module.features.find((feature) => feature.id === mode) ?? module.features[0];

  return (
    <Card>
      <CardHeader className="gap-1">
        <CardTitle className="text-base">Choose a learning mode</CardTitle>
        <CardDescription>Select a concept, then explore it the way that suits you best.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {module.features.map((feature) => (
            <Button
              key={feature.id}
              variant={feature.id === mode ? 'default' : 'outline'}
              size="sm"
              onClick={() => setMode(feature.id)}
            >
              {feature.label}
            </Button>
          ))}
        </div>
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-sm font-medium text-foreground">{selected.label}</p>
          <p className="mt-1 text-sm text-muted-foreground">{selected.description}</p>
          {selected.id === 'multilingual' && (
            <div className="mt-3 flex flex-wrap gap-2">
              {languages.map((language) => (
                <span key={language} className="rounded-md border bg-card px-2 py-1 text-xs text-foreground">
                  {language}
                </span>
              ))}
            </div>
          )}
          <p className="mt-3 text-xs text-muted-foreground">
            Interactive viewers, voice and simulations connect in Phase 3. No placeholder content is presented as a real session.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function LearningStudioPage() {
  return <ModulePage module={getCoachModuleById('learning-studio')!} intro={<StudioModes />} />;
}
