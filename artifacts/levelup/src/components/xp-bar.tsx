import { motion } from 'framer-motion';

interface XPBarProps {
  level: number;
  xpProgress: number; // 0 to 99
  title?: string;
}

export function XPBar({ level, xpProgress, title = "GLOBAL RANK" }: XPBarProps) {
  return (
    <div className="w-full glass-panel p-5 relative overflow-hidden">
      {/* Cut-corner accent */}
      <div className="absolute top-0 right-0 w-0 h-0 border-t-[20px] border-r-[20px] border-t-primary/40 border-r-transparent" style={{ borderRightColor: 'transparent', borderTopColor: 'hsl(38 92% 52% / 0.5)' }} />

      <div className="flex justify-between items-end mb-4 relative z-10">
        <div>
          <p className="text-[9px] font-bold tracking-[0.2em] uppercase text-primary/60 font-mono mb-2">{title}</p>
          <div className="flex items-end gap-3">
            {/* Rank badge */}
            <div className="relative flex items-center justify-center">
              <div className="w-12 h-12 border-2 border-primary/70 rotate-45 flex items-center justify-center"
                style={{ boxShadow: '0 0 15px hsl(38 92% 52% / 0.3), inset 0 0 10px hsl(38 92% 52% / 0.1)' }}>
                <span className="font-display font-bold text-primary text-xl -rotate-45 stat-num leading-none">{level}</span>
              </div>
            </div>
            <div>
              <p className="font-display font-bold text-3xl text-white text-glow leading-none">LVL {level}</p>
              <p className="text-[9px] text-muted-foreground font-mono tracking-widest mt-1">OPERATIVE RANK</p>
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="stat-num text-2xl font-bold text-primary leading-none">{xpProgress}</p>
          <p className="text-[9px] text-muted-foreground font-mono tracking-widest mt-1">/ 100 XP</p>
        </div>
      </div>

      {/* Progress bar — angular, segmented */}
      <div className="progress-track h-3 w-full relative z-10">
        <motion.div
          className="h-full bg-primary relative"
          style={{
            background: `linear-gradient(90deg, hsl(38 92% 45%), hsl(38 92% 58%))`,
            boxShadow: '0 0 10px hsl(38 92% 52% / 0.6)',
          }}
          initial={{ width: 0 }}
          animate={{ width: `${xpProgress}%` }}
          transition={{ duration: 1, type: "spring", stiffness: 50 }}
        >
          {/* Bright leading edge */}
          <div className="absolute top-0 right-0 bottom-0 w-4 bg-gradient-to-r from-transparent to-white/40" />
        </motion.div>
      </div>
    </div>
  );
}
