import { useState } from 'react';
import { useLevelUp } from '@/hooks/use-level-up';
import { MobileLayout } from '@/components/mobile-layout';
import { MissionCard } from '@/components/mission-card';
import { FocusModal } from '@/components/focus-modal';
import { CreateMissionModal } from '@/components/create-mission-modal';
import { ROLES, Mission } from '@/lib/game-data';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

export default function Missions() {
  const {
    state,
    setActiveRole,
    getActiveDailyMissions,
    getActiveWeeklyMissions,
    getActiveChallenges,
    completeMission,
    isMissionCompleted,
    addCustomMission,
    deleteCustomMission,
  } = useLevelUp();

  const [activeTab, setActiveTab] = useState<'daily' | 'weekly' | 'challenges'>('daily');
  const [focusMission, setFocusMission] = useState<Mission | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  const getMissionsForTab = () => {
    switch (activeTab) {
      case 'daily': return getActiveDailyMissions();
      case 'weekly': return getActiveWeeklyMissions();
      case 'challenges': return getActiveChallenges();
      default: return [];
    }
  };

  const missions = getMissionsForTab();

  const handleFocusComplete = (focusBonus: number) => {
    if (!focusMission) return;
    completeMission(focusMission, state.activeRole, focusBonus);
    setFocusMission(null);
  };

  return (
    <MobileLayout>
      <div className="px-6 pt-12 pb-24 flex flex-col">

        <header className="mb-6">
          <h2 className="text-3xl font-display font-bold text-white text-glow mb-1">Quest Log</h2>
          <p className="text-muted-foreground text-sm">Select a role and find your next objective.</p>
        </header>

        {/* Role Filter */}
        {state.selectedRoles.length > 1 && (
          <div className="mb-6 flex gap-2 overflow-x-auto pb-2 no-scrollbar snap-x">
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
        )}

        {/* Tabs */}
        <div className="flex p-1 bg-black/40 rounded-xl mb-4 border border-white/5">
          {(['daily', 'weekly', 'challenges'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex-1 py-2 text-sm font-bold uppercase tracking-wider rounded-lg transition-all capitalize",
                activeTab === tab
                  ? "bg-white/10 text-white shadow-sm"
                  : "text-muted-foreground hover:text-white"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Info banner */}
        <div className="mb-5 text-xs text-center text-muted-foreground/80 bg-white/5 py-2 rounded-lg border border-white/5">
          {activeTab === 'daily' && "Daily quests reset every midnight."}
          {activeTab === 'weekly' && "Weekly quests reset every Monday."}
          {activeTab === 'challenges' && "Challenges can only be completed once."}
        </div>

        {/* Mission List */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {missions.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-10 text-muted-foreground"
              >
                <p className="mb-1">No missions here yet.</p>
                <p className="text-sm text-muted-foreground/60">Tap + to create a custom one!</p>
              </motion.div>
            ) : (
              missions.map((mission) => {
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
              })
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Floating Create Button */}
      <motion.button
        whileTap={{ scale: 0.93 }}
        onClick={() => setShowCreate(true)}
        className="fixed bottom-24 right-1/2 translate-x-[175px] w-14 h-14 rounded-2xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center shadow-[0_0_24px_rgba(6,182,212,0.4)] z-40"
      >
        <Plus className="w-7 h-7 text-white stroke-[2.5]" />
      </motion.button>

      {/* Focus Modal */}
      {focusMission && (
        <FocusModal
          mission={focusMission}
          isOpen={!!focusMission}
          onClose={() => setFocusMission(null)}
          onComplete={handleFocusComplete}
        />
      )}

      {/* Create Mission Modal */}
      <CreateMissionModal
        isOpen={showCreate}
        selectedRoles={state.selectedRoles}
        defaultRoleId={state.activeRole}
        onClose={() => setShowCreate(false)}
        onAdd={addCustomMission}
      />
    </MobileLayout>
  );
}
