import { useLevelUp } from '@/hooks/use-level-up';
import { MobileLayout } from '@/components/mobile-layout';
import { formatDistanceToNow, subDays, format } from 'date-fns';
import { Trophy, Zap, Swords, Flame, Timer, Star } from 'lucide-react';
import { ROLES, XP_PER_LEVEL } from '@/lib/game-data';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export default function Progress() {
  const { state, globalLevel, currentTitle } = useLevelUp();

  // Activity heatmap — last 28 days
  const today = format(new Date(), 'yyyy-MM-dd');
  const activeDays = new Set(state.history.map(h => h.date));
  const heatmapDays = Array.from({ length: 28 }, (_, i) => {
    const d = subDays(new Date(), 27 - i);
    const key = format(d, 'yyyy-MM-dd');
    const count = state.history.filter(h => h.date === key).length;
    return { key, label: format(d, 'EEE').charAt(0), isToday: key === today, count };
  });

  // Longest streak calculation
  let longestStreak = 0, cur = 0;
  const sortedDates = [...activeDays].sort();
  for (let i = 0; i < sortedDates.length; i++) {
    if (i === 0) { cur = 1; continue; }
    const prev = new Date(sortedDates[i - 1]);
    const curr = new Date(sortedDates[i]);
    const diff = Math.round((curr.getTime() - prev.getTime()) / 86400000);
    cur = diff === 1 ? cur + 1 : 1;
    longestStreak = Math.max(longestStreak, cur);
  }
  longestStreak = Math.max(longestStreak, cur);

  // Mission breakdown
  const dailyDone = state.history.filter(h => h.type === 'daily').length;
  const weeklyDone = state.history.filter(h => h.type === 'weekly').length;
  const challengeDone = state.history.filter(h => h.type === 'challenge').length;

  // Skill breakdown for active role
  const activeRoleData = ROLES.find(r => r.id === state.activeRole);
  const roleProgress = state.roleProgress[state.activeRole];
  const skillXP = roleProgress?.skillXP || {};
  const totalSkillXP = Object.values(skillXP).reduce((a, b) => a + b, 0) || 1;

  return (
    <MobileLayout>
      <div className="px-6 pt-12 pb-6 space-y-8">

        <header>
          <h2 className="text-3xl font-display font-bold text-white text-glow mb-1">Statistics</h2>
          <p className="text-muted-foreground text-sm">Your journey at a glance.</p>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatBox icon={Trophy}  label="Global Level"   value={globalLevel}              color="text-yellow-400" />
          <StatBox icon={Zap}     label="Total XP"       value={state.globalXP.toLocaleString()} color="text-primary" />
          <StatBox icon={Swords}  label="Missions Done"  value={state.history.length}     color="text-secondary" />
          <StatBox icon={Flame}   label="Best Streak"    value={`${longestStreak}d`}      color="text-orange-400" />
          <StatBox icon={Timer}   label="Focus Sessions" value={state.totalFocusSessions || 0} color="text-cyan-400" />
          <StatBox icon={Star}    label="Achievements"   value={`${(state.unlockedAchievements || []).length}/19`} color="text-pink-400" />
        </div>

        {/* Title */}
        <div className="glass-panel p-5 rounded-3xl text-center border-primary/20 bg-primary/5">
          <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest mb-1">Current Title</p>
          <h3 className="text-3xl font-display font-bold text-white text-glow">{currentTitle}</h3>
          <p className="text-muted-foreground text-xs mt-2">Global Level {globalLevel}</p>
        </div>

        {/* Activity Heatmap */}
        <section>
          <h3 className="text-lg font-display font-bold text-white mb-3">28-Day Activity</h3>
          <div className="glass-panel p-4 rounded-2xl">
            <div className="grid grid-cols-7 gap-1.5">
              {['M','T','W','T','F','S','S'].map((d, i) => (
                <div key={i} className="text-center text-[9px] text-muted-foreground/60 font-bold pb-1">{d}</div>
              ))}
              {heatmapDays.map(({ key, count, isToday }) => (
                <div
                  key={key}
                  title={`${key}: ${count} mission${count !== 1 ? 's' : ''}`}
                  className={cn(
                    "aspect-square rounded-md transition-all",
                    count === 0 && "bg-white/5",
                    count === 1 && "bg-primary/40",
                    count === 2 && "bg-primary/65",
                    count >= 3 && "bg-primary",
                    isToday && "ring-1 ring-white/40"
                  )}
                />
              ))}
            </div>
            <div className="flex items-center gap-2 justify-end mt-3">
              <span className="text-[10px] text-muted-foreground">Less</span>
              {[0,1,2,3].map(v => (
                <div key={v} className={cn("w-3 h-3 rounded-sm",
                  v === 0 && "bg-white/5",
                  v === 1 && "bg-primary/40",
                  v === 2 && "bg-primary/65",
                  v === 3 && "bg-primary",
                )} />
              ))}
              <span className="text-[10px] text-muted-foreground">More</span>
            </div>
          </div>
        </section>

        {/* Mission type breakdown */}
        <section>
          <h3 className="text-lg font-display font-bold text-white mb-3">Quest Breakdown</h3>
          <div className="glass-panel p-4 rounded-2xl space-y-3">
            {[
              { label: 'Daily Quests', count: dailyDone, total: dailyDone + weeklyDone + challengeDone, color: 'bg-secondary' },
              { label: 'Weekly Quests', count: weeklyDone, total: dailyDone + weeklyDone + challengeDone, color: 'bg-primary' },
              { label: 'Challenges', count: challengeDone, total: dailyDone + weeklyDone + challengeDone, color: 'bg-orange-500' },
            ].map(({ label, count, total, color }) => (
              <div key={label}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground font-medium">{label}</span>
                  <span className="text-white font-bold">{count}</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full ${color}`}
                    initial={{ width: 0 }}
                    animate={{ width: total > 0 ? `${(count / total) * 100}%` : '0%' }}
                    transition={{ duration: 1, type: 'spring' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skill XP breakdown for active role */}
        {activeRoleData && Object.keys(skillXP).length > 0 && (
          <section>
            <h3 className="text-lg font-display font-bold text-white mb-3">
              {activeRoleData.name} — Skill XP
            </h3>
            <div className="glass-panel p-4 rounded-2xl space-y-3">
              {activeRoleData.skills.map(skill => {
                const xp = skillXP[skill.name] || 0;
                const pct = Math.min(100, Math.round((xp / totalSkillXP) * 100));
                return (
                  <div key={skill.id}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground font-medium">{skill.name}</span>
                      <span className="text-white font-bold">{xp} XP</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${activeRoleData.colorFrom} ${activeRoleData.colorTo}`}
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
          <h3 className="text-lg font-display font-bold text-white mb-3 border-b border-white/10 pb-2">Recent Activity</h3>
          <div className="space-y-2">
            {state.history.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No quests completed yet.</p>
            ) : (
              state.history.slice(0, 15).map((item) => {
                const role = ROLES.find(r => r.id === item.roleId);
                const Icon = role?.icon || Swords;
                return (
                  <div key={item.id} className="flex justify-between items-center p-3.5 glass-panel rounded-xl">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${role?.colorFrom || 'from-gray-500'} ${role?.colorTo || 'to-gray-400'} p-0.5 shrink-0`}>
                        <div className="w-full h-full bg-card rounded-[6px] flex items-center justify-center">
                          <Icon className="w-3.5 h-3.5 text-white" />
                        </div>
                      </div>
                      <div className="min-w-0">
                        <p className="text-white text-sm font-medium truncate">{item.text}</p>
                        <p className="text-muted-foreground text-[11px] mt-0.5">
                          {formatDistanceToNow(item.timestamp, { addSuffix: true })} · {item.skill}
                        </p>
                      </div>
                    </div>
                    <span className="text-primary font-bold font-display text-sm shrink-0 ml-2">+{item.xp}</span>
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

function StatBox({ icon: Icon, label, value, color }: { icon: any; label: string; value: any; color: string }) {
  return (
    <div className="glass-panel p-4 rounded-2xl flex flex-col items-center justify-center text-center">
      <Icon className={`w-7 h-7 mb-2 ${color} opacity-80`} />
      <p className="text-xl font-display font-bold text-white">{value}</p>
      <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mt-1">{label}</p>
    </div>
  );
}
