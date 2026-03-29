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

  // Guidance message
  const remaining = dailyMissions.length - completedCount;
  let guidanceMsg = '';
  if (state.streak > 0 && remaining === 1) guidanceMsg = 'One more mission to keep your streak alive!';
  else if (remaining > 0 && roleXPProgress >= 70) guidanceMsg = `Close to leveling up ${activeRoleData?.name}!`;
  else if (remaining > 0 && globalXPProgress >= 80) guidanceMsg = 'Almost at the next global level!';

  const handleFocusComplete = (focusBonus: number) => {
    if (!focusMission) return;
    completeMission(focusMission, state.activeRole, focusBonus);
    setFocusMission(null);
  };

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning,';
    if (h < 17) return 'Good Afternoon,';
    return 'Good Evening,';
  })();

  return (
    <MobileLayout>
      <div className="px-6 pt-12 pb-6 space-y-6">

        {/* Header */}
        <header className="flex justify-between items-start">
          <div>
            <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">{greeting}</p>
            <h1 className="text-3xl font-display font-bold text-white text-glow truncate">{state.name}</h1>
            <div className="inline-flex items-center gap-1.5 mt-1.5 px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
              <Shield className="w-3.5 h-3.5 text-primary" />
              <p className="text-primary text-xs font-bold uppercase tracking-wider">{currentTitle}</p>
            </div>
          </div>

          {/* Streak widget */}
          <div className="flex flex-col items-center gap-1">
            <div className="flex flex-col items-center justify-center p-3 glass-panel rounded-2xl border-orange-500/20 bg-orange-500/5 min-w-[60px]">
              <Flame className={cn("w-6 h-6", state.streak > 0 ? "text-orange-500 fill-orange-500/20" : "text-muted-foreground")} />
              <span className="text-sm font-bold mt-0.5">{state.streak}</span>
              <span className="text-[9px] text-muted-foreground uppercase tracking-wide">streak</span>
            </div>
            {(state.streakFreezes || 0) > 0 && (
              <div className="flex items-center gap-1 text-blue-400">
                <Snowflake className="w-3 h-3" />
                <span className="text-[10px] font-bold">{state.streakFreezes}</span>
              </div>
            )}
          </div>
        </header>

        {/* Streak bonus banner */}
        {streakBonusLabel && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-orange-500/10 border border-orange-500/25"
          >
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-orange-400" />
              <span className="text-sm font-bold text-orange-300">{state.streak}-Day Streak Bonus Active</span>
            </div>
            <span className="text-orange-400 font-bold text-sm">{streakBonusLabel}</span>
          </motion.div>
        )}

        {/* Streak freeze CTA */}
        {canUseFreeze && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={useStreakFreeze}
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-blue-500/10 border border-blue-500/25 text-blue-300 hover:bg-blue-500/20 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Snowflake className="w-4 h-4" />
              <span className="text-sm font-medium">Protect your streak today</span>
            </div>
            <span className="text-xs font-bold bg-blue-500/20 px-2 py-1 rounded-lg">{state.streakFreezes} freeze{state.streakFreezes !== 1 ? 's' : ''}</span>
          </motion.button>
        )}

        {/* Global XP Bar */}
        <section>
          <XPBar level={globalLevel} xpProgress={globalXPProgress} title="GLOBAL RANK" />
        </section>

        {/* Role Selector */}
        {state.selectedRoles.length > 1 && (
          <section>
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar snap-x">
              {state.selectedRoles.map(roleId => {
                const role = ROLES.find(r => r.id === roleId);
                if (!role) return null;
                const isActive = state.activeRole === roleId;
                return (
                  <button
                    key={roleId}
                    onClick={() => setActiveRole(roleId)}
                    className={cn(
                      "snap-start shrink-0 flex items-center gap-2 px-4 py-2 rounded-full border transition-all",
                      isActive
                        ? "bg-white/10 border-white/20 text-white"
                        : "bg-transparent border-white/5 text-muted-foreground hover:text-white"
                    )}
                  >
                    <role.icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{role.name}</span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Active Role Card */}
        {activeRoleData && (
          <section>
            <div className="glass-panel p-5 rounded-3xl relative overflow-hidden">
              <div className={`absolute -right-10 -top-10 w-40 h-40 bg-gradient-to-br ${activeRoleData.colorFrom} ${activeRoleData.colorTo} opacity-10 rounded-full blur-[40px]`} />
              <div className="flex justify-between items-center mb-4 relative z-10">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${activeRoleData.colorFrom} ${activeRoleData.colorTo} p-[1.5px]`}>
                    <div className="w-full h-full bg-card rounded-[9px] flex items-center justify-center">
                      <activeRoleData.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-white">{activeRoleData.name}</h3>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">Level {roleProgress.level}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-display font-bold text-white">{roleXPProgress}<span className="text-sm text-muted-foreground">/100</span></span>
                </div>
              </div>
              <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden relative z-10">
                <motion.div
                  className={`h-full bg-gradient-to-r ${activeRoleData.colorFrom} ${activeRoleData.colorTo}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${roleXPProgress}%` }}
                  transition={{ duration: 1, type: "spring" }}
                />
              </div>
            </div>
          </section>
        )}

        {/* Guidance message */}
        {guidanceMsg && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 px-4 py-3 rounded-xl bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium"
          >
            <span>💡</span>
            <span>{guidanceMsg}</span>
          </motion.div>
        )}

        {/* Daily Quests */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-secondary" />
              <h3 className="text-xl font-display font-bold text-white">Daily Quests</h3>
            </div>
            {dailyMissions.length > 0 && (
              <span className="text-sm font-medium text-muted-foreground">{completedCount}/{dailyMissions.length} done</span>
            )}
          </div>

          <div className="space-y-3">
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
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center p-6 bg-success/10 border border-success/20 rounded-2xl relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-success/5 blur-xl" />
                <p className="text-success font-bold relative z-10">All daily quests completed! 🎉</p>
                <p className="text-sm text-success/70 mt-1 relative z-10">You're on fire — keep it up!</p>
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
