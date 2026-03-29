import {
  Code2, Palette, BookOpen, Layers, Music, TrendingUp, Globe, GraduationCap, Dumbbell, LucideIcon
} from 'lucide-react';

export type MissionType = 'daily' | 'weekly' | 'challenge';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Skill { id: string; name: string; }
export interface Mission {
  id: string;
  roleId: string;
  text: string;
  difficulty: Difficulty;
  xp: number;
  type: MissionType;
  skill: string;
  isCustom?: boolean;
}

export const CUSTOM_XP: Record<Difficulty, number> = {
  easy: 15,
  medium: 30,
  hard: 50,
};

export interface Role {
  id: string;
  name: string;
  tagline: string;
  colorFrom: string;
  colorTo: string;
  iconName: string;
  icon: LucideIcon;
  skills: Skill[];
  missions: Mission[];
}

export const XP_PER_LEVEL = 100;

export function getLevelFromXP(xp: number): number {
  return Math.floor(xp / XP_PER_LEVEL) + 1;
}

export function getXPProgress(xp: number): number {
  return xp % XP_PER_LEVEL;
}

export function getTitle(globalLevel: number): string {
  if (globalLevel <= 3) return "Novice";
  if (globalLevel <= 6) return "Apprentice";
  if (globalLevel <= 10) return "Adept";
  if (globalLevel <= 15) return "Journeyman";
  if (globalLevel <= 20) return "Expert";
  if (globalLevel <= 30) return "Master";
  return "Legend";
}

export const ROLES: Role[] = [
  {
    id: 'software-engineer',
    name: 'Software Engineer',
    tagline: 'Master machines, build logic.',
    colorFrom: 'from-blue-500',
    colorTo: 'to-cyan-400',
    iconName: 'Code2',
    icon: Code2,
    skills: [
      { id: 'problem-solving', name: 'Problem Solving' },
      { id: 'algorithms', name: 'Algorithms' },
      { id: 'backend', name: 'Backend' },
      { id: 'frontend', name: 'Frontend' },
      { id: 'devops', name: 'DevOps' },
      { id: 'system-design', name: 'System Design' }
    ],
    missions: [
      { id: 'se-d-1', roleId: 'software-engineer', text: 'Solve 1 coding problem', difficulty: 'medium', xp: 25, type: 'daily', skill: 'Problem Solving' },
      { id: 'se-d-2', roleId: 'software-engineer', text: 'Read a tech article for 20 mins', difficulty: 'easy', xp: 15, type: 'daily', skill: 'Backend' },
      { id: 'se-d-3', roleId: 'software-engineer', text: 'Build or refactor a small feature', difficulty: 'hard', xp: 50, type: 'daily', skill: 'Frontend' },
      { id: 'se-w-1', roleId: 'software-engineer', text: 'Build a small API or utility project', difficulty: 'hard', xp: 150, type: 'weekly', skill: 'System Design' },
      { id: 'se-c-1', roleId: 'software-engineer', text: 'Solve 7 coding problems in 7 days', difficulty: 'hard', xp: 250, type: 'challenge', skill: 'Algorithms' }
    ]
  },
  {
    id: 'artist',
    name: 'Artist',
    tagline: 'Create worlds, express emotion.',
    colorFrom: 'from-pink-500',
    colorTo: 'to-rose-400',
    iconName: 'Palette',
    icon: Palette,
    skills: [
      { id: 'sketching', name: 'Sketching' },
      { id: 'color-theory', name: 'Color Theory' },
      { id: 'composition', name: 'Composition' },
      { id: 'anatomy', name: 'Anatomy' },
      { id: 'digital-tools', name: 'Digital Tools' },
      { id: 'creativity', name: 'Creativity' }
    ],
    missions: [
      { id: 'art-d-1', roleId: 'artist', text: 'Sketch freely for 20 minutes', difficulty: 'medium', xp: 25, type: 'daily', skill: 'Sketching' },
      { id: 'art-d-2', roleId: 'artist', text: 'Study anatomy, perspective, or color', difficulty: 'easy', xp: 15, type: 'daily', skill: 'Color Theory' },
      { id: 'art-d-3', roleId: 'artist', text: 'Finish one small drawing or painting', difficulty: 'hard', xp: 50, type: 'daily', skill: 'Composition' },
      { id: 'art-w-1', roleId: 'artist', text: 'Create a portfolio piece', difficulty: 'hard', xp: 150, type: 'weekly', skill: 'Creativity' },
      { id: 'art-c-1', roleId: 'artist', text: 'Draw every day for 5 days', difficulty: 'medium', xp: 200, type: 'challenge', skill: 'Consistency' }
    ]
  },
  {
    id: 'author',
    name: 'Author',
    tagline: 'Craft narratives, shape minds.',
    colorFrom: 'from-amber-500',
    colorTo: 'to-orange-400',
    iconName: 'BookOpen',
    icon: BookOpen,
    skills: [
      { id: 'vocabulary', name: 'Vocabulary' },
      { id: 'storytelling', name: 'Storytelling' },
      { id: 'consistency', name: 'Consistency' },
      { id: 'editing', name: 'Editing' },
      { id: 'research', name: 'Research' },
      { id: 'creativity', name: 'Creativity' }
    ],
    missions: [
      { id: 'auth-d-1', roleId: 'author', text: 'Write 300 words', difficulty: 'medium', xp: 25, type: 'daily', skill: 'Consistency' },
      { id: 'auth-d-2', roleId: 'author', text: 'Read for 20 minutes', difficulty: 'easy', xp: 15, type: 'daily', skill: 'Vocabulary' },
      { id: 'auth-d-3', roleId: 'author', text: 'Edit one old paragraph or page', difficulty: 'hard', xp: 50, type: 'daily', skill: 'Editing' },
      { id: 'auth-w-1', roleId: 'author', text: 'Publish or complete one blog post', difficulty: 'hard', xp: 150, type: 'weekly', skill: 'Storytelling' },
      { id: 'auth-c-1', roleId: 'author', text: '7-day writing streak', difficulty: 'hard', xp: 200, type: 'challenge', skill: 'Consistency' }
    ]
  },
  {
    id: 'designer',
    name: 'Designer',
    tagline: 'Shape experiences, define aesthetics.',
    colorFrom: 'from-purple-500',
    colorTo: 'to-violet-400',
    iconName: 'Layers',
    icon: Layers,
    skills: [
      { id: 'typography', name: 'Typography' },
      { id: 'ux-research', name: 'UX Research' },
      { id: 'visual-design', name: 'Visual Design' },
      { id: 'prototyping', name: 'Prototyping' },
      { id: 'branding', name: 'Branding' },
      { id: 'motion', name: 'Motion' }
    ],
    missions: [
      { id: 'des-d-1', roleId: 'designer', text: 'Study design principles for 15 mins', difficulty: 'easy', xp: 15, type: 'daily', skill: 'Visual Design' },
      { id: 'des-d-2', roleId: 'designer', text: 'Redesign one UI element or screen', difficulty: 'medium', xp: 25, type: 'daily', skill: 'Prototyping' },
      { id: 'des-d-3', roleId: 'designer', text: 'Create a complete design component', difficulty: 'hard', xp: 50, type: 'daily', skill: 'Branding' },
      { id: 'des-w-1', roleId: 'designer', text: 'Design a full screen or landing page', difficulty: 'hard', xp: 150, type: 'weekly', skill: 'Visual Design' },
      { id: 'des-c-1', roleId: 'designer', text: 'Complete 5 UI redesign challenges', difficulty: 'hard', xp: 200, type: 'challenge', skill: 'Prototyping' }
    ]
  },
  {
    id: 'musician',
    name: 'Musician',
    tagline: 'Master sound, move hearts.',
    colorFrom: 'from-green-500',
    colorTo: 'to-emerald-400',
    iconName: 'Music',
    icon: Music,
    skills: [
      { id: 'theory', name: 'Theory' },
      { id: 'practice', name: 'Practice' },
      { id: 'composition', name: 'Composition' },
      { id: 'ear-training', name: 'Ear Training' },
      { id: 'performance', name: 'Performance' },
      { id: 'creativity', name: 'Creativity' }
    ],
    missions: [
      { id: 'mus-d-1', roleId: 'musician', text: 'Practice instrument for 20 mins', difficulty: 'easy', xp: 15, type: 'daily', skill: 'Practice' },
      { id: 'mus-d-2', roleId: 'musician', text: 'Learn a new chord or scale', difficulty: 'medium', xp: 25, type: 'daily', skill: 'Theory' },
      { id: 'mus-d-3', roleId: 'musician', text: 'Compose a short melody or riff', difficulty: 'hard', xp: 50, type: 'daily', skill: 'Composition' },
      { id: 'mus-w-1', roleId: 'musician', text: 'Record a short performance or cover', difficulty: 'hard', xp: 150, type: 'weekly', skill: 'Performance' },
      { id: 'mus-c-1', roleId: 'musician', text: 'Practice every day for 7 days', difficulty: 'hard', xp: 200, type: 'challenge', skill: 'Practice' }
    ]
  },
  {
    id: 'entrepreneur',
    name: 'Entrepreneur',
    tagline: 'Build value, change markets.',
    colorFrom: 'from-yellow-500',
    colorTo: 'to-amber-400',
    iconName: 'TrendingUp',
    icon: TrendingUp,
    skills: [
      { id: 'strategy', name: 'Strategy' },
      { id: 'marketing', name: 'Marketing' },
      { id: 'finance', name: 'Finance' },
      { id: 'leadership', name: 'Leadership' },
      { id: 'networking', name: 'Networking' },
      { id: 'product', name: 'Product' }
    ],
    missions: [
      { id: 'ent-d-1', roleId: 'entrepreneur', text: 'Read 1 business article or case study', difficulty: 'easy', xp: 15, type: 'daily', skill: 'Strategy' },
      { id: 'ent-d-2', roleId: 'entrepreneur', text: 'Work on a project for 30 mins', difficulty: 'medium', xp: 25, type: 'daily', skill: 'Product' },
      { id: 'ent-d-3', roleId: 'entrepreneur', text: 'Plan or refine a business idea', difficulty: 'hard', xp: 50, type: 'daily', skill: 'Strategy' },
      { id: 'ent-w-1', roleId: 'entrepreneur', text: 'Validate one business idea', difficulty: 'hard', xp: 150, type: 'weekly', skill: 'Strategy' },
      { id: 'ent-c-1', roleId: 'entrepreneur', text: 'Ship a micro-project in 48 hours', difficulty: 'hard', xp: 250, type: 'challenge', skill: 'Product' }
    ]
  },
  {
    id: 'language-learner',
    name: 'Language Learner',
    tagline: 'Bridge cultures, expand thought.',
    colorFrom: 'from-teal-500',
    colorTo: 'to-cyan-400',
    iconName: 'Globe',
    icon: Globe,
    skills: [
      { id: 'vocabulary', name: 'Vocabulary' },
      { id: 'grammar', name: 'Grammar' },
      { id: 'speaking', name: 'Speaking' },
      { id: 'listening', name: 'Listening' },
      { id: 'reading', name: 'Reading' },
      { id: 'writing', name: 'Writing' }
    ],
    missions: [
      { id: 'lang-d-1', roleId: 'language-learner', text: 'Learn 10 new words or phrases', difficulty: 'easy', xp: 15, type: 'daily', skill: 'Vocabulary' },
      { id: 'lang-d-2', roleId: 'language-learner', text: 'Complete a 15-min listening exercise', difficulty: 'medium', xp: 25, type: 'daily', skill: 'Listening' },
      { id: 'lang-d-3', roleId: 'language-learner', text: 'Write a paragraph in your target language', difficulty: 'hard', xp: 50, type: 'daily', skill: 'Writing' },
      { id: 'lang-w-1', roleId: 'language-learner', text: 'Have a 10-minute conversation', difficulty: 'hard', xp: 150, type: 'weekly', skill: 'Speaking' },
      { id: 'lang-c-1', roleId: 'language-learner', text: '7-day daily practice streak', difficulty: 'hard', xp: 200, type: 'challenge', skill: 'Consistency' }
    ]
  },
  {
    id: 'student',
    name: 'Student',
    tagline: 'Absorb knowledge, master focus.',
    colorFrom: 'from-indigo-500',
    colorTo: 'to-blue-400',
    iconName: 'GraduationCap',
    icon: GraduationCap,
    skills: [
      { id: 'focus', name: 'Focus' },
      { id: 'note-taking', name: 'Note-taking' },
      { id: 'problem-solving', name: 'Problem Solving' },
      { id: 'research', name: 'Research' },
      { id: 'memory', name: 'Memory' },
      { id: 'critical-thinking', name: 'Critical Thinking' }
    ],
    missions: [
      { id: 'stu-d-1', roleId: 'student', text: 'Study a subject for 30 mins', difficulty: 'easy', xp: 15, type: 'daily', skill: 'Focus' },
      { id: 'stu-d-2', roleId: 'student', text: 'Complete 1 practice problem set', difficulty: 'medium', xp: 25, type: 'daily', skill: 'Problem Solving' },
      { id: 'stu-d-3', roleId: 'student', text: "Summarize today's key learnings", difficulty: 'hard', xp: 50, type: 'daily', skill: 'Note-taking' },
      { id: 'stu-w-1', roleId: 'student', text: 'Complete a full chapter or module', difficulty: 'hard', xp: 150, type: 'weekly', skill: 'Focus' },
      { id: 'stu-c-1', roleId: 'student', text: '5-day no-distraction study streak', difficulty: 'hard', xp: 200, type: 'challenge', skill: 'Focus' }
    ]
  },
  {
    id: 'fitness-warrior',
    name: 'Fitness Warrior',
    tagline: 'Build strength, forge discipline.',
    colorFrom: 'from-red-500',
    colorTo: 'to-orange-400',
    iconName: 'Dumbbell',
    icon: Dumbbell,
    skills: [
      { id: 'strength', name: 'Strength' },
      { id: 'cardio', name: 'Cardio' },
      { id: 'flexibility', name: 'Flexibility' },
      { id: 'nutrition', name: 'Nutrition' },
      { id: 'recovery', name: 'Recovery' },
      { id: 'consistency', name: 'Consistency' }
    ],
    missions: [
      { id: 'fit-d-1', roleId: 'fitness-warrior', text: 'Complete a 20-min workout', difficulty: 'medium', xp: 25, type: 'daily', skill: 'Strength' },
      { id: 'fit-d-2', roleId: 'fitness-warrior', text: 'Stretch or do mobility work', difficulty: 'easy', xp: 15, type: 'daily', skill: 'Flexibility' },
      { id: 'fit-d-3', roleId: 'fitness-warrior', text: 'Complete a challenging full workout', difficulty: 'hard', xp: 50, type: 'daily', skill: 'Cardio' },
      { id: 'fit-w-1', roleId: 'fitness-warrior', text: 'Complete 5 workouts this week', difficulty: 'hard', xp: 150, type: 'weekly', skill: 'Consistency' },
      { id: 'fit-c-1', roleId: 'fitness-warrior', text: '30-day fitness challenge', difficulty: 'hard', xp: 300, type: 'challenge', skill: 'Consistency' }
    ]
  }
];

// ── Streak Bonus ────────────────────────────────────────────────────────────
export function getStreakMultiplier(streak: number): number {
  if (streak >= 14) return 0.20;
  if (streak >= 7)  return 0.10;
  if (streak >= 3)  return 0.05;
  return 0;
}

export function getStreakBonusLabel(streak: number): string {
  if (streak >= 14) return '+20% XP';
  if (streak >= 7)  return '+10% XP';
  if (streak >= 3)  return '+5% XP';
  return '';
}

// ── Achievements ─────────────────────────────────────────────────────────────
export interface AchievementDef {
  id: string;
  name: string;
  desc: string;
  emoji: string;
  freezeReward: boolean;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'first-mission',  name: 'First Steps',     desc: 'Complete your first mission',      emoji: '🎯', freezeReward: false },
  { id: 'missions-10',    name: 'Getting Serious',  desc: 'Complete 10 missions',             emoji: '📜', freezeReward: false },
  { id: 'missions-25',    name: 'Veteran',          desc: 'Complete 25 missions',             emoji: '🛡️', freezeReward: false },
  { id: 'missions-50',    name: 'Centurion',        desc: 'Complete 50 missions',             emoji: '⚔️', freezeReward: true  },
  { id: 'missions-100',   name: 'Legend',           desc: 'Complete 100 missions',            emoji: '🏆', freezeReward: true  },
  { id: 'streak-3',       name: 'On a Roll',        desc: 'Reach a 3-day streak',             emoji: '🔥', freezeReward: false },
  { id: 'streak-7',       name: 'Dedicated',        desc: 'Reach a 7-day streak',             emoji: '💪', freezeReward: true  },
  { id: 'streak-14',      name: 'Unstoppable',      desc: 'Reach a 14-day streak',            emoji: '⚡', freezeReward: true  },
  { id: 'streak-30',      name: 'Legend Run',       desc: 'Reach a 30-day streak',            emoji: '🌟', freezeReward: true  },
  { id: 'xp-100',         name: 'Century Club',     desc: 'Earn 100 total XP',                emoji: '💯', freezeReward: false },
  { id: 'xp-500',         name: 'XP Hoarder',       desc: 'Earn 500 total XP',                emoji: '💰', freezeReward: false },
  { id: 'xp-1000',        name: 'Power Surge',      desc: 'Earn 1,000 total XP',              emoji: '⚡', freezeReward: true  },
  { id: 'xp-5000',        name: 'Grand Master',     desc: 'Earn 5,000 total XP',              emoji: '👑', freezeReward: true  },
  { id: 'explorer',       name: 'Explorer',         desc: 'Join 3 or more roles',             emoji: '🗺️', freezeReward: false },
  { id: 'role-lvl-5',     name: 'Specialist',       desc: 'Reach Level 5 in any role',        emoji: '🎖️', freezeReward: false },
  { id: 'role-lvl-10',    name: 'Expert',           desc: 'Reach Level 10 in any role',       emoji: '🌠', freezeReward: true  },
  { id: 'custom-mission', name: 'Architect',        desc: 'Create your first custom mission', emoji: '🏗️', freezeReward: false },
  { id: 'focus-1',        name: 'In the Zone',      desc: 'Complete a focus session',         emoji: '🎯', freezeReward: false },
  { id: 'focus-5',        name: 'Flow State',       desc: 'Complete 5 focus sessions',        emoji: '🧘', freezeReward: true  },
];
