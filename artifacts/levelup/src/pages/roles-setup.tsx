import { useState } from 'react';
import { useLocation } from 'wouter';
import { useLevelUp } from '@/hooks/use-level-up';
import { MobileLayout } from '@/components/mobile-layout';
import { ROLES } from '@/lib/game-data';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Check, ArrowRight } from 'lucide-react';

export default function RolesSetup() {
  const { state, setSelectedRoles, setActiveRole } = useLevelUp();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [, setLocation] = useLocation();

  const toggleRole = (id: string) => {
    const newSelected = new Set(selected);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelected(newSelected);
  };

  const handleComplete = () => {
    if (selected.size > 0) {
      const selectedArray = Array.from(selected);
      setSelectedRoles(selectedArray);
      setActiveRole(selectedArray[0]);
      setLocation('/');
    }
  };

  return (
    <MobileLayout showNav={false}>
      <div className="flex flex-col min-h-[100dvh] px-6 py-12">
        <div className="mb-8 text-center">
          <p className="text-secondary font-bold tracking-widest text-sm mb-2 uppercase">Welcome, {state.name}</p>
          <h2 className="text-3xl font-display font-bold text-white text-glow mb-2">Select Your Paths</h2>
          <p className="text-muted-foreground text-sm">Choose one or more roles to focus on.</p>
        </div>

        <div className="space-y-3 flex-1 pb-20">
          {ROLES.map((role, idx) => {
            const isSelected = selected.has(role.id);
            return (
              <motion.button
                key={role.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => toggleRole(role.id)}
                className={cn(
                  "w-full text-left p-4 rounded-3xl glass-panel relative overflow-hidden group transition-all duration-300 border-2",
                  isSelected ? "border-primary bg-primary/10 shadow-[0_0_20px_rgba(168,85,247,0.2)]" : "border-white/5 hover:border-white/20"
                )}
              >
                <div className={`absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l ${role.colorFrom} ${role.colorTo} opacity-10 group-hover:opacity-20 transition-opacity blur-2xl`} />
                
                <div className="flex items-center gap-4 relative z-10">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${role.colorFrom} ${role.colorTo} p-[2px] shadow-lg shrink-0`}>
                    <div className="w-full h-full bg-card rounded-[10px] flex items-center justify-center">
                      <role.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-display font-bold text-white tracking-wide">{role.name}</h3>
                    <p className="text-muted-foreground text-xs leading-snug mt-0.5">{role.tagline}</p>
                  </div>
                  <div className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all shrink-0",
                    isSelected ? "bg-primary border-primary text-white" : "border-white/20 text-transparent"
                  )}>
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="fixed bottom-0 left-0 right-0 p-6 bg-background/80 backdrop-blur-xl border-t border-white/10 z-50 flex justify-center">
          <div className="w-full max-w-[430px]">
            <button
              onClick={handleComplete}
              disabled={selected.size === 0}
              className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg rounded-2xl py-4 flex items-center justify-center gap-2 disabled:opacity-50 disabled:grayscale transition-all hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_20px_rgba(168,85,247,0.4)]"
            >
              START JOURNEY
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}
