import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { ModulePage } from '../../components/module-page';
import { getCoachModuleById } from '../../lib/modules';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

/** Conversational surface. No AI response is simulated — the service seam is documented in specs. */
function ChatTutor() {
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const question = draft.trim();
    if (!question) return;
    setMessages((current) => [
      ...current,
      { id: `u-${Date.now()}`, role: 'user', text: question },
      {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: 'The AI tutor is not connected yet. Your question is visible in this session only.',
      },
    ]);
    setDraft('');
  };

  return (
    <Card>
      <CardHeader className="gap-1">
        <CardTitle className="text-base">AI Chat Tutor</CardTitle>
        <CardDescription>Ask a question, then continue with a visual explanation or a short quiz.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="h-56 space-y-3 overflow-y-auto rounded-lg border bg-muted/20 p-3 text-sm" aria-live="polite">
          {messages.length === 0 ? (
            <p className="text-muted-foreground">
              No messages yet. Type a question to start a conversation for this session.
            </p>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={
                  message.role === 'user'
                    ? 'ml-auto w-fit max-w-[85%] rounded-lg bg-foreground px-3 py-2 text-background'
                    : 'mr-auto w-fit max-w-[85%] rounded-lg bg-card px-3 py-2 text-foreground'
                }
              >
                {message.text}
              </div>
            ))
          )}
        </div>
        <form onSubmit={submit} className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <Textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Ask about a concept, code or a document..."
            rows={2}
            className="resize-none"
            aria-label="Your question"
          />
          <Button type="submit" size="sm" className="shrink-0">
            <Send className="size-4" aria-hidden /> Ask
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default function KnowledgeAssistantPage() {
  return <ModulePage module={getCoachModuleById('knowledge-assistant')!} intro={<ChatTutor />} />;
}
