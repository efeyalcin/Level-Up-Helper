import { useLocation } from 'wouter';
import { useLevelUp } from '@/hooks/use-level-up';
import { MobileLayout } from '@/components/mobile-layout';
import { RoleType } from '@/lib/missions';
import { Code2, Palette, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const ROLES: { id: RoleType; title: string; desc: string; icon: any; color: string }[] = [
  { id: 'Software Engineer', title: 'Code Weaver', desc: 'Build logic, solve puzzles, master machines.', icon: Code2, color: 'from-blue-500 to-cyan-400' },
  { id: 'Artist', title: 'Visionary', desc: 'Create worlds, master forms, express emotion.', icon: Palette, color: 'from-pink-500 to-rose-400' },
  { id: 'Author', title: 'Wordsmith', desc: 'Craft narratives, shape minds, write history.', icon: BookOpen, color: 'from-amber-500 to-orange-400' },
];

export default function Roles() {
  const { state, setRole } = useLevelUp();
  const [, setLocation] = useLocation();

  const handleSelectRole = (role: RoleType) => {
    setRole(role);
    setLocation('/');
  };

  return (
    <MobileLayout showNav={false}>
      <div className="flex flex-col min-h-[100dvh] px-6 py-12">
        <div className="mb-10 text-center">
          <p className="text-secondary font-bold tracking-widest text-sm mb-2 uppercase">Welcome, {state.name}</p>
          <h2 className="text-4xl font-display font-bold text-white text-glow">Choose Your Class</h2>
        </div>

        <div className="space-y-4">
          {ROLES.map((role, idx) => (
            <motion.button
              key={role.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => handleSelectRole(role.id)}
              className="w-full text-left p-6 rounded-3xl glass-panel relative overflow-hidden group hover:border-white/30 transition-all duration-300"
            >
              <div className={`absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l ${role.color} opacity-10 group-hover:opacity-20 transition-opacity blur-2xl`} />
              
              <div className="flex items-center gap-5 relative z-10">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${role.color} p-[2px] shadow-lg`}>
                  <div className="w-full h-full bg-card rounded-xl flex items-center justify-center">
                    <role.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold text-white tracking-wide">{role.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mt-1">{role.desc}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </MobileLayout>
  );
}
