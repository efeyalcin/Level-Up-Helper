import { useState } from 'react';
import { useLocation } from 'wouter';
import { useLevelUp } from '@/hooks/use-level-up';
import { MobileLayout } from '@/components/mobile-layout';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Onboarding() {
  const [nameInput, setNameInput] = useState('');
  const { setName } = useLevelUp();
  const [, setLocation] = useLocation();

  const handleNext = () => {
    if (nameInput.trim()) {
      setName(nameInput.trim());
      setLocation('/roles-setup');
    }
  };

  return (
    <MobileLayout showNav={false}>
      <div className="flex flex-col items-center justify-center min-h-[100dvh] px-8 text-center">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="w-20 h-20 bg-primary/20 rounded-2xl flex items-center justify-center mb-8 box-glow"
        >
          <Sparkles className="w-10 h-10 text-primary" />
        </motion.div>

        <h1 className="text-5xl font-display font-bold text-white mb-4 text-glow">
          LEVEL<span className="text-primary">UP</span>
        </h1>
        <p className="text-muted-foreground mb-12 text-lg">Your life is a game. Play to win.</p>

        <div className="w-full max-w-sm space-y-6">
          <div className="text-left">
            <label className="text-xs font-bold text-primary tracking-widest uppercase ml-2 mb-2 block">Player Name</label>
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Enter your name..."
              className="w-full bg-black/40 border-2 border-white/10 rounded-2xl px-6 py-5 text-lg text-white placeholder:text-white/20 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all box-glow backdrop-blur-md"
              onKeyDown={(e) => e.key === 'Enter' && handleNext()}
            />
          </div>

          <button
            onClick={handleNext}
            disabled={!nameInput.trim()}
            className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg rounded-2xl py-5 flex items-center justify-center gap-2 disabled:opacity-50 disabled:grayscale transition-all hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_20px_rgba(168,85,247,0.4)]"
          >
            CONTINUE
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}
