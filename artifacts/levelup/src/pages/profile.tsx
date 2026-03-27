import { useLevelUp } from '@/hooks/use-level-up';
import { MobileLayout } from '@/components/mobile-layout';
import { Settings, Award, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ROLES } from '@/lib/game-data';

export default function Profile() {
  const { state, globalLevel, currentTitle, resetProgress } = useLevelUp();

  const achievements = [
    { id: 'first', name: 'First Steps', desc: 'Complete your first mission', unlocked: state.history.length > 0 },
    { id: 'streak-3', name: 'Consistent', desc: 'Reach a 3-day streak', unlocked: state.streak >= 3 },
    { id: 'streak-7', name: 'Dedicated', desc: 'Reach a 7-day streak', unlocked: state.streak >= 7 },
    { id: 'century', name: 'Century Club', desc: 'Earn 100+ Total XP', unlocked: state.globalXP >= 100 },
    { id: 'explorer', name: 'Explorer', desc: 'Select 3+ roles', unlocked: state.selectedRoles.length >= 3 },
    { id: 'specialist', name: 'Specialist', desc: 'Reach Level 5 in any role', unlocked: Object.values(state.roleProgress).some(r => r.level >= 5) },
    { id: 'champion', name: 'Champion', desc: 'Reach Level 10 in any role', unlocked: Object.values(state.roleProgress).some(r => r.level >= 10) },
    { id: 'centurion', name: 'Centurion', desc: 'Complete 50 missions', unlocked: state.history.length >= 50 },
  ];

  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <MobileLayout>
      <div className="px-6 pt-12 pb-6 space-y-8">
        
        <header className="text-center">
          <div className="w-24 h-24 mx-auto bg-gradient-to-tr from-primary to-secondary rounded-full p-1 shadow-[0_0_30px_rgba(168,85,247,0.4)] mb-4">
            <div className="w-full h-full bg-card rounded-full flex items-center justify-center border-2 border-black">
              <span className="text-4xl font-display font-bold text-white">{state.name.charAt(0).toUpperCase()}</span>
            </div>
          </div>
          <h1 className="text-3xl font-display font-bold text-white">{state.name}</h1>
          <p className="text-primary font-bold tracking-widest text-sm uppercase mt-1">{currentTitle}</p>
        </header>

        {/* Selected Roles Badges */}
        <section className="flex flex-wrap justify-center gap-2">
          {state.selectedRoles.map(roleId => {
            const role = ROLES.find(r => r.id === roleId);
            const level = state.roleProgress[roleId]?.level || 1;
            if (!role) return null;
            return (
              <div key={roleId} className={cn(
                "px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1.5",
                "bg-card/50 border-white/10"
              )}>
                <role.icon className="w-3.5 h-3.5" />
                <span className="text-white">{role.name} <span className="text-muted-foreground ml-1">Lvl {level}</span></span>
              </div>
            );
          })}
        </section>

        {/* Achievements */}
        <section>
          <div className="flex justify-between items-end mb-4 border-b border-white/10 pb-2">
            <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-yellow-400" />
              Achievements
            </h3>
            <span className="text-sm font-medium text-muted-foreground">{unlockedCount}/{achievements.length}</span>
          </div>
          
          <div className="grid grid-cols-1 gap-3">
            {achievements.map(a => (
              <div 
                key={a.id} 
                className={cn(
                  "p-4 rounded-xl flex items-center gap-4 transition-all",
                  a.unlocked 
                    ? "glass-panel border-primary/20 bg-primary/5" 
                    : "border border-white/5 bg-black/40 opacity-60 grayscale"
                )}
              >
                <div className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center shrink-0",
                  a.unlocked ? "bg-primary/20 text-primary" : "bg-white/5 text-muted-foreground"
                )}>
                  {a.unlocked ? <Award className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
                </div>
                <div>
                  <h4 className={cn("font-bold text-sm", a.unlocked ? "text-white" : "text-muted-foreground")}>{a.name}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">{a.desc}</p>
                </div>
              </div>
            ))}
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
