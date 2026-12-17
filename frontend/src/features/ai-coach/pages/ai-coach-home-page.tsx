import { useDocumentTitle } from '@/hooks/use-document-title';
import { ChatShell } from '../components/chat-shell';

/** AI Coach entry point: chatbot-first experience (local demo, no real AI connected). */
export default function AiCoachHomePage() {
  useDocumentTitle('AI Coach');
  return <ChatShell />;
}
