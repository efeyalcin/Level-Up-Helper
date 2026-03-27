import { useLevelUp } from '@/hooks/use-level-up';
import { MobileLayout } from '@/components/mobile-layout';
import { XPBar } from '@/components/xp-bar';
import { MissionCard } from '@/components/mission-card';
import { Target } from 'lucide-react';

export default function Home() {
  const { state, currentLevel, xpProgress, dailyMissions, completeMission } = useLevelUp();

  return (
    <MobileLayout>
      <div className="px-6 pt-12 pb-6 space-y-8">
        
        {/* Header */}
        <header>
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">Good Morning,</p>
          <h1 className="text-3xl font-display font-bold text-white text-glow truncate">{state.name}</h1>
          <p className="text-primary text-sm font-medium mt-1 inline-block px-3 py-1 bg-primary/10 rounded-full border border-primary/20">{state.role}</p>
        </header>

        {/* Status */}
        <section>
          <XPBar level={currentLevel} xpProgress={xpProgress} />
        </section>

        {/* Daily Quests */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-5 h-5 text-secondary" />
            <h3 className="text-xl font-display font-bold text-white">Daily Quests</h3>
          </div>
          
          <div className="space-y-4">
            {dailyMissions.map((mission) => {
              const isCompleted = state.completedToday.includes(mission.id);
              return (
                <MissionCard 
                  key={mission.id}
                  mission={mission}
                  isCompleted={isCompleted}
                  onComplete={completeMission}
                />
              );
            })}
            
            {dailyMissions.length > 0 && state.completedToday.length === dailyMissions.length && (
              <div className="text-center p-6 bg-success/10 border border-success/20 rounded-2xl">
                <p className="text-success font-bold">All quests completed today!</p>
                <p className="text-sm text-success/70 mt-1">Return tomorrow for new challenges.</p>
              </div>
            )}
          </div>
        </section>

      </div>
    </MobileLayout>
  );
}
