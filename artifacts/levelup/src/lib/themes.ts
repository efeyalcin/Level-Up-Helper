export interface ThemeDef {
  id: string;
  name: string;
  tagline: string;
  emoji: string;
  primary: string;
  secondary: string;
}

export const THEMES: ThemeDef[] = [
  {
    id: 'forge',
    name: 'FORGE',
    tagline: 'Dark tactical ops',
    emoji: '⚒️',
    primary: '#F59E0B',
    secondary: '#84CC16',
  },
  {
    id: 'nova',
    name: 'NOVA',
    tagline: 'Electric & energized',
    emoji: '⚡',
    primary: '#818CF8',
    secondary: '#FB923C',
  },
];
