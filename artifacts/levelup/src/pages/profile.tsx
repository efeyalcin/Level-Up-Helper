import { useLevelUp } from '@/hooks/use-level-up';
import { MobileLayout } from '@/components/mobile-layout';
import { Settings, Snowflake, Flame, Zap, Target } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ROLES, ACHIEVEMENTS, XP_PER_LEVEL } from '@/lib/game-data';
import { motion } from 'framer-motion';

export default function Profile() {
  const { state, globalLevel, currentTitle, resetProgress } = useLevelUp();

  const unlocked = new Set(state.unlockedAchievements || []);
  const unlockedCount = unlocked.size;
  const totalAchievements = ACHIEVEMENTS.length;

  return (
    <MobileLayout>
      <div className="px-6 pt-12 pb-6 space-y-8">

        {/* Avatar + Identity */}
        <header className="text-center">
          <div className="w-24 h-24 mx-auto bg-gradient-to-tr from-primary to-secondary rounded-full p-1 shadow-[0_0_30px_rgba(168,85,247,0.4)] mb-4">
            <div className="w-full h-full bg-card rounded-full flex items-center justify-center border-2 border-black">
              <span className="text-4xl font-display font-bold text-white">{state.name.charAt(0).toUpperCase()}</span>
            </div>
          </div>
          <h1 className="text-3xl font-display font-bold text-white">{state.name}</h1>
          <p className="text-primary font-bold tracking-widest text-sm uppercase mt-1">{currentTitle}</p>
          <p className="text-muted-foreground text-sm mt-1">Level {globalLevel} · {state.globalXP.toLocaleString()} XP</p>
        </header>

        {/* Quick Stats Bar */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { icon: Flame, label: 'Streak', value: state.streak, color: 'text-orange-400' },
            { icon: Zap, label: 'Total XP', value: state.globalXP >= 1000 ? `${(state.globalXP/1000).toFixed(1)}k` : state.globalXP, color: 'text-primary' },
            { icon: Target, label: 'Missions', value: state.history.length, color: 'text-secondary' },
            { icon: Snowflake, label: 'Freezes', value: state.streakFreezes || 0, color: 'text-blue-400' },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="glass-panel p-3 rounded-2xl flex flex-col items-center text-center">
              <Icon className={`w-5 h-5 ${color} mb-1`} />
              <p className="text-white font-bold text-base">{value}</p>
              <p className="text-[9px] text-muted-foreground uppercase tracking-wide">{label}</p>
            </div>
          ))}
        </div>

        {/* Roles with XP bars */}
        <section>
          <h3 className="text-lg font-display font-bold text-white mb-3">My Roles</h3>
          <div className="space-y-3">
            {state.selectedRoles.map(roleId => {
              const role = ROLES.find(r => r.id === roleId);
              const prog = state.roleProgress[roleId] || { xp: 0, level: 1, skillXP: {} };
              if (!role) return null;
              const xpInLevel = prog.xp % XP_PER_LEVEL;
              return (
                <div key={roleId} className={cn("glass-panel p-4 rounded-2xl relative overflow-hidden")}>
                  <div className={`absolute right-0 top-0 bottom-0 w-1.5 bg-gradient-to-b ${role.colorFrom} ${role.colorTo} opacity-60`} />
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${role.colorFrom} ${role.colorTo} p-[1.5px]`}>
                      <div className="w-full h-full bg-card rounded-[9px] flex items-center justify-center">
                        <role.icon className="w-4.5 h-4.5 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-baseline">
                        <span className="text-white font-bold text-sm">{role.name}</span>
                        <span className="text-xs text-muted-foreground">Lv {prog.level} · {xpInLevel}/100 XP</span>
                      </div>
                    </div>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${role.colorFrom} ${role.colorTo}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${xpInLevel}%` }}
                      transition={{ duration: 0.8, type: 'spring' }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Achievements */}
        <section>
          <div className="flex justify-between items-end mb-3">
            <h3 className="text-lg font-display font-bold text-white">Achievements</h3>
            <span className="text-sm font-medium text-muted-foreground">{unlockedCount}/{totalAchievements}</span>
          </div>

          {/* Progress bar */}
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-4">
            <motion.div
              className="h-full bg-gradient-to-r from-yellow-500 to-orange-400"
              initial={{ width: 0 }}
              animate={{ width: `${(unlockedCount / totalAchievements) * 100}%` }}
              transition={{ duration: 1, type: 'spring' }}
            />
          </div>

          {/* Achievement grid */}
          <div className="grid grid-cols-1 gap-2">
            {ACHIEVEMENTS.map(a => {
              const isUnlocked = unlocked.has(a.id);
              return (
                <motion.div
                  key={a.id}
                  layout
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-xl border transition-all",
                    isUnlocked
                      ? "glass-panel border-yellow-500/20 bg-yellow-500/5"
                      : "border-white/5 bg-black/30 opacity-50"
                  )}
                >
                  <div className={cn(
                    "w-11 h-11 rounded-full flex items-center justify-center text-xl shrink-0",
                    isUnlocked ? "bg-yellow-500/15" : "bg-white/5 grayscale"
                  )}>
                    {isUnlocked ? a.emoji : '🔒'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className={cn("font-bold text-sm", isUnlocked ? "text-white" : "text-muted-foreground")}>{a.name}</h4>
                    <p className="text-xs text-muted-foreground/80 mt-0.5 truncate">{a.desc}</p>
                  </div>
                  {a.freezeReward && isUnlocked && (
                    <div className="flex items-center gap-1 text-blue-400 shrink-0">
                      <Snowflake className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-bold">+1</span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Reset */}
        <section className="pt-4 border-t border-white/5">
          <button
            onClick={resetProgress}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl border border-destructive/30 text-destructive font-bold bg-destructive/10 hover:bg-destructive hover:text-white transition-all"
          >
            <Settings className="w-5 h-5" />
            Reset All Progress
          </button>
        </section>

      </div>
    </MobileLayout>
  );
}
