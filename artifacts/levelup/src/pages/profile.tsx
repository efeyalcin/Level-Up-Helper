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
  const pct = Math.round((unlockedCount / totalAchievements) * 100);

  return (
    <MobileLayout>
      <div className="px-5 pt-10 pb-6 space-y-7">

        {/* Identity block */}
        <header className="text-center">
          {/* Avatar diamond */}
          <div className="relative w-20 h-20 mx-auto mb-5">
            <div className="w-full h-full border-2 border-primary rotate-45 flex items-center justify-center"
              style={{ boxShadow: '0 0 25px hsl(38 92% 52% / 0.4), inset 0 0 15px hsl(38 92% 52% / 0.1)' }}>
              <span className="font-display font-bold text-3xl text-white -rotate-45 text-glow">
                {state.name.charAt(0).toUpperCase()}
              </span>
            </div>
          </div>
          <h1 className="font-display font-bold text-3xl text-white uppercase tracking-wide">{state.name}</h1>
          <p className="text-primary font-mono font-bold tracking-[0.2em] text-[10px] uppercase mt-1">{currentTitle}</p>
          <p className="text-muted-foreground text-[10px] font-mono mt-1 uppercase tracking-widest">
            Level {globalLevel} · <span className="stat-num">{state.globalXP.toLocaleString()}</span> XP
          </p>
        </header>

        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { icon: Flame,     label: 'STREAK',  value: state.streak,              accent: 'text-primary' },
            { icon: Zap,       label: 'XP',      value: state.globalXP >= 1000 ? `${(state.globalXP/1000).toFixed(1)}k` : state.globalXP, accent: 'text-primary' },
            { icon: Target,    label: 'OPS',     value: state.history.length,      accent: 'text-secondary' },
            { icon: Snowflake, label: 'ICE',     value: state.streakFreezes || 0,  accent: 'text-sky-400' },
          ].map(({ icon: Icon, label, value, accent }) => (
            <div key={label} className="glass-panel p-3 flex flex-col items-center text-center">
              <Icon className={`w-4 h-4 ${accent} mb-1.5`} />
              <p className={`stat-num font-bold text-sm text-white`}>{value}</p>
              <p className="text-[8px] text-muted-foreground font-mono uppercase tracking-widest mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Roles */}
        <section>
          <p className="text-[9px] font-mono text-primary/60 uppercase tracking-[0.25em] mb-2">// ACTIVE ROLES</p>
          <div className="space-y-2">
            {state.selectedRoles.map(roleId => {
              const role = ROLES.find(r => r.id === roleId);
              const prog = state.roleProgress[roleId] || { xp: 0, level: 1, skillXP: {} };
              if (!role) return null;
              const xpInLevel = prog.xp % XP_PER_LEVEL;
              return (
                <div key={roleId} className="glass-panel p-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-0 h-0 border-t-[16px] border-r-[16px]"
                    style={{ borderTopColor: 'hsl(38 92% 52% / 0.4)', borderRightColor: 'transparent' }} />
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-8 h-8 bg-gradient-to-br ${role.colorFrom} ${role.colorTo} flex items-center justify-center`}>
                      <role.icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline">
                        <span className="text-white font-display font-bold uppercase tracking-wide text-sm">{role.name}</span>
                        <span className="stat-num text-[9px] text-muted-foreground font-mono">LV {prog.level} · {xpInLevel}/100</span>
                      </div>
                    </div>
                  </div>
                  <div className="progress-track h-1.5">
                    <motion.div
                      className="h-full"
                      style={{ background: `linear-gradient(90deg, hsl(38 92% 45%), hsl(38 92% 60%))` }}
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
          <div className="flex justify-between items-end mb-2">
            <p className="text-[9px] font-mono text-primary/60 uppercase tracking-[0.25em]">// COMMENDATIONS</p>
            <span className="stat-num text-[10px] font-bold text-muted-foreground font-mono">{unlockedCount}/{totalAchievements} · {pct}%</span>
          </div>

          {/* Progress track */}
          <div className="progress-track h-1.5 mb-4">
            <motion.div
              className="h-full bg-primary"
              style={{ boxShadow: '0 0 8px hsl(38 92% 52% / 0.6)' }}
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 1, type: 'spring' }}
            />
          </div>

          {/* Achievement list */}
          <div className="space-y-1.5">
            {ACHIEVEMENTS.map(a => {
              const isUnlocked = unlocked.has(a.id);
              return (
                <div
                  key={a.id}
                  className={cn(
                    "flex items-center gap-4 px-4 py-3 border-l-2 border-t border-r border-b transition-all",
                    isUnlocked
                      ? "border-l-primary/70 border-t-primary/30 border-r-primary/10 border-b-primary/10 bg-primary/5"
                      : "border-l-white/8 border-white/5 opacity-45"
                  )}
                >
                  <div className={cn(
                    "w-9 h-9 flex items-center justify-center text-xl shrink-0 border",
                    isUnlocked ? "border-primary/35 bg-primary/10" : "border-white/8 bg-white/3 grayscale"
                  )}>
                    {isUnlocked ? a.emoji : '—'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className={cn("font-display font-bold text-sm uppercase tracking-wide", isUnlocked ? "text-white" : "text-muted-foreground")}>{a.name}</h4>
                    <p className="text-[9px] text-muted-foreground/70 font-mono mt-0.5 truncate">{a.desc}</p>
                  </div>
                  {a.freezeReward && isUnlocked && (
                    <div className="flex items-center gap-0.5 text-sky-400 shrink-0">
                      <Snowflake className="w-3 h-3" />
                      <span className="text-[9px] font-bold font-mono">+1</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Reset */}
        <section className="pt-2">
          <button
            onClick={resetProgress}
            className="w-full flex items-center justify-center gap-2 py-3.5 border border-destructive/30 border-t-destructive/50 text-destructive font-bold font-mono text-xs uppercase tracking-widest bg-destructive/5 hover:bg-destructive/15 transition-all"
          >
            <Settings className="w-4 h-4" />
            WIPE ALL DATA
          </button>
        </section>

      </div>
    </MobileLayout>
  );
}
