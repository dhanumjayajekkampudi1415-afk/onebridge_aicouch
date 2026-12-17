import { useMemo, useState } from 'react';
import { Check, Copy, RefreshCw, ThumbsDown, ThumbsUp } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { ChatMessage as ChatMessageType, SuggestedAction } from '../types';
import { capabilityLabels } from '../lib/chat-orchestrator';

interface ChatMessageProps {
  message: ChatMessageType;
  isLatestAssistant?: boolean;
  canRegenerate?: boolean;
  onRegenerate?: () => void;
  onFeedback?: (feedback: 'up' | 'down' | null) => void;
  onAction?: (action: SuggestedAction) => void;
}

function renderInline(text: string, keyPrefix: string) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={key} className="rounded bg-muted px-1 py-0.5 font-mono text-[0.85em]">{part.slice(1, -1)}</code>;
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={key} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={key}>{part.slice(1, -1)}</em>;
    }
    return <span key={key}>{part}</span>;
  });
}

function MarkdownBlock({ content }: { content: string }) {
  const blocks = useMemo(() => {
    const lines = content.replace(/\r\n/g, '\n').split('\n');
    const out: Array<{ type: 'p' | 'h' | 'ul' | 'ol' | 'quote' | 'code' | 'table'; lines: string[]; lang?: string }> = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (line.trim().startsWith('```')) {
        const lang = line.trim().slice(3).trim();
        i++;
        const code: string[] = [];
        while (i < lines.length && !lines[i].trim().startsWith('```')) { code.push(lines[i]); i++; }
        i++;
        out.push({ type: 'code', lines: code, lang });
        continue;
      }
      if (/^\s*\|/.test(line) && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1])) {
        const table: string[] = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) { table.push(lines[i]); i++; }
        out.push({ type: 'table', lines: table });
        continue;
      }
      if (/^#{1,3}\s+/.test(line)) { out.push({ type: 'h', lines: [line] }); i++; continue; }
      if (/^>\s?/.test(line)) {
        const q: string[] = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) { q.push(lines[i].replace(/^>\s?/, '')); i++; }
        out.push({ type: 'quote', lines: q });
        continue;
      }
      if (/^\s*[-*]\s+/.test(line)) {
        const ul: string[] = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { ul.push(lines[i].replace(/^\s*[-*]\s+/, '')); i++; }
        out.push({ type: 'ul', lines: ul });
        continue;
      }
      if (/^\s*\d+\.\s+/.test(line)) {
        const ol: string[] = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) { ol.push(lines[i].replace(/^\s*\d+\.\s+/, '')); i++; }
        out.push({ type: 'ol', lines: ol });
        continue;
      }
      if (!line.trim()) { i++; continue; }
      const p: string[] = [];
      while (i < lines.length && lines[i].trim() && !/^#{1,3}\s+/.test(lines[i]) && !/^\s*[-*]\s+/.test(lines[i]) && !/^\s*\d+\.\s+/.test(lines[i]) && !/^>\s?/.test(lines[i]) && !lines[i].trim().startsWith('```')) {
        p.push(lines[i]); i++;
      }
      out.push({ type: 'p', lines: p });
    }
    return out;
  }, [content]);

  return (
    <div className="space-y-3 text-sm leading-relaxed text-foreground">
      {blocks.map((block, idx) => {
        if (block.type === 'code') {
          return (
            <div key={idx} className="overflow-hidden rounded-lg border bg-foreground/[0.03]">
              {block.lang && <div className="border-b bg-muted/40 px-3 py-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{block.lang}</div>}
              <pre className="overflow-x-auto p-3 text-xs leading-relaxed"><code className="font-mono text-foreground">{block.lines.join('\n')}</code></pre>
            </div>
          );
        }
        if (block.type === 'h') {
          const raw = block.lines[0];
          const level = raw.startsWith('### ') ? 3 : raw.startsWith('## ') ? 2 : 1;
          const text = raw.replace(/^#{1,3}\s+/, '');
          const cls = level === 1 ? 'text-base font-semibold' : level === 2 ? 'text-sm font-semibold' : 'text-sm font-semibold';
          return <h3 key={idx} className={cn(cls, 'text-foreground')}>{renderInline(text, `h-${idx}`)}</h3>;
        }
        if (block.type === 'quote') {
          return <blockquote key={idx} className="border-l-2 border-primary/50 pl-3 text-muted-foreground">{block.lines.map((l, i) => <p key={i}>{renderInline(l, `q-${idx}-${i}`)}</p>)}</blockquote>;
        }
        if (block.type === 'ul') {
          return <ul key={idx} className="list-disc space-y-1 pl-5">{block.lines.map((l, i) => <li key={i}>{renderInline(l, `ul-${idx}-${i}`)}</li>)}</ul>;
        }
        if (block.type === 'ol') {
          return <ol key={idx} className="list-decimal space-y-1 pl-5">{block.lines.map((l, i) => <li key={i}>{renderInline(l, `ol-${idx}-${i}`)}</li>)}</ol>;
        }
        if (block.type === 'table') {
          const rows = block.lines.map((l) => l.split('|').map((c) => c.trim()).filter((c, i, arr) => !(i === 0 && c === '') && !(i === arr.length - 1 && c === '')));
          const [head, ...body] = rows.filter((_, i) => i !== 1);
          return (
            <div key={idx} className="overflow-x-auto rounded-lg border">
              <table className="w-full text-left text-xs">
                <thead className="bg-muted/40"><tr>{head?.map((c, i) => <th key={i} className="px-3 py-2 font-semibold text-foreground">{renderInline(c, `th-${idx}-${i}`)}</th>)}</tr></thead>
                <tbody>{body.map((row, ri) => <tr key={ri} className="border-t">{row.map((c, ci) => <td key={ci} className="px-3 py-2 text-muted-foreground">{renderInline(c, `td-${idx}-${ri}-${ci}`)}</td>)}</tr>)}</tbody>
              </table>
            </div>
          );
        }
        return <p key={idx}>{block.lines.map((l, i) => <span key={i}>{i > 0 && <br />}{renderInline(l, `p-${idx}-${i}`)}</span>)}</p>;
      })}
    </div>
  );
}

function formatMessageTime(iso: string) {
  try {
    return new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  } catch {
    return '';
  }
}

export function ChatMessage({ message, isLatestAssistant, canRegenerate, onRegenerate, onFeedback, onAction }: ChatMessageProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error('Could not copy message');
    }
  };

  return (
    <div className={cn('flex w-full', isUser ? 'justify-end' : 'justify-start')}>
      <div className={cn('max-w-[92%] space-y-2 sm:max-w-[85%]', isUser ? 'items-end' : 'items-start')}>
        {!isUser && message.capability && message.capability !== 'general' && (
          <div className="flex items-center gap-2 px-1">
            <Badge variant="soft" className="text-[10px]">{capabilityLabels[message.capability]}</Badge>
            {message.demo && <span className="text-[10px] text-muted-foreground">Local demo</span>}
          </div>
        )}
        <div
          className={cn(
            'rounded-2xl px-4 py-3 shadow-sm',
            isUser
              ? 'rounded-br-md bg-foreground text-background'
              : 'rounded-bl-md border bg-card text-foreground',
          )}
        >
          {isUser ? (
            <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
          ) : (
            <MarkdownBlock content={message.content} />
          )}
        </div>

        <div className={cn('flex items-center gap-2 px-1 text-[10px] text-muted-foreground', isUser ? 'justify-end' : 'justify-start')}>
          <span>{formatMessageTime(message.createdAt)}</span>
        </div>

        {!isUser && message.suggestedActions && message.suggestedActions.length > 0 && (
          <div className="flex flex-wrap gap-2 px-1">
            {message.suggestedActions.map((action) => (
              <button
                key={`${action.label}-${action.to ?? action.prompt ?? ''}`}
                type="button"
                onClick={() => onAction?.(action)}
                className="rounded-full border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {action.label}
              </button>
            ))}
          </div>
        )}

        {!isUser && (
          <div className="flex items-center gap-1 px-1">
            <Button variant="ghost" size="icon" className="size-7 text-muted-foreground" onClick={copy} aria-label="Copy response">
              {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={cn('size-7 text-muted-foreground', message.feedback === 'up' && 'text-primary-text')}
              onClick={() => onFeedback?.(message.feedback === 'up' ? null : 'up')}
              aria-label="Helpful"
              aria-pressed={message.feedback === 'up'}
            >
              <ThumbsUp className="size-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={cn('size-7 text-muted-foreground', message.feedback === 'down' && 'text-primary-text')}
              onClick={() => onFeedback?.(message.feedback === 'down' ? null : 'down')}
              aria-label="Not helpful"
              aria-pressed={message.feedback === 'down'}
            >
              <ThumbsDown className="size-3.5" />
            </Button>
            {isLatestAssistant && canRegenerate && (
              <Button variant="ghost" size="icon" className="size-7 text-muted-foreground" onClick={onRegenerate} aria-label="Regenerate response">
                <RefreshCw className="size-3.5" />
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
