import { useLevelUp } from '@/hooks/use-level-up';
import { MobileLayout } from '@/components/mobile-layout';
import { formatDistanceToNow, subDays, format } from 'date-fns';
import { Trophy, Zap, Swords, Flame, Timer, Star } from 'lucide-react';
import { ROLES } from '@/lib/game-data';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export default function Progress() {
  const { state, globalLevel, currentTitle } = useLevelUp();

  const today = format(new Date(), 'yyyy-MM-dd');
  const heatmapDays = Array.from({ length: 28 }, (_, i) => {
    const d = subDays(new Date(), 27 - i);
    const key = format(d, 'yyyy-MM-dd');
    const count = state.history.filter(h => h.date === key).length;
    return { key, isToday: key === today, count };
  });

  // Longest streak
  const activeDays = new Set(state.history.map(h => h.date));
  let longestStreak = 0, cur = 0;
  const sortedDates = [...activeDays].sort();
  for (let i = 0; i < sortedDates.length; i++) {
    if (i === 0) { cur = 1; continue; }
    const diff = Math.round((new Date(sortedDates[i]).getTime() - new Date(sortedDates[i - 1]).getTime()) / 86400000);
    cur = diff === 1 ? cur + 1 : 1;
    longestStreak = Math.max(longestStreak, cur);
  }
  longestStreak = Math.max(longestStreak, cur);

  const dailyDone    = state.history.filter(h => h.type === 'daily').length;
  const weeklyDone   = state.history.filter(h => h.type === 'weekly').length;
  const challengeDone = state.history.filter(h => h.type === 'challenge').length;
  const total = dailyDone + weeklyDone + challengeDone || 1;

  const activeRoleData = ROLES.find(r => r.id === state.activeRole);
  const roleProgress   = state.roleProgress[state.activeRole];
  const skillXP        = roleProgress?.skillXP || {};
  const totalSkillXP   = Object.values(skillXP).reduce((a, b) => a + b, 0) || 1;

  return (
    <MobileLayout>
      <div className="px-5 pt-10 pb-6 space-y-7">

        <header>
          <p className="text-[9px] font-mono text-primary/60 tracking-[0.25em] uppercase mb-1">// FIELD REPORT</p>
          <h2 className="text-3xl font-display font-bold text-white text-glow uppercase">Statistics</h2>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-2">
          <StatBox icon={Trophy}  label="LEVEL"     value={globalLevel}                       accent="text-primary" />
          <StatBox icon={Zap}     label="TOTAL XP"  value={state.globalXP.toLocaleString()}   accent="text-primary" />
          <StatBox icon={Swords}  label="MISSIONS"  value={state.history.length}              accent="text-secondary" />
          <StatBox icon={Flame}   label="BEST STK"  value={`${longestStreak}D`}               accent="text-primary" />
          <StatBox icon={Timer}   label="FOCUS"     value={state.totalFocusSessions || 0}     accent="text-sky-400" />
          <StatBox icon={Star}    label="UNLOCKS"   value={`${(state.unlockedAchievements || []).length}/19`} accent="text-primary" />
        </div>

        {/* Current title */}
        <div className="glass-panel p-5 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-0 h-0 border-t-[18px] border-r-[18px]"
            style={{ borderTopColor: 'hsl(38 92% 52% / 0.45)', borderRightColor: 'transparent' }} />
          <p className="text-[9px] font-mono text-primary/60 uppercase tracking-[0.25em] mb-2">// CURRENT DESIGNATION</p>
          <h3 className="text-3xl font-display font-bold text-white text-glow uppercase">{currentTitle}</h3>
          <p className="text-[9px] text-muted-foreground font-mono uppercase tracking-widest mt-2">Global Level {globalLevel}</p>
        </div>

        {/* 28-Day Activity */}
        <section>
          <p className="text-[9px] font-mono text-primary/60 uppercase tracking-[0.25em] mb-2">// 28-DAY ACTIVITY</p>
          <div className="glass-panel p-4">
            {/* Day-of-week labels */}
            <div className="grid grid-cols-7 gap-1 mb-1.5">
              {['M','T','W','T','F','S','S'].map((d, i) => (
                <div key={i} className="text-center text-[8px] text-muted-foreground/40 font-mono">{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {heatmapDays.map(({ key, count, isToday }) => (
                <div
                  key={key}
                  title={`${key}: ${count} op${count !== 1 ? 's' : ''}`}
                  className={cn(
                    "aspect-square transition-all",
                    count === 0 && "bg-white/4 border border-white/6",
                    count === 1 && "bg-primary/35 border border-primary/20",
                    count === 2 && "bg-primary/60 border border-primary/35",
                    count >= 3 && "border border-primary/60",
                    isToday && "ring-1 ring-primary/50"
                  )}
                  style={count >= 3 ? { background: 'hsl(38 92% 52%)', boxShadow: '0 0 6px hsl(38 92% 52% / 0.5)' } : {}}
                />
              ))}
            </div>
            <div className="flex items-center gap-1.5 justify-end mt-2">
              <span className="text-[8px] text-muted-foreground/40 font-mono">NONE</span>
              {[0,1,2,3].map(v => (
                <div key={v} className={cn("w-2.5 h-2.5",
                  v === 0 && "bg-white/5 border border-white/8",
                  v === 1 && "bg-primary/35",
                  v === 2 && "bg-primary/60",
                  v === 3 && "bg-primary",
                )} />
              ))}
              <span className="text-[8px] text-muted-foreground/40 font-mono">HIGH</span>
            </div>
          </div>
        </section>

        {/* Quest Breakdown */}
        <section>
          <p className="text-[9px] font-mono text-primary/60 uppercase tracking-[0.25em] mb-2">// MISSION BREAKDOWN</p>
          <div className="glass-panel p-4 space-y-4">
            {[
              { label: 'DAILY OPS',    count: dailyDone,     color: 'bg-secondary' },
              { label: 'WEEKLY OPS',   count: weeklyDone,    color: 'bg-primary'   },
              { label: 'CHALLENGES',   count: challengeDone, color: 'bg-destructive' },
            ].map(({ label, count, color }) => (
              <div key={label}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground font-mono uppercase tracking-widest text-[9px]">{label}</span>
                  <span className="stat-num text-white font-bold">{count}</span>
                </div>
                <div className="progress-track h-1.5">
                  <motion.div
                    className={`h-full ${color}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${(count / total) * 100}%` }}
                    transition={{ duration: 0.9, type: 'spring' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skill XP */}
        {activeRoleData && Object.keys(skillXP).length > 0 && (
          <section>
            <p className="text-[9px] font-mono text-primary/60 uppercase tracking-[0.25em] mb-2">// {activeRoleData.name.toUpperCase()} — SKILL XP</p>
            <div className="glass-panel p-4 space-y-3">
              {activeRoleData.skills.map(skill => {
                const xp = skillXP[skill.name] || 0;
                const pct = Math.min(100, Math.round((xp / totalSkillXP) * 100));
                return (
                  <div key={skill.id}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-muted-foreground font-mono uppercase tracking-widest text-[9px]">{skill.name}</span>
                      <span className="stat-num text-primary font-bold text-xs">{xp}</span>
                    </div>
                    <div className="progress-track h-1.5">
                      <motion.div
                        className="h-full"
                        style={{ background: `linear-gradient(90deg, hsl(38 92% 45%), hsl(38 92% 60%))` }}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, type: 'spring' }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Recent Activity */}
        <section>
          <p className="text-[9px] font-mono text-primary/60 uppercase tracking-[0.25em] mb-2">// OPERATION LOG</p>
          <div className="space-y-1.5">
            {state.history.length === 0 ? (
              <p className="text-muted-foreground text-center py-8 font-mono text-xs">No operations logged.</p>
            ) : (
              state.history.slice(0, 15).map((item) => {
                const role = ROLES.find(r => r.id === item.roleId);
                const Icon = role?.icon || Swords;
                return (
                  <div key={item.id} className="flex justify-between items-center px-3.5 py-3 glass-panel">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className={`w-7 h-7 bg-gradient-to-br ${role?.colorFrom || 'from-gray-500'} ${role?.colorTo || 'to-gray-400'} flex items-center justify-center shrink-0`}>
                        <Icon className="w-3.5 h-3.5 text-white" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-foreground text-xs font-medium truncate">{item.text}</p>
                        <p className="text-muted-foreground text-[9px] mt-0.5 font-mono uppercase tracking-wide">
                          {formatDistanceToNow(item.timestamp, { addSuffix: true })} · {item.skill}
                        </p>
                      </div>
                    </div>
                    <span className="stat-num text-primary font-bold text-xs shrink-0 ml-3">+{item.xp}</span>
                  </div>
                );
              })
            )}
          </div>
        </section>

      </div>
    </MobileLayout>
  );
}

function StatBox({ icon: Icon, label, value, accent }: { icon: any; label: string; value: any; accent: string }) {
  return (
    <div className="glass-panel p-3 flex flex-col items-center text-center relative overflow-hidden">
      <Icon className={`w-5 h-5 mb-1.5 ${accent}`} />
      <p className={`stat-num text-lg font-bold text-white leading-none`}>{value}</p>
      <p className="text-[8px] text-muted-foreground font-mono uppercase tracking-widest mt-1">{label}</p>
    </div>
  );
}
