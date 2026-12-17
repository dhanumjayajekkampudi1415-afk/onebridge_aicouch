import { useEffect, useRef, useState } from 'react';
import { History, MessageSquarePlus, PanelLeft, UserCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { Logo } from '@/components/common/logo';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ROUTES } from '@/constants/routes';
import { useCoachChat } from '../hooks/use-coach-chat';
import { coachModules } from '../lib/modules';
import type { SuggestedAction } from '../types';
import { ChatComposer } from './chat-composer';
import { ChatMessage } from './chat-message';
import { ConversationDrawer } from './conversation-drawer';
import { SuggestedPrompts } from './suggested-prompts';
import { CoachIcon } from './coach-icon';

interface ChatShellProps {
  /** Optional prompt to prefill the composer (e.g. from a deep link). */
  initialDraft?: string;
  /** Optional compact title context shown under the header. */
  contextLabel?: string;
}

export function ChatShell({ initialDraft = '', contextLabel }: ChatShellProps) {
  const chat = useCoachChat();
  const navigate = useNavigate();
  const [draft, setDraft] = useState(initialDraft);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: chat.isResponding ? 'smooth' : 'auto', block: 'end' });
  }, [chat.active?.messages.length, chat.isResponding, chat.activeId]);

  const messages = chat.active?.messages ?? [];
  const showWelcome = messages.length === 0;

  const handleSend = async () => {
    const text = draft;
    setDraft('');
    await chat.sendMessage(text);
  };

  const handlePromptSelect = (prompt: string) => {
    setDraft(prompt);
    const textarea = document.querySelector<HTMLTextAreaElement>('textarea[aria-label="Message AI Coach"]');
    textarea?.focus();
  };

  const handleAction = async (action: SuggestedAction) => {
    if (action.prompt) {
      setDraft('');
      await chat.sendMessage(action.prompt);
      return;
    }
    if (action.to) {
      void navigate(action.to);
    }
  };

  const lastAssistantIndex = (() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].role === 'assistant') return i;
    }
    return -1;
  })();

  return (
    <div className="flex h-[calc(100dvh-7.5rem)] min-h-[560px] flex-col overflow-hidden rounded-xl border bg-background">
      <ConversationDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        conversations={chat.conversations}
        activeId={chat.activeId}
        onSelect={chat.selectConversation}
        onNew={chat.startNewConversation}
        onRename={chat.renameConversation}
        onDelete={chat.deleteConversation}
        onClear={chat.clearConversation}
      />

      <header className="flex items-center justify-between gap-3 border-b bg-card/80 px-3 py-3 backdrop-blur sm:px-4">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Button variant="ghost" size="icon" className="size-9 shrink-0" onClick={() => setDrawerOpen(true)} aria-label="Open conversation history">
            <PanelLeft className="size-4" />
          </Button>
          <div className="flex min-w-0 items-center gap-3">
            <Logo variant="mark" className="shrink-0" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="truncate font-heading text-base font-semibold tracking-tight text-foreground sm:text-lg">AI Coach</h1>
                <Badge variant="soft" className="text-[10px]">Local demo</Badge>
              </div>
              <p className="truncate text-xs text-muted-foreground">
                {contextLabel ?? 'Your learning and career companion'}
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <Button variant="outline" size="sm" className="hidden sm:inline-flex" onClick={() => setDrawerOpen(true)}>
            <History className="size-4" aria-hidden /> History
          </Button>
          <Button variant="default" size="sm" onClick={chat.startNewConversation}>
            <MessageSquarePlus className="size-4" aria-hidden />
            <span className="hidden sm:inline">New Chat</span>
          </Button>
          <Button variant="ghost" size="icon" className="size-9" asChild>
            <Link to={ROUTES.profile} aria-label="Open profile">
              <UserCircle2 className="size-5" />
            </Link>
          </Button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col">
        <ScrollArea className="min-h-0 flex-1">
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 px-3 py-6 sm:px-4 sm:py-8">
            {showWelcome ? (
              <div className="space-y-8 py-4 sm:py-8">
                <div className="space-y-3 text-center">
                  <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-orange-50 text-primary-text ring-1 ring-primary/10 dark:bg-brand-orange-950">
                    <Logo variant="mark" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-text">OneBridge AI Coach</p>
                  <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    Hello! How can I help you grow today?
                  </h2>
                  <p className="mx-auto max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Your personal AI-powered career and learning companion. Explore your skills, build your career
                    roadmap, learn new concepts, and track your progress — all in one place.
                  </p>
                  <p className="mx-auto max-w-xl text-xs text-muted-foreground">
                    Local interface demo. Messages are saved on this device. Real AI responses are not connected yet.
                  </p>
                </div>

                <div className="mx-auto w-full max-w-2xl">
                  <p className="mb-3 text-center text-xs font-medium text-muted-foreground">Suggested prompts</p>
                  <SuggestedPrompts onSelect={handlePromptSelect} />
                </div>

                <div className="mx-auto w-full max-w-3xl">
                  <p className="mb-3 text-center text-xs font-medium text-muted-foreground">Explore capabilities</p>
                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {coachModules.map((module) => (
                      <button
                        key={module.id}
                        type="button"
                        onClick={() => handlePromptSelect(module.suggestedPrompts[0] ?? `Help me with ${module.label}`)}
                        className="group flex min-w-0 items-start gap-3 rounded-xl border bg-card px-3 py-3 text-left transition-colors hover:border-primary/40 hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-primary-text">
                          <CoachIcon name={module.icon} className="size-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-medium text-foreground">{module.label}</span>
                          <span className="mt-0.5 block line-clamp-2 text-xs text-muted-foreground">{module.description}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="flex justify-center">
                  <span className="rounded-full border bg-muted/30 px-3 py-1 text-[11px] text-muted-foreground">
                    {chat.active?.title ?? 'Conversation'} · saved locally
                  </span>
                </div>
                {messages.map((message, index) => (
                  <ChatMessage
                    key={message.id}
                    message={message}
                    isLatestAssistant={index === lastAssistantIndex}
                    canRegenerate={lastAssistantIndex >= 0 && messages.slice(0, lastAssistantIndex).some((m) => m.role === 'user')}
                    onRegenerate={chat.regenerateLast}
                    onFeedback={(fb) => chat.setFeedback(message.id, fb)}
                    onAction={handleAction}
                  />
                ))}
                {chat.isResponding && (
                  <div className="flex justify-start" aria-live="polite" aria-label="Preparing response">
                    <div className="rounded-2xl rounded-bl-md border bg-card px-4 py-3 shadow-sm">
                      <div className="flex items-center gap-1.5">
                        <span className="size-2 animate-bounce rounded-full bg-primary/70 [animation-delay:-0.2s]" />
                        <span className="size-2 animate-bounce rounded-full bg-primary/70 [animation-delay:-0.1s]" />
                        <span className="size-2 animate-bounce rounded-full bg-primary/70" />
                        <span className="ml-2 text-xs text-muted-foreground">Identifying the right capability (local demo)...</span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={endRef} />
              </>
            )}
          </div>
        </ScrollArea>

        <ChatComposer
          value={draft}
          onChange={setDraft}
          onSend={handleSend}
          disabled={false}
          isResponding={chat.isResponding}
        />
      </div>
    </div>
  );
}
