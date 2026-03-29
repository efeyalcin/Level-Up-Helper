import { useState } from 'react';
import { useLevelUp } from '@/hooks/use-level-up';
import { MobileLayout } from '@/components/mobile-layout';
import { XPBar } from '@/components/xp-bar';
import { MissionCard } from '@/components/mission-card';
import { FocusModal } from '@/components/focus-modal';
import { Target, Flame, Shield, Snowflake, TrendingUp } from 'lucide-react';
import { ROLES, XP_PER_LEVEL, Mission, getStreakMultiplier, getStreakBonusLabel } from '@/lib/game-data';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { format } from 'date-fns';

export default function Home() {
  const {
    state,
    globalLevel,
    globalXPProgress,
    currentTitle,
    setActiveRole,
    getActiveDailyMissions,
    completeMission,
    isMissionCompleted,
    getRoleProgress,
    deleteCustomMission,
    useStreakFreeze,
  } = useLevelUp();

  const [focusMission, setFocusMission] = useState<Mission | null>(null);

  const activeRoleData = ROLES.find(r => r.id === state.activeRole);
  const dailyMissions = getActiveDailyMissions();
  const roleProgress = activeRoleData ? getRoleProgress(activeRoleData.id) : { xp: 0, level: 1, skillXP: {} };
  const roleXPProgress = roleProgress.xp % XP_PER_LEVEL;

  const completedCount = dailyMissions.filter(m => isMissionCompleted(m.id, m.type)).length;
  const allCompleted = dailyMissions.length > 0 && completedCount === dailyMissions.length;

  const streakMult = getStreakMultiplier(state.streak);
  const streakBonusLabel = getStreakBonusLabel(state.streak);

  const today = format(new Date(), 'yyyy-MM-dd');
  const completedToday = state.history.some(h => h.date === today);
  const canUseFreeze = (state.streakFreezes || 0) > 0 && state.streak > 0 && !completedToday;

  const remaining = dailyMissions.length - completedCount;
  let guidanceMsg = '';
  if (state.streak > 0 && remaining === 1) guidanceMsg = 'One more mission to maintain streak.';
  else if (remaining > 0 && roleXPProgress >= 70) guidanceMsg = `${activeRoleData?.name} level-up incoming.`;
  else if (remaining > 0 && globalXPProgress >= 80) guidanceMsg = 'Global rank-up imminent.';

  const handleFocusComplete = (focusBonus: number) => {
    if (!focusMission) return;
    completeMission(focusMission, state.activeRole, focusBonus);
    setFocusMission(null);
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'MORNING BRIEFING' : hour < 17 ? 'AFTERNOON OPS' : 'EVENING DEBRIEF';

  return (
    <MobileLayout>
      <div className="px-5 pt-10 pb-6 space-y-5">

        {/* Header */}
        <header className="flex justify-between items-start">
          <div>
            <p className="text-[9px] font-mono font-bold text-primary/60 tracking-[0.25em] uppercase mb-1">// {greeting}</p>
            <h1 className="text-4xl font-display font-bold text-white text-glow leading-none">{state.name.toUpperCase()}</h1>
            <div className="inline-flex items-center gap-1.5 mt-2 px-2 py-1 border border-primary/30 bg-primary/8">
              <Shield className="w-3 h-3 text-primary" />
              <p className="text-primary text-[9px] font-bold uppercase tracking-[0.2em] font-mono">{currentTitle}</p>
            </div>
          </div>

          {/* Streak widget */}
          <div className="flex flex-col items-center gap-1">
            <div className={cn(
              "flex flex-col items-center justify-center py-2 px-3 border-t border-l border-r border-b",
              state.streak > 0
                ? "border-t-primary/60 border-l-primary/20 border-r-primary/20 border-b-primary/20 bg-primary/5"
                : "border-primary/10 bg-card"
            )}>
              <Flame className={cn("w-5 h-5", state.streak > 0 ? "text-primary" : "text-muted-foreground")} />
              <span className="stat-num text-sm font-bold mt-0.5 text-white">{state.streak}</span>
              <span className="text-[8px] text-muted-foreground/60 uppercase font-mono tracking-wider">STREAK</span>
            </div>
            {(state.streakFreezes || 0) > 0 && (
              <div className="flex items-center gap-0.5 text-sky-400">
                <Snowflake className="w-2.5 h-2.5" />
                <span className="text-[9px] font-bold font-mono">{state.streakFreezes}</span>
              </div>
            )}
          </div>
        </header>

        {/* Streak bonus alert */}
        {streakBonusLabel && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between px-4 py-2.5 border border-primary/30 border-t-primary/60 bg-primary/8"
          >
            <div className="flex items-center gap-2">
              <TrendingUp className="w-3.5 h-3.5 text-primary" />
              <span className="text-[10px] font-bold text-primary font-mono uppercase tracking-widest">{state.streak}D STREAK ACTIVE</span>
            </div>
            <span className="stat-num text-primary font-bold text-sm">{streakBonusLabel}</span>
          </motion.div>
        )}

        {/* Freeze CTA */}
        {canUseFreeze && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={useStreakFreeze}
            className="w-full flex items-center justify-between px-4 py-2.5 border border-sky-500/25 border-t-sky-500/50 bg-sky-500/5 text-sky-400 hover:bg-sky-500/10 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Snowflake className="w-3.5 h-3.5" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest">Protect streak today</span>
            </div>
            <span className="stat-num text-xs font-bold border border-sky-500/30 px-2 py-0.5">{state.streakFreezes} FREEZE{state.streakFreezes !== 1 ? 'S' : ''}</span>
          </motion.button>
        )}

        {/* Global XP Bar */}
        <XPBar level={globalLevel} xpProgress={globalXPProgress} title="GLOBAL RANK" />

        {/* Role Selector */}
        {state.selectedRoles.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {state.selectedRoles.map(roleId => {
              const role = ROLES.find(r => r.id === roleId);
              if (!role) return null;
              const isActive = state.activeRole === roleId;
              return (
                <button
                  key={roleId}
                  onClick={() => setActiveRole(roleId)}
                  className={cn(
                    "snap-start shrink-0 flex items-center gap-1.5 px-3 py-1.5 border transition-all text-[10px] font-bold font-mono uppercase tracking-widest",
                    isActive
                      ? "border-primary/60 border-t-primary bg-primary/10 text-primary"
                      : "border-white/8 text-muted-foreground hover:text-foreground hover:border-white/15"
                  )}
                >
                  <role.icon className="w-3 h-3" />
                  {role.name}
                </button>
              );
            })}
          </div>
        )}

        {/* Active Role Card */}
        {activeRoleData && (
          <div className="glass-panel p-4 relative overflow-hidden">
            {/* Cut-corner accent */}
            <div className="absolute top-0 right-0 w-0 h-0 border-t-[18px] border-r-[18px]"
              style={{ borderTopColor: 'hsl(38 92% 52% / 0.45)', borderRightColor: 'transparent' }} />

            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 bg-gradient-to-br ${activeRoleData.colorFrom} ${activeRoleData.colorTo} flex items-center justify-center`}>
                  <activeRoleData.icon className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-white uppercase tracking-wide leading-none">{activeRoleData.name}</h3>
                  <p className="text-[9px] text-muted-foreground font-mono uppercase tracking-widest mt-0.5">Level {roleProgress.level} Operative</p>
                </div>
              </div>
              <div className="text-right">
                <span className="stat-num text-lg font-bold text-primary">{roleXPProgress}</span>
                <span className="stat-num text-muted-foreground text-xs">/100</span>
              </div>
            </div>

            <div className="progress-track h-2 w-full">
              <motion.div
                className="h-full"
                style={{
                  background: `linear-gradient(90deg, hsl(38 92% 45%), hsl(38 92% 58%))`,
                  boxShadow: '0 0 8px hsl(38 92% 52% / 0.5)',
                }}
                initial={{ width: 0 }}
                animate={{ width: `${roleXPProgress}%` }}
                transition={{ duration: 0.8, type: 'spring' }}
              />
            </div>
          </div>
        )}

        {/* Guidance */}
        {guidanceMsg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 px-4 py-2.5 border border-secondary/25 border-t-secondary/60 bg-secondary/5 text-secondary text-[10px] font-mono font-bold uppercase tracking-widest"
          >
            <span className="text-sm">▶</span>
            <span>{guidanceMsg}</span>
          </motion.div>
        )}

        {/* Daily Quests */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <div className="section-label flex items-center gap-2">
              <Target className="w-4 h-4 text-primary" />
              <h3 className="font-display font-bold text-lg text-white uppercase tracking-wide">Daily Ops</h3>
            </div>
            {dailyMissions.length > 0 && (
              <span className="stat-num text-[10px] font-bold text-muted-foreground font-mono">{completedCount}/{dailyMissions.length}</span>
            )}
          </div>

          <div className="space-y-2">
            {dailyMissions.map((mission) => {
              const isCompleted = isMissionCompleted(mission.id, mission.type);
              return (
                <MissionCard
                  key={mission.id}
                  mission={mission}
                  isCompleted={isCompleted}
                  onComplete={() => completeMission(mission, state.activeRole)}
                  onFocus={!isCompleted ? (m) => setFocusMission(m) : undefined}
                  onDelete={mission.isCustom ? (m) => deleteCustomMission(m.id) : undefined}
                />
              );
            })}

            {allCompleted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center p-5 border border-secondary/30 border-t-secondary/60 bg-secondary/8 relative overflow-hidden"
              >
                <p className="text-secondary font-display font-bold text-lg uppercase tracking-wider">All Ops Complete</p>
                <p className="text-[10px] text-secondary/60 mt-1 font-mono uppercase tracking-widest">Outstanding performance, operative.</p>
              </motion.div>
            )}
          </div>
        </section>
      </div>

      {focusMission && (
        <FocusModal
          mission={focusMission}
          isOpen={!!focusMission}
          onClose={() => setFocusMission(null)}
          onComplete={handleFocusComplete}
        />
      )}
    </MobileLayout>
  );
}
