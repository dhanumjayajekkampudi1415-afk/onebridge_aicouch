import { FEATURE_PATHS } from '@/constants/routes';
import type { CoachContext, CoachModule } from '../types';

const base = FEATURE_PATHS['ai-coach'];

export const COACH_BASE_PATH = base;

export const coachModules: CoachModule[] = [
  {
    id: 'career-assistant',
    label: 'AI Career Assistant',
    shortLabel: 'Career Assistant',
    path: `${base}/career-assistant`,
    description: 'Guidance for every career stage, from first steps to advancement.',
    icon: 'Compass',
    suggestedPrompts: [
      'Help me choose a career path in tech',
      'I am a final-year student. What roles fit me?',
      'How do I return to work after a career break?',
    ],
    intentKeywords: ['career', 'job', 'role', 'profession', 'resume gap', 'return to work', 'graduate', 'placement', 'interview path', 'promotion', 'switch career'],
    features: [
      { id: 'student', label: 'Student Career Guidance', description: 'Explore options while you study.' },
      { id: 'graduate', label: 'Graduate Career Guidance', description: 'Move from study into your first role.' },
      { id: 'gap', label: 'Career Gap Guidance', description: 'Rebuild momentum after a career break.' },
      { id: 'return', label: 'Return-to-Work Guidance', description: 'Plan a confident return to work.' },
      { id: 'experienced', label: 'Experienced Professional Guidance', description: 'Advance or change direction.' },
      { id: 'discovery', label: 'Career Discovery', description: 'Find roles that fit your strengths.' },
      {
        id: 'assessment',
        label: 'Career Assessment',
        description: 'Check interests, strengths and role fit.',
        actions: [{ label: 'See recommended skills', to: `${base}/skill-intelligence?feature=assessment` }],
      },
      {
        id: 'roadmap',
        label: 'Career Roadmap',
        description: 'A step-by-step path to your target role.',
        actions: [
          { label: 'Identify required skills', to: `${base}/skill-intelligence?feature=gap` },
          { label: 'Build learning path', to: `${base}/learning-path?feature=generator` },
        ],
      },
      { id: 'tracker', label: 'Career Growth Tracker', description: 'Track milestones and outcomes.' },
    ],
    flow: [
      'Choose career stage',
      'Assess your fit',
      'Review recommendations',
      'Build a roadmap',
      'Identify skill gaps',
      'Start a learning path',
    ],
    related: [
      { label: 'Smart Skill Intelligence', to: `${base}/skill-intelligence` },
      { label: 'Personalised Learning Path', to: `${base}/learning-path` },
      { label: 'AI Learning Resources', to: `${base}/resources` },
    ],
    next: { label: 'Assess your skills', to: `${base}/skill-intelligence?feature=assessment` },
  },
  {
    id: 'skill-intelligence',
    label: 'Smart Skill Intelligence',
    shortLabel: 'Skill Intelligence',
    path: `${base}/skill-intelligence`,
    description: 'See what you know, what is missing and what to learn next.',
    icon: 'BrainCircuit',
    suggestedPrompts: [
      'Analyse my technical skills for a frontend role',
      'What skills do I need to become a data analyst?',
      'Find the gap between my skills and my target role',
    ],
    intentKeywords: ['skill', 'skills', 'gap', 'strength', 'weakness', 'assess my', 'what do i need', 'missing', 'competency', 'ability'],
    features: [
      { id: 'assessment', label: 'Skill Assessment', description: 'Measure your current skill level.' },
      {
        id: 'gap',
        label: 'Skill Gap Analysis',
        description: 'Compare your skills with a target role.',
        actions: [
          { label: 'Improve this skill', to: `${base}/learning-path?feature=generator` },
          { label: 'Find learning resources', to: `${base}/resources` },
        ],
      },
      { id: 'strengths', label: 'Strength Identification', description: 'The areas where you already excel.' },
      { id: 'weaknesses', label: 'Weakness Detection', description: 'Areas that need focused practice.' },
      { id: 'technical', label: 'Technical Skill Mapping', description: 'Map skills to real-world tasks.' },
      { id: 'industry', label: 'Industry Skill Recommendations', description: 'Skills employers look for now.' },
      { id: 'growth', label: 'Skill Growth Tracker', description: 'Watch your skills improve over time.' },
    ],
    flow: [
      'Select career goal',
      'Assess existing skills',
      'Identify skill gaps',
      'Recommend skills',
      'Generate learning path',
    ],
    related: [
      { label: 'AI Career Assistant', to: `${base}/career-assistant` },
      { label: 'Personalised Learning Path', to: `${base}/learning-path` },
      { label: 'Adaptive Learning', to: `${base}/adaptive-learning` },
    ],
    next: { label: 'Generate a learning path', to: `${base}/learning-path?feature=generator` },
  },
  {
    id: 'learning-path',
    label: 'Personalised Learning Path',
    shortLabel: 'Learning Path',
    path: `${base}/learning-path`,
    description: 'A roadmap shaped around your goal, level and pace.',
    icon: 'Route',
    suggestedPrompts: [
      'Create a 30-day Python learning roadmap for a beginner',
      'Build a learning path to become a web developer',
      'Give me a weekly plan to learn SQL',
    ],
    intentKeywords: ['roadmap', 'learning path', 'plan', 'study plan', '30-day', 'week', 'curriculum', 'milestone', 'beginner path', 'learn step by step'],
    features: [
      {
        id: 'generator',
        label: 'AI Roadmap Generator',
        description: 'Create a plan for your target role.',
        actions: [
          { label: 'Ask AI Tutor', to: `${base}/knowledge-assistant?feature=chat` },
          { label: 'Explore in 3D', to: `${base}/learning-studio?feature=3d` },
        ],
      },
      { id: 'beginner', label: 'Beginner Learning Path', description: 'Start with the fundamentals.' },
      { id: 'intermediate', label: 'Intermediate Learning Path', description: 'Build depth and confidence.' },
      { id: 'advanced', label: 'Advanced Learning Path', description: 'Work on complex, real-world tasks.' },
      {
        id: 'topic',
        label: 'Topic-wise Learning Plans',
        description: 'Focused plans for individual topics.',
        actions: [
          { label: 'Practise this topic', to: `${base}/adaptive-learning?feature=practice` },
          { label: 'Find resources', to: `${base}/resources` },
        ],
      },
      { id: 'milestones', label: 'Learning Milestones', description: 'Clear checkpoints along the way.' },
      {
        id: 'projects',
        label: 'Project-based Learning',
        description: 'Learn by building real projects.',
        actions: [{ label: 'Find project references', to: `${base}/resources?feature=projects` }],
      },
      { id: 'resources', label: 'Resource Recommendations', description: 'Curated lessons, videos and reads.' },
      { id: 'progress', label: 'Roadmap Progress', description: 'See how far you have come.' },
    ],
    flow: [
      'Select goal',
      'Identify current level',
      'Generate roadmap',
      'Select topic',
      'Learn concept',
      'Practise',
      'Track progress',
    ],
    related: [
      { label: 'AI Knowledge Assistant', to: `${base}/knowledge-assistant` },
      { label: 'Interactive Learning Studio', to: `${base}/learning-studio` },
      { label: 'Adaptive Learning', to: `${base}/adaptive-learning` },
    ],
    next: { label: 'Practise a topic', to: `${base}/adaptive-learning?feature=quiz` },
  },
  {
    id: 'knowledge-assistant',
    label: 'AI Knowledge Assistant',
    shortLabel: 'Knowledge Assistant',
    path: `${base}/knowledge-assistant`,
    description: 'Ask questions, clear doubts and get concepts explained simply.',
    icon: 'MessageSquareText',
    suggestedPrompts: [
      'Explain machine learning in simple language',
      'What is recursion? Give me an example',
      'Summarise this topic for quick revision',
    ],
    intentKeywords: ['explain', 'what is', 'how does', 'why', 'define', 'concept', 'doubt', 'understand', 'teach me', 'meaning', 'difference between', 'summary', 'notes'],
    features: [
      {
        id: 'chat',
        label: 'AI Chat Tutor',
        description: 'Step-by-step explanations in a conversation.',
        actions: [
          { label: 'Visualise concept', to: `${base}/learning-studio?feature=visual` },
          { label: 'Generate quiz', to: `${base}/adaptive-learning?feature=quiz` },
        ],
      },
      { id: 'concept', label: 'Concept Explanation', description: 'Understand ideas in plain language.' },
      { id: 'code', label: 'Code Explanation', description: 'See what code does and why.' },
      { id: 'doc-qa', label: 'Document-based Q&A', description: 'Ask questions about your materials.' },
      { id: 'simplify', label: 'Simplify Difficult Topics', description: 'Break hard topics into simple parts.' },
      {
        id: 'notes',
        label: 'AI Notes and Summaries',
        description: 'Turn lessons into short, reusable notes.',
        actions: [{ label: 'Save to resources', to: `${base}/resources?feature=saved` }],
      },
      { id: 'doubts', label: 'Doubt Clarification', description: 'Get unstuck quickly.' },
      { id: 'history', label: 'Conversation History', description: 'Revisit earlier questions and answers.' },
    ],
    flow: [
      'Ask a question',
      'Receive explanation',
      'Explore related concepts',
      'Open visual learning',
      'Practise with a quiz',
      'Save notes',
    ],
    related: [
      { label: 'Interactive Learning Studio', to: `${base}/learning-studio` },
      { label: 'Adaptive Learning', to: `${base}/adaptive-learning` },
      { label: 'AI Learning Resources', to: `${base}/resources` },
    ],
    next: { label: 'Visualise a concept', to: `${base}/learning-studio?feature=visual` },
  },
  {
    id: 'learning-studio',
    label: 'Interactive Learning Studio',
    shortLabel: 'Learning Studio',
    path: `${base}/learning-studio`,
    description: 'Learn by seeing, listening and interacting.',
    icon: 'Box',
    suggestedPrompts: [
      'Teach me how a neural network works visually',
      'Show me a flowchart for how the web works',
      'Explain sorting with a visual example',
    ],
    intentKeywords: ['visual', 'visualise', 'visualize', '3d', 'diagram', 'flowchart', 'mind map', 'animation', 'simulate', 'simulation', 'show me', 'interactive'],
    features: [
      {
        id: '3d',
        label: '3D Learning',
        description: 'Rotate, zoom and explore models. Viewer connects in Phase 3.',
        actions: [
          { label: 'Ask for explanation', to: `${base}/knowledge-assistant?feature=concept` },
          { label: 'Test your knowledge', to: `${base}/adaptive-learning?feature=quiz` },
        ],
      },
      {
        id: 'visual',
        label: 'Visual Learning',
        description: 'Diagrams, mind maps and flowcharts.',
        actions: [{ label: 'Test your knowledge', to: `${base}/adaptive-learning?feature=quiz` }],
      },
      { id: 'multilingual', label: 'Multilingual Learning', description: 'English, Telugu, Hindi, Tamil and more.' },
      { id: 'voice', label: 'Voice Learning', description: 'Voice questions and spoken explanations (Phase 3).' },
      { id: 'simulations', label: 'Interactive Simulations', description: 'Guided demonstrations and experiments.' },
    ],
    flow: [
      'Select concept',
      'Choose learning mode',
      'Explore concept',
      'Ask AI tutor',
      'Take assessment',
    ],
    related: [
      { label: 'AI Knowledge Assistant', to: `${base}/knowledge-assistant` },
      { label: 'Adaptive Learning', to: `${base}/adaptive-learning` },
      { label: 'AI Learning Resources', to: `${base}/resources` },
    ],
    next: { label: 'Test your knowledge', to: `${base}/adaptive-learning?feature=quiz` },
  },
  {
    id: 'adaptive-learning',
    label: 'Adaptive Learning & Performance',
    shortLabel: 'Adaptive Learning',
    path: `${base}/adaptive-learning`,
    description: 'Practise, measure and adapt your study plan to your performance.',
    icon: 'Activity',
    suggestedPrompts: [
      'Generate a 10-question quiz on Python functions',
      'Test my knowledge of JavaScript basics',
      'Help me revise with flashcards for SQL',
    ],
    intentKeywords: ['quiz', 'test', 'practice', 'practise', 'assess', 'assessment', 'flashcard', 'revision', 'revise', 'score', 'performance', 'weak topic', 'exam'],
    features: [
      { id: 'assessment', label: 'Knowledge Assessment', description: 'Check what you have learned.' },
      {
        id: 'quiz',
        label: 'AI Quiz Generator',
        description: 'Quizzes tailored to your level.',
        actions: [
          { label: 'Review incorrect topics', to: `${base}/adaptive-learning?feature=weak-topics` },
          { label: 'Update learning path', to: `${base}/learning-path?feature=generator` },
        ],
      },
      { id: 'practice', label: 'Topic-wise Practice', description: 'Practise one topic at a time.' },
      { id: 'planner', label: 'Smart Study Planner', description: 'A plan that fits your schedule.' },
      { id: 'flashcards', label: 'Revision and Flashcards', description: 'Review and remember key points.' },
      {
        id: 'weak-topics',
        label: 'Weak Topic Recommendations',
        description: 'Focus where it matters most.',
        actions: [{ label: 'Improve with skills view', to: `${base}/skill-intelligence?feature=weaknesses` }],
      },
      { id: 'difficulty', label: 'Adaptive Difficulty', description: 'Questions that grow with you.' },
      { id: 'analytics', label: 'Progress Analytics', description: 'See trends in your performance.' },
      { id: 'journal', label: 'Learning Journal', description: 'Reflect on what you learned.' },
    ],
    flow: [
      'Choose topic',
      'Generate quiz',
      'Attempt assessment',
      'Analyse results',
      'Identify weak topics',
      'Recommend revision',
      'Update learning path',
    ],
    related: [
      { label: 'Smart Skill Intelligence', to: `${base}/skill-intelligence` },
      { label: 'Personalised Learning Path', to: `${base}/learning-path` },
      { label: 'AI Learning Resources', to: `${base}/resources` },
    ],
    next: { label: 'Update your learning path', to: `${base}/learning-path?feature=generator` },
  },
  {
    id: 'resources',
    label: 'AI Learning Resources',
    shortLabel: 'Learning Resources',
    path: `${base}/resources`,
    description: 'Learning materials matched to your path and career goal.',
    icon: 'BookOpen',
    suggestedPrompts: [
      'Recommend beginner-friendly resources to learn SQL',
      'Find videos and docs for learning React',
      'Suggest practice projects for Python',
    ],
    intentKeywords: ['resource', 'resources', 'video', 'videos', 'documentation', 'docs', 'tutorial', 'course', 'material', 'recommend', 'where can i learn', 'links', 'book'],
    features: [
      { id: 'recommended', label: 'Recommended Learning Resources', description: 'Picked for your current goal.' },
      { id: 'docs', label: 'Documentation Library', description: 'Guides and reference material.' },
      { id: 'videos', label: 'Video Learning Resources', description: 'Watch and learn at your pace.' },
      { id: 'coding', label: 'Coding Practice Resources', description: 'Hands-on exercises and challenges.' },
      { id: 'projects', label: 'Project References', description: 'Example projects to learn from.' },
      {
        id: 'topics',
        label: 'Topic-wise Learning Materials',
        description: 'Everything organised by topic.',
        actions: [
          { label: 'Ask AI Tutor', to: `${base}/knowledge-assistant?feature=chat` },
          { label: 'Practise this topic', to: `${base}/adaptive-learning?feature=practice` },
        ],
      },
      { id: 'saved', label: 'Saved Resources', description: 'Keep your favourite materials close.' },
      { id: 'recommendations', label: 'Resource Recommendations', description: 'Suggestions based on your progress.' },
    ],
    flow: [
      'Search a topic',
      'Discover resources',
      'Select a resource',
      'Learn',
      'Ask AI tutor',
      'Practise',
    ],
    related: [
      { label: 'AI Knowledge Assistant', to: `${base}/knowledge-assistant` },
      { label: 'Adaptive Learning', to: `${base}/adaptive-learning` },
      { label: 'Personalised Learning Path', to: `${base}/learning-path` },
    ],
    next: { label: 'Apply resources to your path', to: `${base}/learning-path?feature=generator` },
  },
];

export function getCoachModuleById(id: string): CoachModule | undefined {
  return coachModules.find((m) => m.id === id);
}

export function getCoachModuleByPath(pathname: string): CoachModule | undefined {
  const normalized = pathname.replace(/\/$/, '') || '/';
  return coachModules.find((m) => (m.path === base ? normalized === base : normalized.startsWith(m.path)));
}

/** Suggested prompts shown on the welcome screen (one per capability + a couple extras). */
export const welcomePrompts = [
  'Help me choose a career',
  'Analyse my technical skills',
  'Create a personalised learning roadmap',
  'Explain a difficult concept in simple words',
  'Generate a practice quiz',
  'Recommend learning resources',
];

/** Append shared context to a feature link without losing its own query string. */
export function withCoachContext(to: string, context: CoachContext): string {
  const [pathname, query = ''] = to.split('?');
  const params = new URLSearchParams(query);
  for (const [key, value] of Object.entries(context)) {
    if (value) params.set(key, value);
  }
  const search = params.toString();
  return search ? `${pathname}?${search}` : pathname;
}
