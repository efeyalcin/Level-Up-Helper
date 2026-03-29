import { useEffect, useRef, useState, useCallback } from 'react';
import { X, Play, Pause, Zap, CheckCircle2, Timer } from 'lucide-react';
import { Mission } from '@/lib/game-data';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface FocusModalProps {
  mission: Mission;
  isOpen: boolean;
  onClose: () => void;
  onComplete: (focusBonus: number) => void;
}

const DURATION_OPTIONS = [
  { label: '10 min', seconds: 600 },
  { label: '25 min', seconds: 1500 },
  { label: '50 min', seconds: 3000 },
];

const FOCUS_BONUS = 15;
const RING_RADIUS = 80;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function FocusModal({ mission, isOpen, onClose, onComplete }: FocusModalProps) {
  const [selectedDuration, setSelectedDuration] = useState(1500);
  const [timeLeft, setTimeLeft] = useState(selectedDuration);
  const [isRunning, setIsRunning] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const progress = timeLeft / selectedDuration;
  const strokeDashoffset = RING_CIRCUMFERENCE * progress;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const reset = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setTimeLeft(selectedDuration);
    setIsRunning(false);
    setIsStarted(false);
    setIsFinished(false);
  }, [selectedDuration]);

  useEffect(() => {
    if (!isOpen) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setTimeLeft(selectedDuration);
      setIsRunning(false);
      setIsStarted(false);
      setIsFinished(false);
    }
  }, [isOpen, selectedDuration]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            clearInterval(intervalRef.current!);
            setIsRunning(false);
            setIsFinished(true);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    } else if (!isRunning && intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const handleDurationChange = (secs: number) => {
    if (isStarted) return;
    setSelectedDuration(secs);
    setTimeLeft(secs);
  };

  const handleStartPause = () => {
    setIsStarted(true);
    setIsRunning(r => !r);
  };

  const handleComplete = (withBonus: boolean) => {
    onComplete(withBonus ? FOCUS_BONUS : 0);
  };

  const difficultyColor = {
    easy: 'text-green-400',
    medium: 'text-blue-400',
    hard: 'text-orange-400',
  }[mission.difficulty];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

          {/* Panel — slides up from bottom */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="relative w-full max-w-[430px] bg-[hsl(var(--card))] rounded-t-3xl border-t border-white/10 pb-10 mb-20"
          >
            {/* Top glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-primary/20 blur-[60px] pointer-events-none" />

            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-6 pb-2 relative z-10">
              <div className="flex items-center gap-2 text-primary">
                <Timer className="w-5 h-5" />
                <span className="text-sm font-bold uppercase tracking-widest">Focus Mode</span>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            {/* Mission name */}
            <div className="px-6 pb-6 relative z-10">
              <p className="text-white font-semibold text-lg leading-snug">{mission.text}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className={cn("text-xs font-bold uppercase", difficultyColor)}>{mission.difficulty}</span>
                <span className="text-muted-foreground text-xs">·</span>
                <span className="text-muted-foreground text-xs">{mission.skill}</span>
                <span className="text-primary font-bold text-sm ml-auto">+{mission.xp} XP</span>
              </div>
            </div>

            {/* Duration selector */}
            {!isStarted && (
              <div className="flex gap-2 px-6 mb-6 relative z-10">
                {DURATION_OPTIONS.map(opt => (
                  <button
                    key={opt.seconds}
                    onClick={() => handleDurationChange(opt.seconds)}
                    className={cn(
                      "flex-1 py-2 rounded-xl text-sm font-bold border transition-all",
                      selectedDuration === opt.seconds
                        ? "bg-primary/20 border-primary/50 text-primary"
                        : "bg-white/5 border-white/10 text-muted-foreground hover:text-white"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}

            {/* Timer Ring */}
            <div className="flex flex-col items-center justify-center py-4 relative z-10">
              <div className="relative w-48 h-48">
                {/* Background ring */}
                <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 200 200">
                  <circle
                    cx="100" cy="100" r={RING_RADIUS}
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="10"
                  />
                  <motion.circle
                    cx="100" cy="100" r={RING_RADIUS}
                    fill="none"
                    stroke="url(#focusGradient)"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={RING_CIRCUMFERENCE}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 0.5 }}
                  />
                  <defs>
                    <linearGradient id="focusGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="hsl(270, 91%, 65%)" />
                      <stop offset="100%" stopColor="hsl(186, 100%, 42%)" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Center content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  {isFinished ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', bounce: 0.5 }}
                      className="flex flex-col items-center"
                    >
                      <CheckCircle2 className="w-12 h-12 text-primary mb-1" />
                      <span className="text-xs font-bold text-primary uppercase tracking-wider">Done!</span>
                    </motion.div>
                  ) : (
                    <>
                      <span className="text-4xl font-display font-bold text-white tabular-nums">
                        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                      </span>
                      <span className="text-xs text-muted-foreground mt-1 uppercase tracking-widest">
                        {isRunning ? 'Focusing…' : isStarted ? 'Paused' : 'Ready'}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Focus bonus indicator */}
              <div className="flex items-center gap-1.5 mt-4 px-4 py-2 bg-primary/10 border border-primary/20 border-t-primary/50">
                <Zap className="w-4 h-4 text-primary fill-primary/30" />
                <span className="text-sm font-bold text-primary">+{FOCUS_BONUS} XP Focus Bonus</span>
                <span className="text-xs text-muted-foreground ml-1">when timer completes</span>
              </div>
            </div>

            {/* Controls */}
            <div className="px-6 mt-2 space-y-3 relative z-10">
              {!isFinished ? (
                <>
                  <button
                    onClick={handleStartPause}
                    className="w-full py-4 font-display font-bold text-xl flex items-center justify-center gap-3 bg-primary text-card active:scale-[0.98] transition-transform uppercase tracking-wider"
                    style={{ boxShadow: '0 0 20px hsl(38 92% 52% / 0.4)' }}
                  >
                    {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white" />}
                    {isRunning ? 'Pause' : isStarted ? 'Resume' : 'Start Focus Session'}
                  </button>

                  <button
                    onClick={() => handleComplete(false)}
                    className="w-full py-3 font-mono text-xs text-muted-foreground border border-white/10 border-t-white/20 hover:text-foreground hover:border-white/20 transition-colors uppercase tracking-widest"
                  >
                    Skip timer — Mark Complete Now
                  </button>
                </>
              ) : (
                <motion.button
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onClick={() => handleComplete(true)}
                  className="w-full py-4 font-display font-bold text-xl flex items-center justify-center gap-3 bg-primary text-card active:scale-[0.98] transition-transform uppercase tracking-wider"
                  style={{ boxShadow: '0 0 25px hsl(38 92% 52% / 0.6)' }}
                >
                  <Zap className="w-5 h-5 fill-white/30" />
                  Claim +{mission.xp + FOCUS_BONUS} XP
                </motion.button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
