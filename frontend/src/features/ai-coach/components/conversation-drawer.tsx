import { useMemo, useState } from 'react';
import { History, MessageSquarePlus, MoreHorizontal, Pencil, Search, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import type { Conversation } from '../types';

interface ConversationDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onRename: (id: string, title: string) => void;
  onDelete: (id: string) => void;
  onClear: (id: string) => void;
}

function formatTime(iso: string) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  } catch {
    return '';
  }
}

export function ConversationDrawer({
  open,
  onOpenChange,
  conversations,
  activeId,
  onSelect,
  onNew,
  onRename,
  onDelete,
  onClear,
}: ConversationDrawerProps) {
  const [query, setQuery] = useState('');
  const [renameId, setRenameId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return conversations;
    return conversations.filter((c) => {
      if (c.title.toLowerCase().includes(q)) return true;
      return c.messages.some((m) => m.content.toLowerCase().includes(q));
    });
  }, [conversations, query]);

  const openRename = (c: Conversation) => {
    setRenameId(c.id);
    setRenameValue(c.title);
  };

  const submitRename = () => {
    if (!renameId) return;
    const clean = renameValue.trim();
    if (!clean) { toast.error('Conversation name cannot be empty'); return; }
    onRename(renameId, clean);
    setRenameId(null);
    toast.success('Conversation renamed');
  };

  const confirmDelete = () => {
    if (!confirmDeleteId) return;
    onDelete(confirmDeleteId);
    setConfirmDeleteId(null);
    toast.success('Conversation deleted');
  };

  const handleClear = (id: string) => {
    onClear(id);
    toast.success('Conversation cleared');
  };

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="left" className="w-[320px] p-0 sm:max-w-[360px]">
          <SheetHeader className="border-b pr-12">
            <SheetTitle className="flex items-center gap-2 text-base">
              <History className="size-4 text-primary-text" aria-hidden /> Conversations
            </SheetTitle>
            <SheetDescription>Your chat history is saved locally on this device.</SheetDescription>
          </SheetHeader>

          <div className="space-y-3 p-4">
            <Button className="w-full justify-start" size="sm" onClick={() => { onNew(); onOpenChange(false); }}>
              <MessageSquarePlus className="size-4" aria-hidden /> New chat
            </Button>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search conversations"
                className="pl-9 pr-8"
                aria-label="Search conversations"
              />
              {query && (
                <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" onClick={() => setQuery('')} aria-label="Clear search">
                  <X className="size-4" />
                </button>
              )}
            </div>
          </div>

          <ScrollArea className="h-[calc(100dvh-220px)] px-2 pb-4">
            {filtered.length === 0 ? (
              <div className="px-3 py-8 text-center">
                <p className="text-sm font-medium text-foreground">{query ? 'No matching conversations' : 'No conversations yet'}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {query ? 'Try a different search term.' : 'Start a new chat and it will appear here.'}
                </p>
              </div>
            ) : (
              <ul className="space-y-1">
                {filtered.map((c) => (
                  <li key={c.id}>
                    <div
                      className={cn(
                        'group flex items-center gap-2 rounded-lg border border-transparent px-2 py-2 transition-colors hover:bg-muted/50',
                        c.id === activeId && 'border-border bg-muted/40',
                      )}
                    >
                      <button
                        type="button"
                        className="min-w-0 flex-1 text-left"
                        onClick={() => { onSelect(c.id); onOpenChange(false); }}
                      >
                        <p className="truncate text-sm font-medium text-foreground">{c.title}</p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">
                          {formatTime(c.updatedAt)} · {c.messages.length} message{c.messages.length === 1 ? '' : 's'}
                        </p>
                      </button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="size-7 shrink-0 text-muted-foreground opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100" aria-label={`Conversation options for ${c.title}`}>
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onSelect={() => openRename(c)}><Pencil className="size-4" /> Rename</DropdownMenuItem>
                          <DropdownMenuItem onSelect={() => handleClear(c.id)}><X className="size-4" /> Clear messages</DropdownMenuItem>
                          <DropdownMenuItem variant="destructive" onSelect={() => setConfirmDeleteId(c.id)}><Trash2 className="size-4" /> Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </ScrollArea>
        </SheetContent>
      </Sheet>

      <Dialog open={!!renameId} onOpenChange={(v) => { if (!v) setRenameId(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rename conversation</DialogTitle>
            <DialogDescription>Give this conversation a name that is easy to find later.</DialogDescription>
          </DialogHeader>
          <Input value={renameValue} onChange={(e) => setRenameValue(e.target.value)} aria-label="Conversation name" maxLength={80} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); submitRename(); } }} />
          <DialogFooter>
            <Button variant="outline" onClick={() => setRenameId(null)}>Cancel</Button>
            <Button onClick={submitRename}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!confirmDeleteId} onOpenChange={(v) => { if (!v) setConfirmDeleteId(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete conversation?</DialogTitle>
            <DialogDescription>This removes the conversation from this device. This action cannot be undone.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmDeleteId(null)}>Cancel</Button>
            <Button variant="destructive" onClick={confirmDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
