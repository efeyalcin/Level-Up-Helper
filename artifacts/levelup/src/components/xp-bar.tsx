import { motion } from 'framer-motion';
import { Hexagon } from 'lucide-react';

interface XPBarProps {
  level: number;
  xpProgress: number; // 0 to 99
}

export function XPBar({ level, xpProgress }: XPBarProps) {
  return (
    <div className="w-full glass-panel rounded-3xl p-6 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/10 rounded-full blur-[30px]" />
      
      <div className="flex justify-between items-end mb-4 relative z-10">
        <div>
          <p className="text-muted-foreground text-sm font-medium tracking-wider uppercase mb-1">CURRENT RANK</p>
          <div className="flex items-center gap-2">
            <Hexagon className="w-6 h-6 text-primary fill-primary/20" />
            <h2 className="text-4xl font-display font-bold text-glow">LVL {level}</h2>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-display font-bold text-white">{xpProgress}<span className="text-muted-foreground text-lg">/100</span></p>
          <p className="text-xs text-secondary tracking-widest font-medium uppercase text-glow-secondary">XP</p>
        </div>
      </div>

      <div className="h-4 w-full bg-black/40 rounded-full overflow-hidden border border-white/5 relative z-10 shadow-inner">
        <motion.div 
          className="h-full bg-gradient-to-r from-primary to-secondary relative"
          initial={{ width: 0 }}
          animate={{ width: `${xpProgress}%` }}
          transition={{ duration: 1, type: "spring", stiffness: 50 }}
        >
          {/* Inner glow effect on the progress bar */}
          <div className="absolute top-0 right-0 bottom-0 w-10 bg-gradient-to-r from-transparent to-white/30" />
        </motion.div>
      </div>
    </div>
  );
}
