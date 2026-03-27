import React, { createContext, useContext, useEffect, useState } from 'react';
import { RoleType, MISSIONS, Mission } from '@/lib/missions';
import { format } from 'date-fns';
import confetti from 'canvas-confetti';
import { useToast } from './use-toast';

interface CompletedHistory {
  id: string;
  missionId: string;
  text: string;
  xp: number;
  date: string;
  timestamp: number;
}

interface AppState {
  name: string;
  role: RoleType | null;
  totalXP: number;
  completedToday: string[];
  history: CompletedHistory[];
  lastActiveDate: string;
}

const DEFAULT_STATE: AppState = {
  name: '',
  role: null,
  totalXP: 0,
  completedToday: [],
  history: [],
  lastActiveDate: '',
};

interface LevelUpContextType {
  state: AppState;
  isLoaded: boolean;
  currentLevel: number;
  xpProgress: number;
  dailyMissions: Mission[];
  setName: (name: string) => void;
  setRole: (role: RoleType) => void;
  completeMission: (mission: Mission) => void;
  resetProgress: () => void;
}

const LevelUpContext = createContext<LevelUpContextType | null>(null);

export function LevelUpProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);
  const [isLoaded, setIsLoaded] = useState(false);
  const { toast } = useToast();

  // Load state from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('levelup_state');
    const today = format(new Date(), 'yyyy-MM-dd');
    
    if (saved) {
      const parsed = JSON.parse(saved) as AppState;
      // Daily reset logic
      if (parsed.lastActiveDate !== today) {
        parsed.completedToday = [];
        parsed.lastActiveDate = today;
      }
      setState(parsed);
    } else {
      setState({ ...DEFAULT_STATE, lastActiveDate: today });
    }
    setIsLoaded(true);
  }, []);

  // Save state to local storage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('levelup_state', JSON.stringify(state));
    }
  }, [state, isLoaded]);

  const setName = (name: string) => setState(prev => ({ ...prev, name }));
  
  const setRole = (role: RoleType) => setState(prev => ({ ...prev, role }));

  const currentLevel = Math.floor(state.totalXP / 100) + 1;
  const xpProgress = state.totalXP % 100;

  const triggerLevelUp = (newLevel: number) => {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#a855f7', '#06b6d4', '#ffffff']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#a855f7', '#06b6d4', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    toast({
      title: `LEVEL UP! 🎉`,
      description: `You reached Level ${newLevel}! Keep pushing!`,
      duration: 5000,
      className: "bg-card border-primary/50 box-glow text-foreground",
    });
  };

  const completeMission = (mission: Mission) => {
    if (state.completedToday.includes(mission.id)) return;

    const newXP = state.totalXP + mission.xp;
    const newLevel = Math.floor(newXP / 100) + 1;
    
    const historyEntry: CompletedHistory = {
      id: crypto.randomUUID(),
      missionId: mission.id,
      text: mission.text,
      xp: mission.xp,
      date: format(new Date(), 'yyyy-MM-dd'),
      timestamp: Date.now()
    };

    setState(prev => ({
      ...prev,
      totalXP: newXP,
      completedToday: [...prev.completedToday, mission.id],
      history: [historyEntry, ...prev.history].slice(0, 100) // Keep last 100
    }));

    if (newLevel > currentLevel) {
      triggerLevelUp(newLevel);
    } else {
      toast({
        title: `+${mission.xp} XP Gained!`,
        description: "Mission completed.",
        duration: 2000,
      });
    }
  };

  const resetProgress = () => {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      setState({ ...DEFAULT_STATE, lastActiveDate: format(new Date(), 'yyyy-MM-dd') });
      localStorage.removeItem('levelup_state');
    }
  };

  const dailyMissions = MISSIONS.filter(m => m.role === state.role);

  return (
    <LevelUpContext.Provider 
      value={{ 
        state, 
        isLoaded, 
        currentLevel, 
        xpProgress, 
        dailyMissions, 
        setName, 
        setRole, 
        completeMission,
        resetProgress
      }}
    >
      {children}
    </LevelUpContext.Provider>
  );
}

export const useLevelUp = () => {
  const context = useContext(LevelUpContext);
  if (!context) throw new Error('useLevelUp must be used within LevelUpProvider');
  return context;
};
