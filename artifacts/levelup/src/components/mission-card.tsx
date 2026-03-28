import { Check, Play } from 'lucide-react';
import { Mission } from '@/lib/game-data';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface MissionCardProps {
  mission: Mission;
  isCompleted: boolean;
  onComplete: (mission: Mission) => void;
  onFocus?: (mission: Mission) => void;
}

export function MissionCard({ mission, isCompleted, onComplete, onFocus }: MissionCardProps) {
  const difficultyColors = {
    easy: "text-green-400 bg-green-400/10 border-green-400/20",
    medium: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    hard: "text-orange-400 bg-orange-400/10 border-orange-400/20"
  };

  return (
    <motion.div
      layout
      className={cn(
        "relative p-5 rounded-2xl border transition-all duration-300 group",
        isCompleted
          ? "bg-card/30 border-white/5 opacity-60"
          : "bg-card/60 border-white/10 hover:border-primary/50 hover:bg-card/80"
      )}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <button
          onClick={() => !isCompleted && onComplete(mission)}
          disabled={isCompleted}
          className={cn(
            "mt-1 flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300",
            isCompleted
              ? "bg-primary border-primary text-white"
              : "border-white/20 text-transparent hover:border-primary group-hover:shadow-[0_0_15px_rgba(168,85,247,0.3)]"
          )}
        >
          <Check className="w-4 h-4 stroke-[3]" />
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className={cn(
            "text-base font-medium leading-snug transition-all duration-300",
            isCompleted ? "line-through text-muted-foreground" : "text-white"
          )}>
            {mission.text}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className={cn(
              "px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border",
              difficultyColors[mission.difficulty]
            )}>
              {mission.difficulty}
            </span>
            <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border border-white/10 bg-white/5 text-muted-foreground truncate max-w-[120px]">
              {mission.skill}
            </span>
            <span className="text-primary font-display font-bold text-sm tracking-wide">
              +{mission.xp} XP
            </span>

            {/* Focus button */}
            {!isCompleted && onFocus && (
              <button
                onClick={() => onFocus(mission)}
                className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary/15 border border-primary/30 text-primary text-xs font-bold hover:bg-primary/25 transition-colors active:scale-95"
              >
                <Play className="w-3 h-3 fill-primary" />
                Focus
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Completion Overlay Flash */}
      {isCompleted && (
        <motion.div
          initial={{ opacity: 0.5, scale: 0.95 }}
          animate={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 bg-primary/20 rounded-2xl pointer-events-none"
        />
      )}
    </motion.div>
  );
}
