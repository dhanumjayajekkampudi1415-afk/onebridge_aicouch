export type CoachModuleId =
  | 'career-assistant'
  | 'skill-intelligence'
  | 'learning-path'
  | 'knowledge-assistant'
  | 'learning-studio'
  | 'adaptive-learning'
  | 'resources';

/** A link from one feature to the next relevant feature. */
export interface CoachLink {
  label: string;
  to: string;
}

/** One capability inside a module. */
export interface CoachFeature {
  id: string;
  label: string;
  description: string;
  /** Contextual links shown when this feature is opened. */
  actions?: CoachLink[];
}

export interface CoachModule {
  id: CoachModuleId;
  label: string;
  shortLabel: string;
  path: string;
  description: string;
  icon: string;
  features: CoachFeature[];
  /** The order of the journey through this module. */
  flow: string[];
  /** Feature-to-feature links available on every page of the module. */
  related: CoachLink[];
  /** The single recommended next action. */
  next: CoachLink;
  /** Short prompts shown in the chat welcome for this capability. */
  suggestedPrompts: string[];
  /** Keywords/phrases used by the local demo intent router. */
  intentKeywords: string[];
}

/** Context passed between features via the URL. */
export interface CoachContext {
  topic?: string | null;
  goal?: string | null;
  from?: string | null;
  feature?: string | null;
}

export type MessageRole = 'user' | 'assistant';

export type MessageStatus = 'ready' | 'pending' | 'error';

export interface SuggestedAction {
  label: string;
  prompt?: string;
  to?: string;
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: string;
  status: MessageStatus;
  capability?: CoachModuleId | 'general';
  suggestedActions?: SuggestedAction[];
  /** True when this message is local demo/orchestration output, not a real AI response. */
  demo?: boolean;
  feedback?: 'up' | 'down' | null;
}

export interface Conversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
}
