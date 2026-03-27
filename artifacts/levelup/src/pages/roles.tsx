import { useLevelUp } from '@/hooks/use-level-up';
import { MobileLayout } from '@/components/mobile-layout';
import { ROLES, XP_PER_LEVEL } from '@/lib/game-data';
import { motion } from 'framer-motion';

export default function Roles() {
  const { state, getRoleProgress } = useLevelUp();

  return (
    <MobileLayout>
      <div className="flex flex-col min-h-[100dvh] px-6 py-12 space-y-8">
        <header className="mb-4">
          <h2 className="text-3xl font-display font-bold text-white text-glow mb-2">Your Roles</h2>
          <p className="text-muted-foreground text-sm">Track your progress across all disciplines.</p>
        </header>

        <div className="space-y-6">
          {state.selectedRoles.map((roleId, idx) => {
            const role = ROLES.find(r => r.id === roleId);
            if (!role) return null;
            
            const progress = getRoleProgress(roleId);
            const roleXPProgress = progress.xp % XP_PER_LEVEL;

            return (
              <motion.div
                key={role.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="w-full p-6 rounded-3xl glass-panel relative overflow-hidden"
              >
                <div className={`absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l ${role.colorFrom} ${role.colorTo} opacity-10 blur-[40px]`} />
                
                <div className="flex items-start gap-4 relative z-10 mb-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${role.colorFrom} ${role.colorTo} p-[2px] shadow-lg shrink-0`}>
                    <div className="w-full h-full bg-card rounded-xl flex items-center justify-center">
                      <role.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 pt-1">
                    <h3 className="text-2xl font-display font-bold text-white tracking-wide leading-none">{role.name}</h3>
                    <p className="text-muted-foreground text-sm mt-1">{role.tagline}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mb-1">Level</p>
                    <p className="text-2xl font-display font-bold text-white">{progress.level}</p>
                  </div>
                </div>

                {/* Role XP Bar */}
                <div className="mb-6">
                  <div className="flex justify-between text-xs font-medium mb-2">
                    <span className="text-muted-foreground">Role Progress</span>
                    <span className="text-white">{roleXPProgress} / 100 XP</span>
                  </div>
                  <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden">
                    <motion.div 
                      className={`h-full bg-gradient-to-r ${role.colorFrom} ${role.colorTo}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${roleXPProgress}%` }}
                      transition={{ duration: 1 }}
                    />
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-3 border-b border-white/10 pb-2">Skill Tree</h4>
                  <div className="space-y-3">
                    {role.skills.map(skill => {
                      const skillXP = progress.skillXP[skill.name] || 0;
                      const skillLevel = Math.floor(skillXP / XP_PER_LEVEL) + 1;
                      const skillProgress = skillXP % XP_PER_LEVEL;

                      return (
                        <div key={skill.id} className="text-sm">
                          <div className="flex justify-between mb-1.5">
                            <span className="text-white/80">{skill.name}</span>
                            <span className="text-muted-foreground font-mono text-xs">Lvl {skillLevel}</span>
                          </div>
                          <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden">
                            <motion.div 
                              className={`h-full bg-gradient-to-r ${role.colorFrom} ${role.colorTo} opacity-70`}
                              initial={{ width: 0 }}
                              animate={{ width: `${skillProgress}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </MobileLayout>
  );
}
