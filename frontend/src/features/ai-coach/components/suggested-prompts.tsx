import { Compass, Route, BrainCircuit, BookOpen, MessageSquareText, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { welcomePrompts } from '../lib/modules';

const icons = [Compass, BrainCircuit, Route, MessageSquareText, Sparkles, BookOpen];

interface SuggestedPromptsProps {
  onSelect: (prompt: string) => void;
  compact?: boolean;
}

export function SuggestedPrompts({ onSelect, compact = false }: SuggestedPromptsProps) {
  return (
    <div className={cn('grid gap-2', compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3')}>
      {welcomePrompts.map((prompt, index) => {
        const Icon = icons[index % icons.length];
        return (
          <button
            key={prompt}
            type="button"
            onClick={() => onSelect(prompt)}
            className="group flex items-start gap-3 rounded-xl border bg-card px-3 py-3 text-left text-sm text-foreground transition-colors hover:border-primary/50 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md bg-brand-orange-50 text-primary-text dark:bg-brand-orange-950">
              <Icon className="size-4" aria-hidden />
            </span>
            <span className="leading-relaxed">{prompt}</span>
          </button>
        );
      })}
    </div>
  );
}
