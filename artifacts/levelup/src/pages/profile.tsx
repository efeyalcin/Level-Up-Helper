import { useLevelUp } from '@/hooks/use-level-up';
import { MobileLayout } from '@/components/mobile-layout';
import { formatDistanceToNow } from 'date-fns';
import { Trophy, Swords, Zap, Settings } from 'lucide-react';

export default function Profile() {
  const { state, currentLevel, resetProgress } = useLevelUp();

  return (
    <MobileLayout>
      <div className="px-6 pt-12 pb-6 space-y-8">
        
        <header className="text-center mb-8">
          <div className="w-24 h-24 mx-auto bg-gradient-to-tr from-primary to-secondary rounded-full p-1 shadow-[0_0_30px_rgba(168,85,247,0.4)] mb-4">
            <div className="w-full h-full bg-card rounded-full flex items-center justify-center border-2 border-black">
              <span className="text-4xl font-display font-bold text-white">{state.name.charAt(0).toUpperCase()}</span>
            </div>
          </div>
          <h1 className="text-3xl font-display font-bold text-white">{state.name}</h1>
          <p className="text-muted-foreground">{state.role}</p>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <StatBox icon={Trophy} label="Rank Level" value={currentLevel} color="text-yellow-400" />
          <StatBox icon={Zap} label="Total XP" value={state.totalXP} color="text-primary" />
          <StatBox icon={Swords} label="Quests Done" value={state.history.length} color="text-secondary" className="col-span-2" />
        </div>

        {/* History */}
        <section>
          <h3 className="text-xl font-display font-bold text-white mb-4 border-b border-white/10 pb-2">Recent Quests</h3>
          <div className="space-y-3">
            {state.history.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No quests completed yet.</p>
            ) : (
              state.history.slice(0, 10).map((item) => (
                <div key={item.id} className="flex justify-between items-center p-4 glass-panel rounded-xl">
                  <div>
                    <p className="text-white text-sm font-medium line-clamp-1">{item.text}</p>
                    <p className="text-muted-foreground text-xs mt-1">
                      {formatDistanceToNow(item.timestamp, { addSuffix: true })}
                    </p>
                  </div>
                  <span className="text-primary font-bold font-display text-sm shrink-0 whitespace-nowrap">+{item.xp} XP</span>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Danger Zone */}
        <section className="pt-8 mt-8 border-t border-white/5">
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

function StatBox({ icon: Icon, label, value, color, className = "" }: any) {
  return (
    <div className={`glass-panel p-5 rounded-2xl flex flex-col items-center justify-center text-center ${className}`}>
      <Icon className={`w-8 h-8 mb-2 ${color} opacity-80`} />
      <p className="text-3xl font-display font-bold text-white">{value}</p>
      <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest mt-1">{label}</p>
    </div>
  );
}
