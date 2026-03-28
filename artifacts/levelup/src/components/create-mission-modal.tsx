import { useState, useEffect } from 'react';
import { X, Wand2, PlusCircle } from 'lucide-react';
import { Mission, MissionType, Difficulty, CUSTOM_XP, ROLES } from '@/lib/game-data';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface CreateMissionModalProps {
  isOpen: boolean;
  selectedRoles: string[];
  defaultRoleId: string;
  onClose: () => void;
  onAdd: (m: Omit<Mission, 'id' | 'isCustom'>) => void;
}

const TYPES: { value: MissionType; label: string; hint: string }[] = [
  { value: 'daily', label: 'Daily', hint: 'Resets every midnight' },
  { value: 'weekly', label: 'Weekly', hint: 'Resets on Monday' },
  { value: 'challenge', label: 'Challenge', hint: 'Completed once' },
];

const DIFFICULTIES: { value: Difficulty; label: string; color: string }[] = [
  { value: 'easy', label: 'Easy', color: 'text-green-400 border-green-400/40 bg-green-400/10' },
  { value: 'medium', label: 'Medium', color: 'text-blue-400 border-blue-400/40 bg-blue-400/10' },
  { value: 'hard', label: 'Hard', color: 'text-orange-400 border-orange-400/40 bg-orange-400/10' },
];

export function CreateMissionModal({ isOpen, selectedRoles, defaultRoleId, onClose, onAdd }: CreateMissionModalProps) {
  const [text, setText] = useState('');
  const [roleId, setRoleId] = useState(defaultRoleId);
  const [skill, setSkill] = useState('');
  const [type, setType] = useState<MissionType>('daily');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [xp, setXp] = useState(CUSTOM_XP.medium);
  const [xpEdited, setXpEdited] = useState(false);

  const roleData = ROLES.find(r => r.id === roleId);
  const skills = roleData?.skills ?? [];

  useEffect(() => {
    if (!isOpen) {
      setText('');
      setRoleId(defaultRoleId);
      setSkill('');
      setType('daily');
      setDifficulty('medium');
      setXp(CUSTOM_XP.medium);
      setXpEdited(false);
    }
  }, [isOpen, defaultRoleId]);

  useEffect(() => {
    const newRole = ROLES.find(r => r.id === roleId);
    if (newRole && newRole.skills.length > 0) {
      setSkill(newRole.skills[0].name);
    }
  }, [roleId]);

  useEffect(() => {
    if (!xpEdited) setXp(CUSTOM_XP[difficulty]);
  }, [difficulty, xpEdited]);

  const canSubmit = text.trim().length >= 3 && roleId && skill;

  const handleSubmit = () => {
    if (!canSubmit) return;
    onAdd({ text: text.trim(), roleId, skill, type, difficulty, xp });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-end"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

          {/* Panel — flex column, capped height, anchored to bottom */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="relative w-full max-w-[430px] bg-[hsl(var(--card))] rounded-t-3xl border-t border-white/10 flex flex-col mb-20"
            style={{ maxHeight: 'calc(90vh - 80px)' }}
          >
            {/* Top glow — non-scrolling decoration */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-24 bg-secondary/20 blur-[50px] pointer-events-none rounded-full" />

            {/* Fixed header */}
            <div className="flex-shrink-0 flex items-center justify-between px-6 pt-6 pb-4 border-b border-white/5 relative z-10">
              <div className="flex items-center gap-2 text-secondary">
                <Wand2 className="w-5 h-5" />
                <span className="text-sm font-bold uppercase tracking-widest">Create Mission</span>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto">
              <div className="px-6 pt-5 pb-10 space-y-6">

                {/* Mission text */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Mission Name</label>
                  <input
                    type="text"
                    value={text}
                    onChange={e => setText(e.target.value)}
                    placeholder="e.g. Read 20 pages of a technical book"
                    maxLength={80}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-muted-foreground/50 text-sm outline-none focus:border-secondary/50 focus:ring-1 focus:ring-secondary/30 transition"
                  />
                  <p className="text-right text-[10px] text-muted-foreground/50 mt-1">{text.length}/80</p>
                </div>

                {/* Role */}
                {selectedRoles.length > 1 && (
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Role</label>
                    <div className="flex flex-wrap gap-2">
                      {selectedRoles.map(rId => {
                        const r = ROLES.find(x => x.id === rId);
                        if (!r) return null;
                        return (
                          <button
                            key={rId}
                            onClick={() => setRoleId(rId)}
                            className={cn(
                              "flex items-center gap-1.5 px-3 py-2 rounded-xl border text-sm font-medium transition-all",
                              roleId === rId
                                ? "bg-white/10 border-white/25 text-white"
                                : "bg-transparent border-white/5 text-muted-foreground hover:text-white"
                            )}
                          >
                            <r.icon className="w-3.5 h-3.5" />
                            {r.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Skill */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Skill</label>
                  <div className="flex flex-wrap gap-2">
                    {skills.map(s => (
                      <button
                        key={s.id}
                        onClick={() => setSkill(s.name)}
                        className={cn(
                          "px-3 py-1.5 rounded-lg border text-xs font-medium transition-all",
                          skill === s.name
                            ? "bg-secondary/20 border-secondary/50 text-secondary"
                            : "bg-white/5 border-white/10 text-muted-foreground hover:text-white"
                        )}
                      >
                        {s.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Type */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Frequency</label>
                  <div className="flex gap-2">
                    {TYPES.map(t => (
                      <button
                        key={t.value}
                        onClick={() => setType(t.value)}
                        className={cn(
                          "flex-1 py-2.5 rounded-xl border text-xs font-bold transition-all",
                          type === t.value
                            ? "bg-primary/20 border-primary/50 text-primary"
                            : "bg-white/5 border-white/10 text-muted-foreground hover:text-white"
                        )}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-[10px] text-muted-foreground/60 mt-1.5 text-center">
                    {TYPES.find(t => t.value === type)?.hint}
                  </p>
                </div>

                {/* Difficulty */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Difficulty</label>
                  <div className="flex gap-2">
                    {DIFFICULTIES.map(d => (
                      <button
                        key={d.value}
                        onClick={() => setDifficulty(d.value)}
                        className={cn(
                          "flex-1 py-2.5 rounded-xl border text-xs font-bold transition-all",
                          difficulty === d.value ? d.color : "bg-white/5 border-white/10 text-muted-foreground hover:text-white"
                        )}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* XP */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 flex items-center justify-between">
                    <span>XP Reward</span>
                    {xpEdited && (
                      <button
                        onClick={() => { setXp(CUSTOM_XP[difficulty]); setXpEdited(false); }}
                        className="text-[10px] text-secondary hover:underline"
                      >
                        Reset to suggested
                      </button>
                    )}
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      min={5}
                      max={500}
                      value={xp}
                      onChange={e => { setXp(Number(e.target.value)); setXpEdited(true); }}
                      className="w-28 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-primary/50 transition tabular-nums"
                    />
                    <span className="text-primary font-bold text-lg">XP</span>
                    <span className="text-muted-foreground text-xs">(suggested: {CUSTOM_XP[difficulty]})</span>
                  </div>
                </div>

                {/* Submit */}
                <button
                  onClick={handleSubmit}
                  disabled={!canSubmit}
                  className={cn(
                    "w-full py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition-all",
                    canSubmit
                      ? "bg-gradient-to-r from-secondary to-primary text-white shadow-[0_0_20px_rgba(6,182,212,0.3)] active:scale-[0.98]"
                      : "bg-white/5 border border-white/10 text-muted-foreground cursor-not-allowed"
                  )}
                >
                  <PlusCircle className="w-5 h-5" />
                  Add to Quest Log
                </button>

              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
