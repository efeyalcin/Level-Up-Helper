import { useLevelUp } from '@/hooks/use-level-up';
import { MobileLayout } from '@/components/mobile-layout';
import { formatDistanceToNow, parseISO, differenceInDays } from 'date-fns';
import { Trophy, Zap, Swords, Calendar } from 'lucide-react';
import { ROLES } from '@/lib/game-data';

export default function Progress() {
  const { state, globalLevel, currentTitle } = useLevelUp();

  // Calculate days active
  let daysActive = 1;
  if (state.lastActiveDate) {
    // Basic estimation for now, would be better to store account creation date
    // We'll just show the streak as a proxy for engagement
  }

  return (
    <MobileLayout>
      <div className="px-6 pt-12 pb-6 space-y-8">
        
        <header>
          <h2 className="text-3xl font-display font-bold text-white text-glow mb-2">Statistics</h2>
          <p className="text-muted-foreground text-sm">Your journey summarized.</p>
        </header>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 gap-4">
          <StatBox icon={Trophy} label="Global Level" value={globalLevel} color="text-yellow-400" />
          <StatBox icon={Zap} label="Total XP" value={state.globalXP} color="text-primary" />
          <StatBox icon={Swords} label="Quests Done" value={state.history.length} color="text-secondary" />
          <StatBox icon={Calendar} label="Current Streak" value={`${state.streak} Days`} color="text-orange-400" />
        </div>

        {/* Title Card */}
        <div className="glass-panel p-6 rounded-3xl text-center border-primary/20 bg-primary/5">
          <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest mb-2">Current Title</p>
          <h3 className="text-3xl font-display font-bold text-white text-glow">{currentTitle}</h3>
        </div>

        {/* History Log */}
        <section>
          <h3 className="text-xl font-display font-bold text-white mb-4 border-b border-white/10 pb-2">Recent Activity</h3>
          <div className="space-y-3">
            {state.history.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No quests completed yet.</p>
            ) : (
              state.history.slice(0, 20).map((item) => {
                const role = ROLES.find(r => r.id === item.roleId);
                const Icon = role?.icon || Swords;
                
                return (
                  <div key={item.id} className="flex justify-between items-center p-4 glass-panel rounded-2xl">
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${role?.colorFrom || 'from-gray-500'} ${role?.colorTo || 'to-gray-400'} p-0.5 shrink-0`}>
                        <div className="w-full h-full bg-card rounded-[10px] flex items-center justify-center">
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      <div className="min-w-0 pr-2">
                        <p className="text-white text-sm font-medium truncate">{item.text}</p>
                        <p className="text-muted-foreground text-xs mt-0.5">
                          {formatDistanceToNow(item.timestamp, { addSuffix: true })} • {item.skill}
                        </p>
                      </div>
                    </div>
                    <span className="text-primary font-bold font-display text-sm shrink-0 whitespace-nowrap">+{item.xp} XP</span>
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

function StatBox({ icon: Icon, label, value, color, className = "" }: any) {
  return (
    <div className={`glass-panel p-5 rounded-2xl flex flex-col items-center justify-center text-center ${className}`}>
      <Icon className={`w-8 h-8 mb-2 ${color} opacity-80`} />
      <p className="text-2xl font-display font-bold text-white">{value}</p>
      <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mt-1">{label}</p>
    </div>
  );
}
