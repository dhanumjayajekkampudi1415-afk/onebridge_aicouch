import { coachModules, COACH_BASE_PATH, withCoachContext } from './modules';
import type { CoachModule, CoachModuleId, SuggestedAction } from '../types';

export interface OrchestratorResult {
  capability: CoachModuleId | 'general';
  content: string;
  suggestedActions: SuggestedAction[];
  demo: true;
}

const CAPABILITY_LABELS: Record<CoachModuleId, string> = {
  'career-assistant': 'AI Career Assistant',
  'skill-intelligence': 'Smart Skill Intelligence',
  'learning-path': 'Personalised Learning Path',
  'knowledge-assistant': 'AI Knowledge Assistant',
  'learning-studio': 'Interactive Learning Studio',
  'adaptive-learning': 'Adaptive Learning & Performance',
  'resources': 'AI Learning Resources',
};

function normalize(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').replace(/\s+/g, ' ').trim();
}

function scoreModule(text: string, module: CoachModule) {
  const n = normalize(text);
  let score = 0;
  for (const keyword of module.intentKeywords) {
    const k = normalize(keyword);
    if (!k) continue;
    if (n === k) score += 6;
    else if (n.includes(k)) score += k.includes(' ') ? 4 : 2;
  }
  return score;
}

export function detectCapability(text: string): CoachModuleId | 'general' {
  const ranked = coachModules
    .map((module) => ({ id: module.id, score: scoreModule(text, module) }))
    .sort((a, b) => b.score - a.score);
  const best = ranked[0];
  if (!best || best.score < 2) return 'general';
  // Ambiguous when top two are very close; prefer asking the user to clarify.
  const second = ranked[1];
  if (second && best.score - second.score <= 1 && best.score < 5) return 'general';
  return best.id;
}

function contextualActions(module: CoachModule, topic: string): SuggestedAction[] {
  const context = { topic: topic || null, from: 'chat' };
  const actions: SuggestedAction[] = [];
  for (const feature of module.features.slice(0, 2)) {
    const first = feature.actions?.[0];
    if (first) actions.push({ label: first.label, to: withCoachContext(first.to, context) });
  }
  actions.push({ label: `Open ${module.shortLabel}`, to: withCoachContext(module.path, context) });
  actions.push({ label: module.next.label, to: withCoachContext(module.next.to, context) });
  // de-dup by label+to
  const seen = new Set<string>();
  return actions.filter((a) => {
    const key = `${a.label}|${a.to ?? ''}|${a.prompt ?? ''}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 4);
}

function modulePlan(module: CoachModule) {
  return module.features.slice(0, 4).map((f) => `- **${f.label}:** ${f.description}`).join('\n');
}

export function buildLocalResponse(input: string): OrchestratorResult {
  const text = input.trim();
  const capability = detectCapability(text);
  const demoNote = '> **Local demo mode:** No real AI service is connected in this phase. This message shows which AI Coach capability was identified and what the real feature will do once connected. No assessment, roadmap, quiz, or skill analysis was actually performed.';

  if (capability === 'general') {
    const options = coachModules
      .slice(0, 4)
      .map((m) => `- **${m.label}:** ${m.description}`)
      .join('\n');
    return {
      capability,
      demo: true,
      content: [
        demoNote,
        '',
        "I couldn't confidently map that request to a single capability yet. I can help through the AI Coach conversation once you tell me a bit more.",
        '',
        '### Pick a direction',
        options,
        '',
        '**Try adding one detail:** your goal, current level (beginner/intermediate/advanced), or the topic you care about.',
      ].join('\n'),
      suggestedActions: [
        { label: 'Help me choose a career', prompt: 'Help me choose a career path based on my interests.' },
        { label: 'Create a learning roadmap', prompt: 'Create a 30-day learning roadmap for a beginner.' },
        { label: 'Explain a concept', prompt: 'Explain a difficult concept in simple words.' },
        { label: 'Recommend resources', prompt: 'Recommend beginner-friendly learning resources for SQL.' },
      ],
    };
  }

  const module = coachModules.find((m) => m.id === capability)!;
  const topic = text.length > 80 ? `${text.slice(0, 77).trimEnd()}...` : text;

  const capabilityBody: Record<CoachModuleId, string> = {
    'career-assistant': [
      `### Identified capability: ${CAPABILITY_LABELS['career-assistant']}`,
      `**Your request (captured):** "${topic}"`,
      '',
      'When the real AI service is connected, this capability will gather your stage, interests, and constraints, then produce a career direction and roadmap.',
      '',
      '### What this capability can do',
      modulePlan(module),
      '',
      '### Helpful next step (demo)',
      'Reply with: your current stage (student/graduate/career break/working professional), your interest area, and your target role if you have one.',
    ].join('\n'),
    'skill-intelligence': [
      `### Identified capability: ${CAPABILITY_LABELS['skill-intelligence']}`,
      `**Your request (captured):** "${topic}"`,
      '',
      'When connected, this capability will assess your current skills, compare them with a target role, and show real gaps. No skill score was calculated in this demo.',
      '',
      '### What this capability can do',
      modulePlan(module),
      '',
      '### Helpful next step (demo)',
      'Reply with: your target role and the skills you already know (for example: Python, SQL, communication).',
    ].join('\n'),
    'learning-path': [
      `### Identified capability: ${CAPABILITY_LABELS['learning-path']}`,
      `**Your request (captured):** "${topic}"`,
      '',
      'When connected, this capability will generate a personalised week-by-week roadmap based on your goal and level. No roadmap was generated in this demo.',
      '',
      '### What this capability can do',
      modulePlan(module),
      '',
      '### Helpful next step (demo)',
      'Reply with: the topic/role, your level (beginner/intermediate/advanced), and how much time you can study per week.',
    ].join('\n'),
    'knowledge-assistant': [
      `### Identified capability: ${CAPABILITY_LABELS['knowledge-assistant']}`,
      `**Your request (captured):** "${topic}"`,
      '',
      'When connected, this capability will explain the concept step by step, adapt to your level, and use examples. No AI explanation was generated in this demo.',
      '',
      '### What this capability can do',
      modulePlan(module),
      '',
      '### Helpful next step (demo)',
      'Reply with: the concept you want explained and your level. Example: "Explain recursion for a beginner with a small example."',
    ].join('\n'),
    'learning-studio': [
      `### Identified capability: ${CAPABILITY_LABELS['learning-studio']}`,
      `**Your request (captured):** "${topic}"`,
      '',
      'When connected, this capability will open the right visual/interactive learning experience (diagram, 3D, simulation, or guided demo). No visual session was generated in this demo.',
      '',
      '### What this capability can do',
      modulePlan(module),
      '',
      '### Helpful next step (demo)',
      'Reply with: the concept and the format you prefer (diagram, flowchart, 3D, or simulation).',
    ].join('\n'),
    'adaptive-learning': [
      `### Identified capability: ${CAPABILITY_LABELS['adaptive-learning']}`,
      `**Your request (captured):** "${topic}"`,
      '',
      'When connected, this capability will generate a real quiz/assessment and analyse your results. No quiz was generated and no score was calculated in this demo.',
      '',
      '### What this capability can do',
      modulePlan(module),
      '',
      '### Helpful next step (demo)',
      'Reply with: the topic, number of questions, and difficulty (easy/medium/hard).',
    ].join('\n'),
    'resources': [
      `### Identified capability: ${CAPABILITY_LABELS['resources']}`,
      `**Your request (captured):** "${topic}"`,
      '',
      'When connected, this capability will recommend real learning resources matched to your goal and level. No resources were fetched or ranked in this demo.',
      '',
      '### What this capability can do',
      modulePlan(module),
      '',
      '### Helpful next step (demo)',
      'Reply with: the topic, your level, and the format you prefer (video, documentation, practice, or project).',
    ].join('\n'),
  };

  return {
    capability,
    demo: true,
    content: [demoNote, '', capabilityBody[capability]].join('\n'),
    suggestedActions: contextualActions(module, text),
  };
}

export function suggestedPromptsFor(capability: CoachModuleId | 'general') {
  if (capability === 'general') return coachModules.slice(0, 3).flatMap((m) => m.suggestedPrompts.slice(0, 1));
  return coachModules.find((m) => m.id === capability)?.suggestedPrompts ?? [];
}

export const capabilityLabels = CAPABILITY_LABELS;
export { COACH_BASE_PATH };
