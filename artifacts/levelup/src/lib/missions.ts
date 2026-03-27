export type RoleType = 'Software Engineer' | 'Artist' | 'Author';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Mission {
  id: string;
  role: RoleType;
  text: string;
  difficulty: Difficulty;
  xp: number;
}

export const XP_REWARDS = {
  easy: 10,
  medium: 20,
  hard: 30,
};

export const MISSIONS: Mission[] = [
  // Software Engineer
  { id: 'se-1', role: 'Software Engineer', text: 'Solve 1 coding problem (LeetCode/HackerRank)', difficulty: 'medium', xp: XP_REWARDS.medium },
  { id: 'se-2', role: 'Software Engineer', text: 'Read docs or tech article for 20 mins', difficulty: 'easy', xp: XP_REWARDS.easy },
  { id: 'se-3', role: 'Software Engineer', text: 'Build or refactor a small feature', difficulty: 'hard', xp: XP_REWARDS.hard },
  
  // Artist
  { id: 'art-1', role: 'Artist', text: 'Sketch freely for 20 minutes', difficulty: 'medium', xp: XP_REWARDS.medium },
  { id: 'art-2', role: 'Artist', text: 'Study anatomy, perspective, or color for 15 mins', difficulty: 'easy', xp: XP_REWARDS.easy },
  { id: 'art-3', role: 'Artist', text: 'Finish one small drawing or painting', difficulty: 'hard', xp: XP_REWARDS.hard },
  
  // Author
  { id: 'auth-1', role: 'Author', text: 'Write 300 words', difficulty: 'medium', xp: XP_REWARDS.medium },
  { id: 'auth-2', role: 'Author', text: 'Read for 20 minutes', difficulty: 'easy', xp: XP_REWARDS.easy },
  { id: 'auth-3', role: 'Author', text: 'Edit one old paragraph or page deeply', difficulty: 'hard', xp: XP_REWARDS.hard },
];
