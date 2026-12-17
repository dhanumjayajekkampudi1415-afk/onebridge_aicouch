import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Mic, Paperclip, SendHorizontal } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

interface ChatComposerProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled?: boolean;
  isResponding?: boolean;
}

export function ChatComposer({ value, onChange, onSend, disabled, isResponding }: ChatComposerProps) {
  const ref = useRef<HTMLTextAreaElement | null>(null);
  const [attachmentName, setAttachmentName] = useState<string | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = '0px';
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
  }, [value]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (value.trim() && !disabled && !isResponding) onSend();
    }
  };

  const handleVoice = () => {
    toast.message('Voice input (demo)', {
      description: 'Voice recording and transcription are not connected in this phase.',
    });
  };

  const handleAttach = () => {
    // UI demo only - no upload/analysis.
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.txt,.md,.pdf,.png,.jpg,.jpeg';
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return;
      setAttachmentName(file.name);
      toast.message('Attachment selected (demo)', {
        description: `"${file.name}" was selected locally. File upload and analysis are not connected in this phase.`,
      });
    };
    input.click();
  };

  const canSend = value.trim().length > 0 && !disabled && !isResponding;

  return (
    <div className="border-t bg-background/95 px-3 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/80 sm:px-4">
      <div className="mx-auto w-full max-w-3xl">
        {attachmentName && (
          <div className="mb-2 flex items-center justify-between rounded-md border bg-muted/30 px-3 py-1.5 text-xs text-muted-foreground">
            <span className="truncate">Selected (demo only): {attachmentName}</span>
            <button type="button" className="ml-2 shrink-0 hover:text-foreground" onClick={() => setAttachmentName(null)} aria-label="Remove selected file">
              Remove
            </button>
          </div>
        )}
        <div className="rounded-2xl border bg-card shadow-sm transition-shadow focus-within:border-primary/40 focus-within:ring-1 focus-within:ring-primary/20">
          <Textarea
            ref={ref}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask AI Coach anything..."
            rows={1}
            disabled={disabled}
            aria-label="Message AI Coach"
            className="max-h-[180px] min-h-[52px] resize-none border-0 bg-transparent px-4 py-3 shadow-none focus-visible:ring-0"
          />
          <div className="flex items-center justify-between gap-2 border-t px-2 py-2">
            <div className="flex items-center gap-1">
              <Button type="button" variant="ghost" size="icon" className="size-8 text-muted-foreground" onClick={handleAttach} aria-label="Attach a file (demo)">
                <Paperclip className="size-4" />
              </Button>
              <Button type="button" variant="ghost" size="icon" className="size-8 text-muted-foreground" onClick={handleVoice} aria-label="Voice input (demo)">
                <Mic className="size-4" />
              </Button>
              <span className="hidden pl-1 text-[11px] text-muted-foreground sm:inline">Voice & attachments are UI demos</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden text-[11px] text-muted-foreground md:inline">Enter to send, Shift+Enter for a new line</span>
              <Button type="button" size="sm" onClick={onSend} disabled={!canSend} aria-label="Send message" className={cn('min-w-9 px-3')}>
                <SendHorizontal className="size-4" />
                <span className="sr-only sm:not-sr-only sm:ml-1">Send</span>
              </Button>
            </div>
          </div>
        </div>
        <p className="mt-2 px-1 text-center text-[11px] text-muted-foreground">
          Local demo mode. AI Coach identifies the right capability, but no real AI response is connected yet.
        </p>
      </div>
    </div>
  );
}
