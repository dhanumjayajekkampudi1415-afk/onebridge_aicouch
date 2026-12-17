import { useCallback, useEffect, useMemo, useState } from 'react';
import { buildLocalResponse } from '../lib/chat-orchestrator';
import { createConversation, loadConversations, saveConversations, titleFromText, touchConversation } from '../lib/chat-storage';
import type { ChatMessage, Conversation } from '../types';

function uid(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function makeMessage(partial: Omit<ChatMessage, 'id' | 'createdAt'> & { id?: string; createdAt?: string }): ChatMessage {
  return {
    id: partial.id ?? uid(partial.role),
    createdAt: partial.createdAt ?? new Date().toISOString(),
    ...partial,
  };
}

export function useCoachChat() {
  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const loaded = loadConversations();
    return loaded.length > 0 ? loaded : [createConversation()];
  });
  const [activeId, setActiveId] = useState<string>(() => loadConversations()[0]?.id ?? '');
  const [isResponding, setIsResponding] = useState(false);

  useEffect(() => {
    saveConversations(conversations);
  }, [conversations]);

  const active = useMemo(
    () => conversations.find((c) => c.id === activeId) ?? conversations[0] ?? null,
    [conversations, activeId],
  );

  const updateConversation = useCallback((id: string, updater: (c: Conversation) => Conversation) => {
    setConversations((prev) => {
      const next = prev.map((c) => (c.id === id ? updater(c) : c));
      return next.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    });
  }, []);

  const startNewConversation = useCallback(() => {
    const conv = createConversation();
    setConversations((prev) => [conv, ...prev]);
    setActiveId(conv.id);
    return conv.id;
  }, []);

  const selectConversation = useCallback((id: string) => setActiveId(id), []);

  const renameConversation = useCallback((id: string, title: string) => {
    const clean = title.trim();
    if (!clean) return;
    updateConversation(id, (c) => ({ ...c, title: clean, updatedAt: new Date().toISOString() }));
  }, [updateConversation]);

  const deleteConversation = useCallback((id: string) => {
    setConversations((prev) => {
      const next = prev.filter((c) => c.id !== id);
      const ensured = next.length > 0 ? next : [createConversation()];
      if (activeId === id) setActiveId(ensured[0].id);
      return ensured;
    });
  }, [activeId]);

  const clearConversation = useCallback((id: string) => {
    updateConversation(id, (c) => touchConversation({ ...c, messages: [], title: 'New conversation' }));
  }, [updateConversation]);

  const sendMessage = useCallback(async (text: string) => {
    const content = text.trim();
    if (!content || !active || isResponding) return;
    const userMessage = makeMessage({ role: 'user', content, status: 'ready' });
    const convId = active.id;
    const isFirst = active.messages.length === 0;

    updateConversation(convId, (c) =>
      touchConversation({
        ...c,
        title: isFirst ? titleFromText(content) : c.title,
        messages: [...c.messages, userMessage],
      }),
    );

    setIsResponding(true);
    // Small local delay so the UI shows a thinking state; not fake AI processing.
    await new Promise((resolve) => setTimeout(resolve, 450));
    const result = buildLocalResponse(content);
    const assistantMessage = makeMessage({
      role: 'assistant',
      content: result.content,
      status: 'ready',
      capability: result.capability,
      suggestedActions: result.suggestedActions,
      demo: true,
    });

    updateConversation(convId, (c) =>
      touchConversation({ ...c, messages: [...c.messages, assistantMessage] }),
    );
    setIsResponding(false);
  }, [active, isResponding, updateConversation]);

  const regenerateLast = useCallback(async () => {
    if (!active || isResponding) return;
    const messages = active.messages;
    let lastAssistant = -1;
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].role === 'assistant') { lastAssistant = i; break; }
    }
    if (lastAssistant < 0) return;
    let lastUserBefore = -1;
    for (let i = lastAssistant - 1; i >= 0; i--) {
      if (messages[i].role === 'user') { lastUserBefore = i; break; }
    }
    if (lastUserBefore < 0) return;
    const source = messages[lastUserBefore].content;
    const convId = active.id;
    setIsResponding(true);
    await new Promise((resolve) => setTimeout(resolve, 350));
    const result = buildLocalResponse(source);
    updateConversation(convId, (c) => {
      const next = [...c.messages];
      next[lastAssistant] = {
        ...next[lastAssistant],
        content: result.content,
        capability: result.capability,
        suggestedActions: result.suggestedActions,
        createdAt: new Date().toISOString(),
        status: 'ready',
        demo: true,
        feedback: null,
      };
      return touchConversation({ ...c, messages: next });
    });
    setIsResponding(false);
  }, [active, isResponding, updateConversation]);

  const setFeedback = useCallback((messageId: string, feedback: 'up' | 'down' | null) => {
    if (!active) return;
    updateConversation(active.id, (c) => ({
      ...c,
      messages: c.messages.map((m) => (m.id === messageId ? { ...m, feedback } : m)),
    }));
  }, [active, updateConversation]);

  return {
    conversations,
    active,
    activeId: active?.id ?? null,
    isResponding,
    startNewConversation,
    selectConversation,
    renameConversation,
    deleteConversation,
    clearConversation,
    sendMessage,
    regenerateLast,
    setFeedback,
  };
}
