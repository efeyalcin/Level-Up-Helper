import { Check, Play, Trash2 } from 'lucide-react';
import { Mission } from '@/lib/game-data';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface MissionCardProps {
  mission: Mission;
  isCompleted: boolean;
  onComplete: (mission: Mission) => void;
  onFocus?: (mission: Mission) => void;
  onDelete?: (mission: Mission) => void;
}

export function MissionCard({ mission, isCompleted, onComplete, onFocus, onDelete }: MissionCardProps) {
  const difficultyStyle = {
    easy:   { label: 'text-secondary',    bar: 'bg-secondary',   dots: 1 },
    medium: { label: 'text-primary',      bar: 'bg-primary',     dots: 2 },
    hard:   { label: 'text-destructive',  bar: 'bg-destructive', dots: 3 },
  };
  const diff = difficultyStyle[mission.difficulty];

  return (
    <motion.div
      layout
      className={cn(
        "relative border-l-2 transition-all duration-200 group",
        "bg-card border-b border-r",
        isCompleted
          ? "border-l-secondary/40 border-secondary/10 opacity-55"
          : cn(
              "border-b-border border-r-border hover:border-r-primary/20",
              mission.isCustom ? "border-l-secondary/70" : "border-l-primary/70"
            )
      )}
    >
      {/* Top amber line (matches glass-panel style) */}
      <div className={cn(
        "absolute top-0 left-0 right-0 h-[1px]",
        isCompleted ? "bg-secondary/25" : "bg-primary/45"
      )} />

      {/* Difficulty pip cluster — top right */}
      <div className="absolute top-3 right-3 flex gap-0.5 items-center">
        {!mission.isCustom ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "w-1.5 h-1.5 rounded-none",
                i < diff.dots ? diff.bar : "bg-white/10"
              )}
            />
          ))
        ) : (
          <span className="text-[8px] font-bold uppercase tracking-[0.15em] text-secondary/70 font-mono border border-secondary/30 px-1.5 py-0.5">CUSTOM</span>
        )}
      </div>

      <div className="flex items-start gap-4 p-4">
        {/* Checkbox — square tactical style */}
        <button
          onClick={() => !isCompleted && onComplete(mission)}
          disabled={isCompleted}
          className={cn(
            "mt-0.5 flex-shrink-0 w-7 h-7 border-2 flex items-center justify-center transition-all duration-200",
            isCompleted
              ? "bg-secondary border-secondary"
              : "border-muted-foreground/30 text-transparent hover:border-primary group-hover:border-primary/70"
          )}
        >
          <Check className="w-3.5 h-3.5 stroke-[3] text-card" />
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className={cn(
            "text-sm font-medium leading-snug pr-8",
            isCompleted ? "line-through text-muted-foreground" : "text-foreground"
          )}>
            {mission.text}
          </p>

          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            {/* Difficulty text badge */}
            <span className={cn("text-[9px] font-bold uppercase tracking-[0.15em] font-mono", diff.label)}>
              {mission.difficulty}
            </span>

            {/* Divider dot */}
            <span className="text-muted-foreground/30 text-[9px]">·</span>

            {/* Skill */}
            <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-[0.1em] truncate max-w-[100px]">
              {mission.skill}
            </span>

            {/* XP */}
            <span className={cn(
              "stat-num font-bold text-xs ml-auto",
              isCompleted ? "text-secondary" : "text-primary"
            )}>
              +{mission.xp} XP
            </span>
          </div>

          {/* Action buttons */}
          {!isCompleted && (onFocus || onDelete) && (
            <div className="mt-2.5 flex items-center gap-1.5">
              {onFocus && (
                <button
                  onClick={() => onFocus(mission)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 border border-primary/30 text-primary text-[10px] font-bold font-mono uppercase tracking-widest hover:bg-primary/20 transition-colors active:scale-95"
                >
                  <Play className="w-2.5 h-2.5 fill-primary" />
                  Focus
                </button>
              )}
              {mission.isCustom && onDelete && (
                <button
                  onClick={() => onDelete(mission)}
                  className="w-7 h-7 flex items-center justify-center bg-destructive/10 border border-destructive/20 text-destructive/60 hover:text-destructive hover:bg-destructive/20 transition-colors active:scale-95"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Completion flash */}
      {isCompleted && (
        <motion.div
          initial={{ opacity: 0.4 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 bg-secondary/15 pointer-events-none"
        />
      )}
    </motion.div>
  );
}
