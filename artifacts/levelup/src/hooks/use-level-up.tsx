import React, { createContext, useContext, useEffect, useState } from 'react';
import { Mission, Role, MissionType, ROLES, getLevelFromXP, getXPProgress, getTitle, XP_PER_LEVEL, Difficulty } from '@/lib/game-data';
import { format, startOfWeek, differenceInCalendarDays, parseISO } from 'date-fns';
import confetti from 'canvas-confetti';
import { useToast } from './use-toast';

export interface RoleProgress {
  xp: number;
  level: number;
  skillXP: Record<string, number>;
}

export interface CompletedMission {
  id: string;
  missionId: string;
  roleId: string;
  text: string;
  xp: number;
  type: MissionType;
  skill: string;
  date: string;
  timestamp: number;
}

export interface AppState {
  name: string;
  selectedRoles: string[];
  activeRole: string;
  globalXP: number;
  roleProgress: Record<string, RoleProgress>;
  completedMissions: string[];
  history: CompletedMission[];
  streak: number;
  lastActiveDate: string;
  streakFreezes: number;
  customMissions: Mission[];
}

const DEFAULT_STATE: AppState = {
  name: '',
  selectedRoles: [],
  activeRole: '',
  globalXP: 0,
  roleProgress: {},
  completedMissions: [],
  history: [],
  streak: 0,
  lastActiveDate: '',
  streakFreezes: 0,
  customMissions: [],
};

interface LevelUpContextType {
  state: AppState;
  isLoaded: boolean;
  globalLevel: number;
  globalXPProgress: number;
  currentTitle: string;
  setName: (name: string) => void;
  setSelectedRoles: (roleIds: string[]) => void;
  setActiveRole: (roleId: string) => void;
  completeMission: (mission: Mission, roleId: string, focusBonus?: number) => void;
  getMissionKey: (missionId: string, type: MissionType) => string;
  isMissionCompleted: (missionId: string, type: MissionType) => boolean;
  getRoleProgress: (roleId: string) => RoleProgress;
  getActiveDailyMissions: () => Mission[];
  getActiveWeeklyMissions: () => Mission[];
  getActiveChallenges: () => Mission[];
  addCustomMission: (m: Omit<Mission, 'id' | 'isCustom'>) => void;
  deleteCustomMission: (id: string) => void;
  resetProgress: () => void;
}

const LevelUpContext = createContext<LevelUpContextType | null>(null);

export function LevelUpProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);
  const [isLoaded, setIsLoaded] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem('levelup_state_v2');
    const today = format(new Date(), 'yyyy-MM-dd');
    
    if (saved) {
      const parsed = JSON.parse(saved) as AppState;
      
      // Calculate streak logic based on dates
      if (parsed.lastActiveDate) {
        const lastActive = parseISO(parsed.lastActiveDate);
        const todayDate = parseISO(today);
        const diff = differenceInCalendarDays(todayDate, lastActive);
        
        if (diff > 1) {
          // Missed a day, streak resets
          parsed.streak = 0;
        }
      }
      
      // backward-compat: ensure new fields exist
      if (!parsed.customMissions) parsed.customMissions = [];
      setState(parsed);
    } else {
      // Try to migrate from v1
      const oldSaved = localStorage.getItem('levelup_state');
      if (oldSaved) {
        const oldParsed = JSON.parse(oldSaved);
        setState({
          ...DEFAULT_STATE,
          name: oldParsed.name || '',
          lastActiveDate: format(new Date(), 'yyyy-MM-dd')
        });
      } else {
        setState({ ...DEFAULT_STATE, lastActiveDate: today });
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('levelup_state_v2', JSON.stringify(state));
    }
  }, [state, isLoaded]);

  const setName = (name: string) => setState(prev => ({ ...prev, name }));
  
  const setSelectedRoles = (roleIds: string[]) => {
    setState(prev => {
      const roleProgress = { ...prev.roleProgress };
      roleIds.forEach(id => {
        if (!roleProgress[id]) {
          roleProgress[id] = { xp: 0, level: 1, skillXP: {} };
        }
      });
      return { ...prev, selectedRoles: roleIds, roleProgress };
    });
  };

  const setActiveRole = (activeRole: string) => setState(prev => ({ ...prev, activeRole }));

  const globalLevel = getLevelFromXP(state.globalXP);
  const globalXPProgress = getXPProgress(state.globalXP);
  const currentTitle = getTitle(globalLevel);

  const triggerLevelUp = (newLevel: number, type: 'global' | 'role' = 'global', roleName?: string) => {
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
      title: type === 'global' ? `LEVEL UP! 🎉` : `${roleName} LEVELED UP! 🎉`,
      description: `You reached Level ${newLevel}! Keep pushing!`,
      duration: 5000,
      className: "bg-card border-primary/50 box-glow text-foreground",
    });
  };

  const getMissionKey = (missionId: string, type: MissionType) => {
    if (type === 'daily') {
      return `${missionId}:${format(new Date(), 'yyyy-MM-dd')}`;
    } else if (type === 'weekly') {
      return `${missionId}:${format(startOfWeek(new Date(), { weekStartsOn: 1 }), 'yyyy-MM-dd')}`;
    }
    // Challenges only completed once
    return missionId;
  };

  const isMissionCompleted = (missionId: string, type: MissionType) => {
    return state.completedMissions.includes(getMissionKey(missionId, type));
  };

  const completeMission = (mission: Mission, roleId: string, focusBonus = 0) => {
    const key = getMissionKey(mission.id, mission.type);
    if (state.completedMissions.includes(key)) return;

    const today = format(new Date(), 'yyyy-MM-dd');
    let newStreak = state.streak;
    
    // Check if streak should increase (first mission of the day)
    const hasCompletedToday = state.history.some(h => h.date === today);
    if (!hasCompletedToday) {
      newStreak += 1;
    }

    const totalXP = mission.xp + focusBonus;
    const newGlobalXP = state.globalXP + totalXP;
    const newGlobalLevel = getLevelFromXP(newGlobalXP);
    
    const roleProg = state.roleProgress[roleId] || { xp: 0, level: 1, skillXP: {} };
    const newRoleXP = roleProg.xp + totalXP;
    const newRoleLevel = getLevelFromXP(newRoleXP);
    const newSkillXP = { ...roleProg.skillXP };
    newSkillXP[mission.skill] = (newSkillXP[mission.skill] || 0) + totalXP;

    const historyEntry: CompletedMission = {
      id: crypto.randomUUID(),
      missionId: mission.id,
      roleId,
      text: mission.text,
      xp: mission.xp,
      type: mission.type,
      skill: mission.skill,
      date: today,
      timestamp: Date.now()
    };

    setState(prev => ({
      ...prev,
      globalXP: newGlobalXP,
      streak: newStreak,
      lastActiveDate: today,
      completedMissions: [...prev.completedMissions, key],
      history: [historyEntry, ...prev.history].slice(0, 500),
      roleProgress: {
        ...prev.roleProgress,
        [roleId]: {
          xp: newRoleXP,
          level: newRoleLevel,
          skillXP: newSkillXP
        }
      }
    }));

    if (newGlobalLevel > globalLevel) {
      triggerLevelUp(newGlobalLevel, 'global');
    } else if (newRoleLevel > roleProg.level) {
      const roleName = ROLES.find(r => r.id === roleId)?.name;
      triggerLevelUp(newRoleLevel, 'role', roleName);
    } else {
      toast({
        title: focusBonus > 0 ? `+${totalXP} XP (Focus Bonus!)` : `+${totalXP} XP`,
        description: focusBonus > 0
          ? `${mission.xp} mission + ${focusBonus} focus bonus in ${mission.skill}.`
          : `Gained ${totalXP} XP in ${mission.skill}.`,
        duration: 2500,
      });
    }
  };

  const getRoleProgress = (roleId: string) => {
    return state.roleProgress[roleId] || { xp: 0, level: 1, skillXP: {} };
  };

  const getActiveDailyMissions = () => {
    const role = ROLES.find(r => r.id === state.activeRole);
    const preset = role ? role.missions.filter(m => m.type === 'daily') : [];
    const custom = (state.customMissions || []).filter(m => m.roleId === state.activeRole && m.type === 'daily');
    return [...preset, ...custom];
  };

  const getActiveWeeklyMissions = () => {
    const role = ROLES.find(r => r.id === state.activeRole);
    const preset = role ? role.missions.filter(m => m.type === 'weekly') : [];
    const custom = (state.customMissions || []).filter(m => m.roleId === state.activeRole && m.type === 'weekly');
    return [...preset, ...custom];
  };

  const getActiveChallenges = () => {
    const role = ROLES.find(r => r.id === state.activeRole);
    const preset = role ? role.missions.filter(m => m.type === 'challenge') : [];
    const custom = (state.customMissions || []).filter(m => m.roleId === state.activeRole && m.type === 'challenge');
    return [...preset, ...custom];
  };

  const addCustomMission = (m: Omit<Mission, 'id' | 'isCustom'>) => {
    const newMission: Mission = {
      ...m,
      id: `custom-${crypto.randomUUID()}`,
      isCustom: true,
    };
    setState(prev => ({ ...prev, customMissions: [...(prev.customMissions || []), newMission] }));
    toast({ title: 'Custom mission created!', description: `"${m.text}" added to your quest log.`, duration: 2500 });
  };

  const deleteCustomMission = (id: string) => {
    setState(prev => ({ ...prev, customMissions: (prev.customMissions || []).filter(m => m.id !== id) }));
    // Also remove from completedMissions to avoid ghost entries
    setState(prev => ({ ...prev, completedMissions: prev.completedMissions.filter(k => !k.startsWith(id)) }));
  };

  const resetProgress = () => {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      setState({ ...DEFAULT_STATE, lastActiveDate: format(new Date(), 'yyyy-MM-dd') });
      localStorage.removeItem('levelup_state_v2');
      localStorage.removeItem('levelup_state');
    }
  };

  return (
    <LevelUpContext.Provider 
      value={{ 
        state, 
        isLoaded, 
        globalLevel, 
        globalXPProgress,
        currentTitle,
        setName, 
        setSelectedRoles,
        setActiveRole,
        completeMission,
        getMissionKey,
        isMissionCompleted,
        getRoleProgress,
        getActiveDailyMissions,
        getActiveWeeklyMissions,
        getActiveChallenges,
        addCustomMission,
        deleteCustomMission,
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
