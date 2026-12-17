import { useDocumentTitle } from '@/hooks/use-document-title';
import { ChatShell } from '../../components/chat-shell';

/**
 * Knowledge Assistant deep route.
 * Reuses the same chatbot (no separate chat UI) with a context label.
 */
export default function KnowledgeAssistantPage() {
  useDocumentTitle('AI Coach - Knowledge Assistant');
  return <ChatShell contextLabel="Knowledge Assistant mode â€” ask a concept question to get started." />;
}
