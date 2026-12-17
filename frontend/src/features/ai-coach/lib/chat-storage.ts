import type { CoachModuleId, Conversation } from '../types';

const STORAGE_KEY = 'ob.ai-coach.conversations.v1';

function now() {
  return new Date().toISOString();
}

function safeParse(raw: string | null): Conversation[] {
  if (!raw) return [];
  try {
    const value = JSON.parse(raw) as unknown;
    if (!Array.isArray(value)) return [];
    return value.filter(isConversation);
  } catch {
    return [];
  }
}

function isConversation(value: unknown): value is Conversation {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === 'string' &&
    typeof v.title === 'string' &&
    typeof v.createdAt === 'string' &&
    typeof v.updatedAt === 'string' &&
    Array.isArray(v.messages)
  );
}

export function loadConversations(): Conversation[] {
  if (typeof window === 'undefined') return [];
  try {
    return safeParse(window.localStorage.getItem(STORAGE_KEY)).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  } catch {
    return [];
  }
}

export function saveConversations(conversations: Conversation[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  } catch {
    // Storage may be full or unavailable; keep the in-memory state working.
  }
}

export function createConversation(seed?: { title?: string; capability?: CoachModuleId | 'general' }): Conversation {
  const ts = now();
  return {
    id: `conv-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: seed?.title?.trim() || 'New conversation',
    createdAt: ts,
    updatedAt: ts,
    messages: [],
  };
}

export function touchConversation(conversation: Conversation): Conversation {
  return { ...conversation, updatedAt: now() };
}

export function titleFromText(text: string) {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return 'New conversation';
  return clean.length > 48 ? `${clean.slice(0, 48).trimEnd()}...` : clean;
}
